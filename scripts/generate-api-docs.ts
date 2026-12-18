/**
 * TypeScript AST-powered Node / JSR-style API Reference Generator for VaelJS.
 *
 * Parses `vaeljs-dts/types/**\/*.d.ts` via the TypeScript Compiler API and emits
 * one Starlight reference page per module (all 140 modules + globals + overview)
 * under `src/content/docs/modules/`.
 *
 * Usage:
 *   bun run scripts/generate-api-docs.ts [--dts-dir <path>]
 *   VAELJS_DTS_DIR=/path/to/types bun run scripts/generate-api-docs.ts
 */

import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import GithubSlugger from "github-slugger";

// ---------------------------------------------------------------------------
// Types & Configuration
// ---------------------------------------------------------------------------

type SymbolKind = "function" | "class" | "interface" | "type" | "const" | "let" | "default";

interface ParamDoc {
  name: string;
  optional: boolean;
  rest: boolean;
  typeHtml: string;
  description: string;
}

interface ReturnDoc {
  typeHtml: string;
  description: string;
}

interface OverloadDoc {
  signatureLabel: string;
  summary: string;
  params: ParamDoc[];
  returns: ReturnDoc[];
}

interface ThrowsDoc {
  type: string;
  description: string;
}

interface MemberDoc {
  kind: "constructor" | "property" | "method" | "call" | "index";
  name: string;
  isStatic: boolean;
  isReadonly: boolean;
  isOptional: boolean;
  summary: string;
  since: string;
  signaturesHtml: string[];
  params: ParamDoc[];
  returns: ReturnDoc[];
  propertyTypeHtml?: string;
  overloads?: OverloadDoc[];
  throws: ThrowsDoc[];
  examples: string[];
}

interface ExportedSymbol {
  name: string;
  kind: SymbolKind;
  slug: string;
  summary: string;
  since: string;
  engines: "both" | "v8-only";
  signaturesHtml: string[];
  params: ParamDoc[];
  returns: ReturnDoc[];
  overloads?: OverloadDoc[];
  throws: ThrowsDoc[];
  examples: string[];
  members: MemberDoc[];
  heritageHtml?: string;
  parityNote?: string;
}

interface ModuleMeta {
  cargoFeature: string;
  notes?: string;
  /** Replaces the generated frontmatter description and the summary's first sentence. */
  description?: string;
  /** Replaces the frontmatter and overview blurb without dropping declaration details. */
  shortDescription?: string;
}

interface ModuleSpec {
  specifier: string;
  slug: string;
  relPath: string;
  liteRelPath?: string;
  hasV8: boolean;
  hasLite: boolean;
  isNode: boolean;
}

interface ParsedModule {
  spec: ModuleSpec;
  summary: string;
  since: string;
  examples: string[];
  symbols: ExportedSymbol[];
}

// ---------------------------------------------------------------------------
// MDN & TypeScript Built-in Type Links
// ---------------------------------------------------------------------------

const MDN_GLOBAL = "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects";
const MDN_API = "https://developer.mozilla.org/en-US/docs/Web/API";
const TS_UTIL = "https://www.typescriptlang.org/docs/handbook/utility-types.html";

const BUILTIN_TYPE_URLS: Record<string, string> = {
  // Typed arrays & buffers
  Uint8Array: `${MDN_GLOBAL}/Uint8Array`,
  Uint16Array: `${MDN_GLOBAL}/Uint16Array`,
  Uint32Array: `${MDN_GLOBAL}/Uint32Array`,
  Int8Array: `${MDN_GLOBAL}/Int8Array`,
  Int16Array: `${MDN_GLOBAL}/Int16Array`,
  Int32Array: `${MDN_GLOBAL}/Int32Array`,
  Uint8ClampedArray: `${MDN_GLOBAL}/Uint8ClampedArray`,
  BigInt64Array: `${MDN_GLOBAL}/BigInt64Array`,
  BigUint64Array: `${MDN_GLOBAL}/BigUint64Array`,
  Float32Array: `${MDN_GLOBAL}/Float32Array`,
  Float64Array: `${MDN_GLOBAL}/Float64Array`,
  TypedArray: `${MDN_GLOBAL}/TypedArray`,
  ArrayBuffer: `${MDN_GLOBAL}/ArrayBuffer`,
  SharedArrayBuffer: `${MDN_GLOBAL}/SharedArrayBuffer`,
  ArrayBufferView: `${MDN_API}/ArrayBufferView`,
  // Core JS objects & errors
  Promise: `${MDN_GLOBAL}/Promise`,
  PromiseLike: `${MDN_GLOBAL}/Promise`,
  Error: `${MDN_GLOBAL}/Error`,
  TypeError: `${MDN_GLOBAL}/TypeError`,
  RangeError: `${MDN_GLOBAL}/RangeError`,
  RegExp: `${MDN_GLOBAL}/RegExp`,
  Date: `${MDN_GLOBAL}/Date`,
  Map: `${MDN_GLOBAL}/Map`,
  Set: `${MDN_GLOBAL}/Set`,
  Symbol: `${MDN_GLOBAL}/Symbol`,
  Array: `${MDN_GLOBAL}/Array`,
  ReadonlyArray: `${MDN_GLOBAL}/Array`,
  ArrayLike: `${MDN_GLOBAL}/Array`,
  Object: `${MDN_GLOBAL}/Object`,
  Function: `${MDN_GLOBAL}/Function`,
  BigInt: `${MDN_GLOBAL}/BigInt`,
  // Iteration & Resource Management
  Iterable: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols",
  AsyncIterable: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols",
  AsyncIterableIterator: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator",
  IterableIterator: `${MDN_GLOBAL}/Iterator`,
  Iterator: `${MDN_GLOBAL}/Iterator`,
  Disposable: `${MDN_GLOBAL}/Symbol/dispose`,
  AsyncDisposable: `${MDN_GLOBAL}/Symbol/asyncDispose`,
  // Web APIs
  URL: `${MDN_API}/URL`,
  URLSearchParams: `${MDN_API}/URLSearchParams`,
  // TypeScript utility types
  Record: `${TS_UTIL}#recordkeys-type`,
  Readonly: `${TS_UTIL}#readonlytype`,
  Partial: `${TS_UTIL}#partialtype`,
  Pick: `${TS_UTIL}#picktype-keys`,
  Omit: `${TS_UTIL}#omittype-keys`,
  Required: `${TS_UTIL}#requiredtype`,
};

const MODULE_META: Record<string, ModuleMeta> = {
  // vael:* Standard Library (86 modules)
  "vael:config": {
    cargoFeature: "`vael-config` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Layered immutable configuration snapshots. Available on `vjs`, `vjs-lite`, and `wasm32` builds that enable `vael-config`; it is not bundled in `vaeljs-playground-wasm`. Individual providers are Cargo-feature gated.",
  },
  "vael:config/dotenv": {
    cargoFeature: "`config-dotenv` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Dotenv file configuration provider subpath; re-exports `dotenvFile` from `vael:config`.",
  },
  "vael:config/env": {
    cargoFeature: "`config-env` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Environment configuration provider subpath; re-exports `env` from `vael:config`.",
  },
  "vael:config/json": {
    cargoFeature: "`config-json` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "JSON file configuration provider subpath; re-exports `jsonFile` from `vael:config`.",
  },
  "vael:config/jsonc": {
    cargoFeature: "`config-jsonc` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "JSONC file configuration provider subpath; re-exports `jsoncFile` from `vael:config`.",
  },
  "vael:config/keepass": {
    cargoFeature: "`config-keepass` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Native-only KeePass configuration source; not available on `wasm32`.",
  },
  "vael:config/map": {
    cargoFeature: "Always compiled in (no Cargo feature required in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "In-memory map configuration provider subpath; re-exports `map` from `vael:config`.",
  },
  "vael:config/toml": {
    cargoFeature: "`config-toml` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "TOML file configuration provider subpath; re-exports `tomlFile` from `vael:config`.",
  },
  "vael:config/yaml": {
    cargoFeature: "`config-yaml` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "YAML file configuration provider subpath; re-exports `yamlFile` from `vael:config`.",
  },
  "vael:s3": { cargoFeature: "`vael-s3` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native-only S3 client on `vjs` and `vjs-lite`; not available on `wasm32`." },
  "vael:trace": { cargoFeature: "`vael-trace` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Available on `vjs`, `vjs-lite`, and `wasm32`." },
  "vael:age": {
    cargoFeature: "Always enabled in `vaeljs-core` (absent in `vaeljs-lite-core`)",
  },
  "vael:amqp": {
    cargoFeature: "`vael-amqp` / `vael-messaging` (opt-in in `vaeljs-core`, disabled by default; absent in `vaeljs-lite-core`)",
  },
  "vael:ansi": {
    cargoFeature: "`vael-ansi` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
  },
  "vael:archive": {
    cargoFeature: "`vael-archive` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Available in both `vjs` and native `vjs-lite` (`HostReactor`-backed async `create`, `extract`, `list`, `readEntry` plus all 8 synchronous exports); not available on `wasm32`.",
  },
  "vael:assert": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-assert` (default) in `vaeljs-lite-core`",
  },
  "vael:chars": {
    cargoFeature: "`vael-chars` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
  },
  "vael:concurrency": {
    cargoFeature: "`vael-concurrency` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`; requires `vael-error` and `vael-results`)",
    notes: "Zero-Tokio native `TimerQueue` (`timers` feature, enabled by default on native `vaeljs-lite-core`) enables `sleep`, `timeout`, and `CancellationSignal.timeout` on native `vjs-lite` with `hasTimers === true`; `wasm32` and `--no-default-features` builds without `timers` expose `hasTimers === false` and reject timer calls with `VAEL_CONCURRENCY_NO_TIMER`.",
  },
  "vael:console": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-console` (default) in `vaeljs-lite-core`",
  },
  "vael:cron": {
    cargoFeature: "Always enabled in `vaeljs-core` (absent in `vaeljs-lite-core`)",
  },
  "vael:crypto": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-crypto` (default) in `vaeljs-lite-core`",
    notes: "Both the 18 sync exports (including BLAKE2 and BLAKE3) and the 7 `*Async` worker-pool helpers (`hashAsync`, `hmacAsync`, `pbkdf2Async`, `bcryptHashAsync`, `bcryptVerifyAsync`, `shamirSplitAsync`, `shamirCombineAsync`) run on `vjs` and native `vjs-lite` (`HostReactor`); on `wasm32`, sync exports work identically and `*Async` helpers execute inline.",
  },
  "vael:darwin/keychain": {
    cargoFeature: "`vael-darwin` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` off macOS); not available on `wasm32`.",
  },
  "vael:darwin/launchd": {
    cargoFeature: "`vael-darwin` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` off macOS); not available on `wasm32`.",
  },
  "vael:darwin/plist": {
    cargoFeature: "`vael-darwin` (default) in `vaeljs-core`; `vael-darwin-plist` / `vael-darwin` (default) in `vaeljs-lite-core`",
    notes: "Pure-Rust XML and binary (`bplist00`) codec works cross-platform including `wasm32`.",
  },
  "vael:db": {
    cargoFeature: "`vael-db` (SQLite enabled by default in `vaeljs-core`; opt-in network drivers `vael-db-postgres`, `vael-db-mysql`, `vael-db-mariadb`, `vael-db-mssql`, `vael-db-all`; off-by-default opt-in `vael-db`..`vael-db-all` + `tokio-reactor` in `vaeljs-lite-core` / `vjs-lite`)",
    notes: "Enabled by default in `vjs` (`vaeljs-core`) and available in `vjs-lite` / `vaeljs-lite-core` via opt-in `vael-db`..`vael-db-all` Cargo features (with `tokio-reactor` / `RuntimeOptions::with_tokio_handle`); not available on `wasm32`.",
  },
  "vael:db/migrate": {
    cargoFeature: "`vael-db` (SQLite enabled by default in `vaeljs-core`; opt-in network drivers `vael-db-postgres`, `vael-db-mysql`, `vael-db-mariadb`, `vael-db-mssql`, `vael-db-all`; off-by-default opt-in `vael-db`..`vael-db-all` + `tokio-reactor` in `vaeljs-lite-core` / `vjs-lite`)",
    notes: "Enabled by default in `vjs` (`vaeljs-core`) and available in `vjs-lite` / `vaeljs-lite-core` via opt-in `vael-db`..`vael-db-all` Cargo features (with `tokio-reactor` / `RuntimeOptions::with_tokio_handle`); not available on `wasm32`.",
  },
  "vael:dotenv": {
    cargoFeature: "`vael-dotenv` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Pure-Rust parser, document builder, and expansion — works on `vjs`, `vjs-lite`, and `wasm32`.",
  },
  "vael:os/env": {
    cargoFeature: "`vael-env` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Works on `vjs`, `vjs-lite`, and `wasm32` (in-memory isolated `MemoryEnvStore`; `expand(..., { commands })` throws `VAEL_UNSUPPORTED_PLATFORM` on `wasm32`).",
  },
  "vael:error": {
    cargoFeature: "`vael-error` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
  },
  "vael:exec": {
    cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Full async, streaming (`spawn`, `ChildProcess`), and sync surface runs on both `vjs` and native `vjs-lite` (`HostReactor`); not available on `wasm32`.",
  },
  "vael:exec/script": { cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:exec/sh": { cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:exec/bash": { cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:exec/pwsh": { cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:exec/powershell": { cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:exec/cmd": { cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:exec/python": { cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:exec/uv": { cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:exec/node": { cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:exec/deno": { cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:exec/bun": { cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:exec/go": { cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:exec/dotnet": { cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:exec/ruby": { cargoFeature: "`vael-exec` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:fetch": {
    cargoFeature: "`vael-fetch` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Both async (`fetch`, `download` with `AbortSignal` and progress) and synchronous (`fetchSync`, `downloadSync`) APIs run on `vjs` and native `vjs-lite` (`HostReactor` + `ureq 3.6.0` + `rustls`); not available on `wasm32`. Unlike default global WHATWG `fetch`, `vael:fetch` retains SSRF-hardened defaults and extended atomic download/progress methods.",
  },
  "vael:log": { cargoFeature: "`vael-log` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Available on `vjs`, `vjs-lite`, and `wasm32`." },
  "vael:log/json": { cargoFeature: "`vael-log` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "JSON formatting works on `vjs`, `vjs-lite`, and `wasm32`." },
  "vael:log/file": { cargoFeature: "`vael-log` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "File sink is native `vjs` and `vjs-lite` only; not available on `wasm32`." },
  "vael:metrics": { cargoFeature: "`vael-metrics` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)", notes: "Available on `vjs`, `vjs-lite`, and `wasm32`." },
  "vael:fmt": {
    cargoFeature: "`vael-fmt` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
  },
  "vael:fmt/bytes": {
    cargoFeature: "`vael-fmt` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
  },
  "vael:fmt/duration": {
    cargoFeature: "`vael-fmt` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
  },
  "vael:fmt/inspect": {
    cargoFeature: "`vael-fmt` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
  },
  "vael:fmt/printf": {
    cargoFeature: "`vael-fmt` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
  },
  "vael:fmt/strip-ansi-code": {
    cargoFeature: "`vael-fmt` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
  },
  "vael:freebsd/jails": {
    cargoFeature: "`vael-freebsd` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` off FreeBSD); not available on `wasm32`.",
  },
  "vael:freebsd/rc": {
    cargoFeature: "`vael-freebsd` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` off FreeBSD); not available on `wasm32`.",
  },
  "vael:fs": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-fs` (default) in `vaeljs-lite-core`",
    shortDescription: "Async-first filesystem operations with explicit Sync variants and an in-memory Wasm backend.",
  },
  "vael:fs/acl": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-fs` (default) in `vaeljs-lite-core`",
    notes: "Available on native `vjs` and `vjs-lite`; not available on `wasm32` / `virtual-fs`.",
  },
  "vael:html": {
    cargoFeature: "`vael-html` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Pure-Rust synchronous HTML5 parser and CSS selector DOM subset (`dom_query`) — works on `vjs`, `vjs-lite`, and `wasm32`.",
  },
  "vael:http": {
    cargoFeature: "`vael-http` (enabled by default in `vaeljs-core`; absent in `vaeljs-lite-core`)",
  },
  "vael:keepass": {
    cargoFeature: "`vael-keepass` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Native `vjs` and native `vjs-lite` only (KDBX 3/4 via `neotales-keepass`); absent on `wasm32` and from `vaeljs-playground-wasm`. In `virtual-fs` mode byte helpers still work and file helpers throw `VAEL_KEEPASS_UNSUPPORTED`.",
  },
  "vael:linux/keyring": {
    cargoFeature: "`vael-linux` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` off Linux); not available on `wasm32`.",
  },
  "vael:linux/libsecret": {
    cargoFeature: "`vael-linux` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` off Linux); not available on `wasm32`.",
  },
  "vael:linux/mounts": {
    cargoFeature: "`vael-linux` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` off Linux); not available on `wasm32`.",
  },
  "vael:linux/systemd": {
    cargoFeature: "`vael-linux` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` off Linux); not available on `wasm32`.",
  },
  "vael:nats": {
    cargoFeature: "`vael-nats` / `vael-messaging` (opt-in in `vaeljs-core`, disabled by default; absent in `vaeljs-lite-core`)",
  },
  "vael:os": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-os` (default) in `vaeljs-lite-core`",
    notes: "12 pure compile-time constants (`platform`, `arch`, `WINDOWS`, `LINUX`, `DARWIN`, `FREEBSD`, `UNIX`, `EOL`, `PATH_SEP`, `DIR_SEP`, `DEV_NULL`, `EXE_EXT`); `wasm32`-safe (`release()` moved to `vael:os/release`).",
  },
  "vael:os/dirs": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-os` (default) in `vaeljs-lite-core`",
  },
  "vael:os/keyring": {
    cargoFeature: "`vael-os-facades` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Native `vjs` and `vjs-lite` cross-platform facade; not available on `wasm32`.",
  },
  "vael:os/proc": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-os` (default) in `vaeljs-lite-core`",
    notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32` / `virtual-fs`.",
  },
  "vael:os/release": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-os` (default) in `vaeljs-lite-core`",
    notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32` / `virtual-fs`.",
  },
  "vael:os/service": {
    cargoFeature: "`vael-os-facades` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Native `vjs` and `vjs-lite` cross-platform facade; not available on `wasm32`.",
  },
  "vael:os/signals": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-os` (default) in `vaeljs-lite-core`",
    notes: "Native `vjs` and `vjs-lite` only (`HostReactor` on Lite); not available on `wasm32` / `virtual-fs`.",
  },
  "vael:os/sysinfo": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-os` (default) in `vaeljs-lite-core`",
    notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32` / `virtual-fs`.",
  },
  "vael:os/user": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-os` (default) in `vaeljs-lite-core`",
    notes: "Native `vjs` and `vjs-lite` only; not available on `wasm32` / `virtual-fs`.",
  },
  "vael:otel": {
    cargoFeature: "`vael-otel` (opt-in in `vaeljs-core` and `vaeljs-lite-core`, disabled by default)",
    notes: "Opt-in native OTLP/HTTP exporter for logs, traces, and metrics; native `vjs` and `vjs-lite` only, not available on `wasm32`.",
  },
  "vael:path": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-path` (default) in `vaeljs-lite-core`",
  },
  "vael:redis": {
    cargoFeature: "`vael-redis` / `vael-messaging` (opt-in in `vaeljs-core`, disabled by default; absent in `vaeljs-lite-core`)",
  },
  "vael:resilience": {
    cargoFeature: "`vael-resilience` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`; requires `vael-error`, `vael-results`, and `vael-concurrency`)",
    notes: "Delayed retries, hedges, and timeouts use native timers on `vjs` and `vjs-lite` (`timers` feature) and support `ManualClock` or custom sleepers on `wasm32`.",
  },
  "vael:resilience/http": {
    cargoFeature: "`vael-resilience` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
  },
  "vael:results": {
    cargoFeature: "`vael-results` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`; requires `vael-error`)",
  },
  "vael:slices": {
    cargoFeature: "`vael-slices` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`; requires `vael-chars`)",
  },
  "vael:ssh": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-ssh` (default) in `vaeljs-lite-core` (backed by `vaeljs-std/ssh`)",
    notes: "Both async-first (`connect`, `conn.exec`, `conn.close`, `[Symbol.asyncDispose]`, `conn.sftp.*`) and `*Sync` counterparts run on `vjs` and native `vjs-lite` (`HostReactor`); not available on `wasm32`.",
  },
  "vael:stdio": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-stdio` (default) in `vaeljs-lite-core`",
    notes: "Available in native `vjs` and native `vjs-lite` (default `vael-stdio` feature); absent on `wasm32`. Native file runs make process stdin available through `vael:stdio` to the whole realm; host stream reads and writes can block indefinitely.",
  },
  "vael:strings": {
    cargoFeature: "`vael-strings` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
  },
  "vael:template": {
    cargoFeature: "`vael-template` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
  },
  "vael:test": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-test` (default) in `vaeljs-lite-core`",
    notes: "The `{ timeout }` test option is supported in both `vjs` and native `vjs-lite` (`timers` feature); `wasm32` and `--no-default-features` builds without `timers` reject `{ timeout }` with `VAEL_TEST_NO_TIMER`.",
  },
  "vael:unix/rlimit": {
    cargoFeature: "`vael-unix` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` on Windows); not available on `wasm32`.",
  },
  "vael:unix/signals": {
    cargoFeature: "`vael-unix` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` on Windows); not available on `wasm32`.",
  },
  "vael:unix/user": {
    cargoFeature: "`vael-unix` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` on Windows); not available on `wasm32`.",
  },
  "vael:uuid": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-uuid` (default) in `vaeljs-lite-core`",
  },
  "vael:uuid/v4": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-uuid` (default) in `vaeljs-lite-core`",
  },
  "vael:uuid/v7": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-uuid` (default) in `vaeljs-lite-core`",
  },
  "vael:win32/accounts": {
    cargoFeature: "`vael-win32` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` and operations throw `VAEL_UNSUPPORTED_PLATFORM` off Windows); not available on `wasm32`.",
  },
  "vael:win32/cred": {
    cargoFeature: "`vael-win32` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` and operations throw `VAEL_UNSUPPORTED_PLATFORM` off Windows); not available on `wasm32`.",
  },
  "vael:win32/env": {
    cargoFeature: "`vael-win32` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` and operations throw `VAEL_UNSUPPORTED_PLATFORM` off Windows); not available on `wasm32`.",
  },
  "vael:win32/pe": {
    cargoFeature: "`vael-win32` (default) in `vaeljs-core`; `vael-win32-pe` / `vael-win32` (default) in `vaeljs-lite-core`",
    notes: "Pure-Rust `parseVersionInfo` works cross-platform including `wasm32`; file-path helpers require native `vjs` or `vjs-lite`.",
  },
  "vael:win32/registry": {
    cargoFeature: "`vael-win32` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` and operations throw `VAEL_UNSUPPORTED_PLATFORM` off Windows); not available on `wasm32`.",
  },
  "vael:win32/scheduler": {
    cargoFeature: "`vael-win32` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` and operations throw `VAEL_UNSUPPORTED_PLATFORM` off Windows); not available on `wasm32`.",
  },
  "vael:win32/service": {
    cargoFeature: "`vael-win32` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` and operations throw `VAEL_UNSUPPORTED_PLATFORM` off Windows); not available on `wasm32`.",
  },
  "vael:win32/shortcut": {
    cargoFeature: "`vael-win32` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    notes: "Importable on all native OSes (`isAvailable()` returns `false` and operations throw `VAEL_UNSUPPORTED_PLATFORM` off Windows); not available on `wasm32`.",
  },
  // node:* Compatibility Modules (54 modules on vjs, 54 on vjs-lite [52 without timers])
  "node:assert": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:assert/strict": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:async_hooks": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:buffer": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "`SlowBuffer` is available on both engines. Global `Buffer` remains opt-in via `--node-globals`.",
  },
  "node:child_process": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "Both async `execFile` and sync `spawnSync`/`execFileSync` run on `vjs` and native `vjs-lite` (`HostReactor`); not available on `wasm32`. Shell-based `exec` / `execSync` fail closed with `ERR_UNSUPPORTED`; use argv-only APIs instead.",
  },
  "node:console": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:constants": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "Flattens `os.constants`, `fs.constants`, and `crypto.constants` into one merged object, matching Node's deprecated `node:constants` module. The `node:constants` / `fs.constants` prototype is frozen. Runs on both `vjs` and native `vjs-lite`; not available on `wasm32`.",
  },
  "node:crypto": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "Sync, asymmetric WebCrypto (`ECDSA`, `Ed25519`, `RSA-PSS`, `RSASSA-PKCS1-v1_5`, `ECDH`, `X25519`), `KeyObject` / `generateKeyPair` / `sign` / `verify`, and callback-async (`scrypt`, `hkdf`, `pbkdf2`, `randomFill`) APIs run on both `vjs` and native `vjs-lite` (`HostReactor`); not available on `wasm32`. A native WebCrypto subset stays enabled with `--no-node-compat` (requires `vael-crypto` or `node-compat` on Lite). HMAC accepts SHA-1 for RFC 4226/6238 HOTP/TOTP interoperability.",
  },
  "node:dgram": {
    cargoFeature: "`node-compat` (enabled by default in `vjs` and native `vjs-lite`; disable with `--no-node-compat`)",
    notes: "IPv4/IPv6 UDP sockets across `vjs` (cancellable Tokio readiness) and zero-Tokio native `vjs-lite` (`HostReactor`); not available on `wasm32` or in virtual-FS-only runtimes.",
  },
  "node:diagnostics_channel": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:dns": {
    cargoFeature: "`node-compat` (enabled by default in `vjs` and native `vjs-lite`; disable with `--no-node-compat`)",
    notes: "Available on `vjs` and zero-Tokio native `vjs-lite` (`HostReactor`); not available on `wasm32`.",
  },
  "node:dns/promises": {
    cargoFeature: "`node-compat` (enabled by default in `vjs` and native `vjs-lite`; disable with `--no-node-compat`)",
    notes: "Available on `vjs` and zero-Tokio native `vjs-lite` (`HostReactor`); not available on `wasm32`.",
  },
  "node:events": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:ffi": {
    cargoFeature: "`node-ffi` (implies `node-compat`, enabled by default on native targets; absent on `wasm32`)",
    notes: "Native C ABI access via `libloading` and `libffi` (`vaeljs-ffi`) on both `vjs` and native `vjs-lite`. Bounds open libraries (64), active callbacks (256), and byte transfers (64 MiB), rejects null pointers, and exposes policy denials as `ERR_ACCESS_DENIED`; unavailable on `wasm32`.",
  },
  "node:fs": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "Synchronous `*Sync` APIs, descriptor and file callbacks (`read`, `write`, `close`, `fstat`, `fsync`, `ftruncate`, `truncate`, `symlink`, `readlink`, `chmod`, `cp`), and `fs.promises` (`FsPromises`) work on `vjs` and native `vjs-lite` (`HostReactor`), including read-only VFS access to verified `npm:` packages; not available on `wasm32`.",
    description:
      "Node-compatible synchronous, callback, and promise-based filesystem operations.",
  },
  "node:fs/promises": {
    cargoFeature: "`node-compat` (enabled by default in `vjs` and native `vjs-lite`; not available on `wasm32`; disable with `--no-node-compat`)",
  },
  "node:http": {
    cargoFeature: "`node-compat` (enabled by default in `vjs` and native `vjs-lite`; disable with `--no-node-compat`)",
    notes: "HTTP/1.1 client and server (including `upgrade` events and socket ownership transfer) across `vjs` and zero-Tokio native `vjs-lite` (`HostReactor`); not available on `wasm32`.",
  },
  "node:http2": {
    cargoFeature: "`node-http2` (implies `node-compat`, enabled by default in `vjs` and native `vjs-lite`; disable with `--no-node-compat`)",
    notes: "Real HTTP/2 client and server wire transport on both `vjs` (`h2` over Tokio) and native zero-Tokio `vjs-lite` (`simoom-h2 0.2.0`), supporting prior-knowledge h2c, TLS ALPN, `allowHTTP1` fallback, RFC 8441 extended CONNECT, 1xx responses, trailers, and Rapid Reset bounds. Without `node-http2`, exports remain but transport entry points fail with `ERR_NOT_IMPLEMENTED`. Not available on `wasm32`.",
  },
  "node:https": {
    cargoFeature: "`node-compat` (enabled by default in `vjs` and native `vjs-lite`; disable with `--no-node-compat`)",
    notes: "HTTPS client and server (`rustls`) across `vjs` and zero-Tokio native `vjs-lite` (`HostReactor`); not available on `wasm32`.",
  },
  "node:module": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "`Module` is exported; `_extensions`, `require.extensions`, and `_findPath` are inert compatibility surfaces, not loader hooks (except `_extensions[\".node\"]` delegating to `process.dlopen`). `createRequire()` is confined to `npm://` graphs unless `--local-cjs-root <dir>` (or `RuntimeOptions::with_local_cjs_root`) opts in. Trusted local `.node` addons require building `vjs` / `vaeljs-core` with `--features native-addons` and opting in with `--allow-native`.",
  },
  "node:net": {
    cargoFeature: "`node-compat` (enabled by default in `vjs` and native `vjs-lite`; disable with `--no-node-compat`)",
    notes: "TCP and socket networking across `vjs` and zero-Tokio native `vjs-lite` (`HostReactor`); not available on `wasm32`.",
  },
  "node:os": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:path": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:path/posix": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:path/win32": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:perf_hooks": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "`monitorEventLoopDelay` is V8-only (`vjs`). `performance`, `PerformanceEntry`, `PerformanceMark`, `PerformanceMeasure`, `PerformanceObserver`, and `constants` run on both `vjs` and `vjs-lite`.",
  },
  "node:process": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "`emitWarning`, `sourceMapsEnabled`, `setSourceMapsEnabled`, and `dlopen` (V8 `native-addons` + `--allow-native` only) are available on native targets. Global `process` remains opt-in via `--node-globals`.",
  },
  "node:punycode": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "RFC 3492 Punycode conversion without WHATWG/IDNA normalization on `vjs` and native `vjs-lite` (inputs exceeding 4,096 UTF-16 code units throw `RangeError`); not available on `wasm32`.",
  },
  "node:querystring": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:quic": {
    cargoFeature: "`node-quic` (implies `node-compat`, enabled by default on native targets; absent on `wasm32`)",
    notes: "Transport-only Phase 1 `node:quic` on both `vjs` and native zero-Tokio `vjs-lite` over the shared sans-I/O `quinn-proto 0.11.19` engine (RFC 9000 QUIC, RFC 9001 TLS 1.3, RFC 9221 datagrams, ALPN, fail-closed `rejectUnauthorized`, `reno`/`cubic`/`bbr`). HTTP/3, QPACK, qlog, and 0-RTT are excluded and throw `ERR_NOT_IMPLEMENTED`. Not available on `wasm32`.",
  },
  "node:readline": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:readline/promises": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:repl": {
    cargoFeature: "`node-compat` (enabled by default on native `vjs` and `vjs-lite`; excluded on `wasm32`; disable with `--no-node-compat`)",
    notes: "Interactive and programmatic `REPLServer` (extends `readline.Interface`, supports `PassThrough` streams with `terminal: false`) on both native `vjs` and `vjs-lite`. Depends on `node:vm`, so excluded on `wasm32`.",
  },
  "node:sea": {
    cargoFeature: "`node-compat` (enabled by default; also built on `wasm32` when `node-compat` is compiled; disable with `--no-node-compat`)",
    notes: "Prefix-only `node:sea` asset inspection (`isSea()`, `getAsset`, `getRawAsset`, `getAssetAsBlob`, `getAssetKeys`) with bounded host bundle injection via Rust `RuntimeOptions::with_sea_assets` (128 MiB per asset; 64 MiB TextDecoder/Blob decode budget). In normal `vjs` / `vjs-lite` CLI processes, `isSea()` returns `false`.",
  },
  "node:sqlite": {
    cargoFeature: "`node-sqlite` (implies `node-compat`, enabled by default in both `vjs` and native `vjs-lite`; backed by zero-Tokio `vaeljs-sqlite`; absent on `wasm32`)",
    notes: "Synchronous SQLite (`DatabaseSync`, `StatementSync`, `backup`, authorizer/defensive controls, UDFs, aggregates, `serialize`/`deserialize`, and limits) on both `vjs` and zero-Tokio native `vjs-lite` (`vaeljs-sqlite`). Extension loading is disabled, safe PRAGMA allowlists apply, and `createSession`/`applyChangeset` throw `ERR_NOT_IMPLEMENTED`. Not available on `wasm32`.",
  },
  "node:stream": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:stream/consumers": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:stream/promises": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:stream/web": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:string_decoder": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:sys": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "Deprecated alias for `node:util` with the same runtime exports on `vjs` and native `vjs-lite`; not available on `wasm32`.",
  },
  "node:test": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "Node-compatible test registration, hooks, subtests, and function mocking integrated into CLI `test` runs on `vjs` and native `vjs-lite`; not available on `wasm32`.",
  },
  "node:test/reporters": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "Async-generator reporters (`tap`, `spec`, `dot`, `junit`, `lcov`) for Node-style test event streams on `vjs` and native `vjs-lite`; not available on `wasm32`.",
  },
  "node:timers": {
    cargoFeature: "`node-compat` (enabled by default in `vjs` and native `vjs-lite` with `timers`; not available on `wasm32`; disable with `--no-node-compat`)",
  },
  "node:timers/promises": {
    cargoFeature: "`node-compat` (enabled by default in `vjs` and native `vjs-lite` with `timers`; not available on `wasm32`; disable with `--no-node-compat`)",
  },
  "node:tls": {
    cargoFeature: "`node-compat` (enabled by default in `vjs` and native `vjs-lite`; disable with `--no-node-compat`)",
    notes: "TLS sockets (`rustls`) across `vjs` and zero-Tokio native `vjs-lite` (`HostReactor`); not available on `wasm32`.",
  },
  "node:tty": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "`isatty(fd)` and `WriteStream` (including `getColorDepth` and `hasColors`) run on both `vjs` and native `vjs-lite`; `ReadStream` is V8-only (`vjs`). Not available on `wasm32`.",
  },
  "node:url": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "`domainToASCII` / `domainToUnicode` use pure-Rust `idna`; `urlToHttpOptions` is available on both engines. `URL` and `URLSearchParams` re-export the shared native WHATWG platform constructors (`web-url`), which also stay active under `--no-node-compat` and on `wasm32`.",
  },
  "node:util": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "`aborted(signal, resource)` uses `WeakRef` / `FinalizationRegistry`; `parseEnv` uses a linear parser on both engines.",
  },
  "node:util/types": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
  },
  "node:v8": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "Supports `serialize`/`deserialize`, `Serializer`/`Deserializer` (native V8 format on `vjs`; VaelJS wire format v1 on `vjs-lite`, max 32 MiB), and heap statistics (`getHeapStatistics`, `getHeapSpaceStatistics`, `getHeapCodeStatistics`). `getHeapSnapshot()` throws `ERR_NOT_IMPLEMENTED`, `setFlagsFromString()` is a no-op, and `startupSnapshot.isBuildingSnapshot()` is always `false`. Runs on both `vjs` and native `vjs-lite`; not available on `wasm32`.",
  },
  "node:vm": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "Main-realm `Script`, `runInThisContext`, and `compileFunction` on `vjs` and native `vjs-lite`, plus bounded QuickJS guest realms (`createContext`, `runInContext`, `runInNewContext`, `DONT_CONTEXTIFY`; up to 32 contexts per runtime, 4,096 bridged keys). V8 guest realms throw `ERR_NOT_IMPLEMENTED`. Not a hostile-code security boundary; not available on `wasm32`.",
  },
  "node:worker_threads": {
    cargoFeature: "`node-compat` (enabled by default on native `vjs` and `vjs-lite`; disable with `--no-node-compat`)",
    notes: "Real OS-thread workers on both engines with bounded queues and transfer caps. Includes `Worker`, `MessageChannel`, `MessagePort`, `BroadcastChannel`, `parentPort`, `workerData`, environment data, and `receiveMessageOnPort`. `Worker` is module-only; channel globals are enabled by default. Not available on `wasm32`.",
  },
  "node:zlib": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "Synchronous `*Sync` helpers, `crc32`, callback-async, and streaming zlib APIs run on both `vjs` and native `vjs-lite` (`HostReactor`); not available on `wasm32`.",
  },
};

const WASM_PLAYGROUND_MODULES = new Set<string>([
  "vael:ansi",
  "vael:assert",
  "vael:chars",
  "vael:concurrency",
  "vael:console",
  "vael:crypto",
  "vael:darwin/plist",
  "vael:dotenv",
  "vael:os/env",
  "vael:error",
  "vael:fmt",
  "vael:fmt/bytes",
  "vael:fmt/duration",
  "vael:fmt/inspect",
  "vael:fmt/printf",
  "vael:fmt/strip-ansi-code",
  "vael:fs",
  "vael:html",
  "vael:log",
  "vael:log/json",
  "vael:metrics",
  "vael:os",
  "vael:os/dirs",
  "vael:path",
  "vael:resilience",
  "vael:resilience/http",
  "vael:results",
  "vael:slices",
  "vael:strings",
  "vael:template",
  "vael:trace",
  "vael:test",
  "vael:uuid",
  "vael:uuid/v4",
  "vael:uuid/v7",
  "vael:win32/pe",
]);

const STALE_GROUPED_FILES = [
  "vael-env.md",
  "vael-text.md",
  "vael-os-path.md",
  "vael-testing.md",
  "vael-utilities.md",
  "node-compat.md",
];

// ---------------------------------------------------------------------------
// HTML & Markdown Helpers
// ---------------------------------------------------------------------------

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripHtmlTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

/**
 * Convert simple inline Markdown (`code`, **bold**) inside a JSDoc paragraph
 * into safe inline HTML for structured cards/tables.
 *
 * Blank-line breaks stay as paragraph breaks. A single newline inside one
 * paragraph still collapses to a space.
 */
function formatInlineMdToHtml(raw: string): string {
  const paragraphs = raw
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);
  return paragraphs.map(formatInlineParagraph).join("<br><br>");
}

function formatInlineParagraph(normalized: string): string {
  const parts = normalized.split(/(`[^`]*`)/g);
  return parts
    .map((part) => {
      if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
        return `<code>${escapeHtml(part.slice(1, -1))}</code>`;
      }
      let escaped = escapeHtml(part);
      escaped = escaped.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      return escaped;
    })
    .join("");
}

function summarizeFirstSentence(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const firstPara = text.split(/\n\s*\n/)[0]?.replace(/\s+/g, " ").trim() ?? clean;
  if (firstPara.length <= 140) return firstPara;
  let prefix = firstPara.slice(0, 137);
  const backtickCount = (prefix.match(/`/g) ?? []).length;
  if (backtickCount % 2 === 1) {
    const lastTick = prefix.lastIndexOf("`");
    if (lastTick >= 0) {
      prefix = prefix.slice(0, lastTick);
    }
  }
  prefix = prefix.replace(/[\s,;:(]+$/, "").trimEnd();
  return prefix + "...";
}

function stripFences(raw: string): string {
  const trimmed = raw.replace(/\r\n/g, "\n").trim();
  const match = trimmed.match(/^```[a-zA-Z0-9_-]*\n([\s\S]*?)\n```$/);
  return match ? match[1].trim() : trimmed;
}

// ---------------------------------------------------------------------------
// JSDoc Extraction (AST-backed)
// ---------------------------------------------------------------------------

interface ExtractedJSDoc {
  summary: string;
  since: string;
  params: Map<string, string>;
  returns: string;
  throws: ThrowsDoc[];
  examples: string[];
}

function jsDocCommentText(comment: string | ts.NodeArray<ts.JSDocComment> | undefined): string {
  if (!comment) return "";
  if (typeof comment === "string") return comment.trim();
  return comment
    .map((part) => {
      if (ts.isJSDocLink(part) || ts.isJSDocLinkCode(part) || ts.isJSDocLinkPlain(part)) {
        const name = part.name ? part.name.getText() : "";
        return part.text ? `${name} ${part.text}`.trim() : name;
      }
      return part.text;
    })
    .join("")
    .trim();
}

function extractJSDoc(node: ts.Node, defaultSince = "0.0.0-alpha.0", onlyLastBlock = false): ExtractedJSDoc {
  const allDocs = (node as { jsDoc?: ts.JSDoc[] }).jsDoc ?? [];
  const docs = onlyLastBlock && allDocs.length > 1 ? [allDocs[allDocs.length - 1]] : allDocs;
  const summaryParts: string[] = [];
  let since = defaultSince;
  const params = new Map<string, string>();
  let returns = "";
  const throwsList: ThrowsDoc[] = [];
  const examples: string[] = [];

  for (const jd of docs) {
    const body = jsDocCommentText(jd.comment);
    if (body) summaryParts.push(body);
    if (jd.tags) {
      for (const tag of jd.tags) {
        const tagName = tag.tagName.text;
        if (tagName === "since") {
          const val = jsDocCommentText(tag.comment).trim();
          if (val) since = val === "Unreleased" ? "0.0.0-alpha.16" : val;
        } else if (tagName === "param" && ts.isJSDocParameterTag(tag)) {
          const pName = tag.name.getText();
          const desc = jsDocCommentText(tag.comment).replace(/^[-–—]\s*/, "");
          if (pName) params.set(pName, desc);
        } else if (tagName === "returns" || tagName === "return") {
          const desc = jsDocCommentText(tag.comment);
          if (desc) returns = desc;
        } else if (tagName === "throws") {
          let errType = "Error";
          if (ts.isJSDocThrowsTag(tag) && tag.typeExpression) {
            errType = tag.typeExpression.type.getText();
          }
          const desc = jsDocCommentText(tag.comment);
          throwsList.push({ type: errType, description: desc });
        } else if (tagName === "example") {
          const ex = stripFences(jsDocCommentText(tag.comment));
          if (ex) examples.push(ex);
        }
      }
    }
  }

  return {
    summary: summaryParts.join("\n\n").trim(),
    since,
    params,
    returns,
    throws: throwsList,
    examples,
  };
}

// ---------------------------------------------------------------------------
// AST-Aware Type Linker & Syntax Highlighter
// ---------------------------------------------------------------------------

interface LinkContext {
  currentSpec: string;
  localSymbols: Map<string, string>; // symbolName -> "#slug"
}

function resolveTypeHref(name: string, ctx: LinkContext): { href: string; external: boolean } | null {
  if (ctx.localSymbols.has(name)) {
    return { href: ctx.localSymbols.get(name)!, external: false };
  }
  if (name === "Buffer" && ctx.currentSpec !== "node:buffer") {
    return { href: "/modules/node-buffer/#buffer", external: false };
  }
  if (BUILTIN_TYPE_URLS[name]) {
    return { href: BUILTIN_TYPE_URLS[name], external: true };
  }
  return null;
}

const TS_KEYWORDS = new Set([
  "export",
  "declare",
  "function",
  "class",
  "interface",
  "type",
  "const",
  "let",
  "default",
  "extends",
  "implements",
  "readonly",
  "static",
  "override",
  "constructor",
  "new",
  "typeof",
  "keyof",
  "infer",
  "is",
  "asserts",
  "string",
  "number",
  "boolean",
  "void",
  "never",
  "unknown",
  "any",
  "null",
  "undefined",
  "bigint",
  "symbol",
  "this",
  "true",
  "false",
]);

/**
 * Highlight unclaimed TS code tokens (keywords, string literals, numeric literals)
 * cleanly without touching already-linked type spans.
 */
function highlightPlainCode(code: string): string {
  const tokenRe =
    /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:_\d+)*(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  let out = "";
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = tokenRe.exec(code)) !== null) {
    if (match.index > last) {
      out += escapeHtml(code.slice(last, match.index));
    }
    const tok = match[0];
    if (tok.startsWith("/*") || tok.startsWith("//")) {
      out += `<span class="vael-tok-cmt">${escapeHtml(tok)}</span>`;
    } else if (tok.startsWith('"') || tok.startsWith("'")) {
      out += `<span class="vael-tok-str">${escapeHtml(tok)}</span>`;
    } else if (/^\d/.test(tok)) {
      out += `<span class="vael-tok-num">${escapeHtml(tok)}</span>`;
    } else if (TS_KEYWORDS.has(tok)) {
      out += `<span class="vael-tok-kw">${escapeHtml(tok)}</span>`;
    } else {
      out += escapeHtml(tok);
    }
    last = match.index + tok.length;
  }
  if (last < code.length) {
    out += escapeHtml(code.slice(last));
  }
  return out;
}

interface SpanReplacement {
  start: number;
  end: number;
  html: string;
}

function renderAstRangeWithLinks(
  sf: ts.SourceFile,
  rangeStart: number,
  rangeEnd: number,
  rootNode: ts.Node,
  ctx: LinkContext,
  options?: { stripIndent?: number; stripModifiers?: boolean },
): string {
  const spans: SpanReplacement[] = [];

  function collect(node: ts.Node) {
    let target: ts.EntityName | ts.Expression | undefined;
    if (ts.isTypeReferenceNode(node)) {
      target = node.typeName;
    } else if (ts.isExpressionWithTypeArguments(node)) {
      target = node.expression;
    } else if (ts.isTypeQueryNode(node)) {
      target = node.exprName;
    }

    if (target) {
      const start = target.getStart(sf);
      const end = target.getEnd();
      if (start >= rangeStart && end <= rangeEnd) {
        const name = target.getText(sf);
        const resolved = resolveTypeHref(name, ctx);
        if (resolved) {
          const attrs = resolved.external ? ` target="_blank" rel="noopener"` : "";
          const cls = resolved.external ? "vael-type-link vael-type-ext" : "vael-type-link";
          spans.push({
            start,
            end,
            html: `<a class="${cls}" href="${escapeHtml(resolved.href)}"${attrs}>${escapeHtml(name)}</a>`,
          });
        }
      }
    }

    // Also strip leading JSDoc comments inside multi-line bodies (classes/interfaces)
    ts.forEachChild(node, collect);
  }
  collect(rootNode);

  // Deduplicate / keep non-overlapping sorted spans
  spans.sort((a, b) => a.start - b.start || a.end - b.end);
  const cleanSpans: SpanReplacement[] = [];
  let cursor = rangeStart;
  for (const s of spans) {
    if (s.start >= cursor) {
      cleanSpans.push(s);
      cursor = s.end;
    }
  }

  const rawText = sf.text;
  let out = "";
  let pos = rangeStart;
  for (const s of cleanSpans) {
    if (s.start > pos) {
      out += highlightPlainCode(rawText.slice(pos, s.start));
    }
    out += s.html;
    pos = s.end;
  }
  if (pos < rangeEnd) {
    out += highlightPlainCode(rawText.slice(pos, rangeEnd));
  }

  // Normalize indentation if requested
  if (options?.stripIndent && options.stripIndent > 0) {
    const padRe = new RegExp(`^ {1,${options.stripIndent}}`, "gm");
    out = out.replace(padRe, "");
  }
  return out.trim();
}

/**
 * Strip embedded JSDoc comments from class/interface signature blocks by keeping
 * only the outer header + clean member signatures (without repeating walls of
 * member JSDoc inside the top `<pre class="vael-sig">` block).
 */
function renderClassOrInterfaceSummarySig(
  sf: ts.SourceFile,
  node: ts.ClassDeclaration | ts.InterfaceDeclaration,
  ctx: LinkContext,
): string {
  const start = node.getStart(sf);
  const fullText = sf.text;
  const openBrace = fullText.indexOf("{", start);
  if (openBrace === -1) {
    return renderAstRangeWithLinks(sf, start, node.getEnd(), node, ctx);
  }
  const headerHtml = renderAstRangeWithLinks(sf, start, openBrace + 1, node, ctx);
  const members = node.members;
  if (members.length === 0) {
    return `${headerHtml} }`;
  }
  const memberLines: string[] = [];
  for (const m of members) {
    const mStart = m.getStart(sf);
    const mEnd = m.getEnd();
    const mHtml = renderAstRangeWithLinks(sf, mStart, mEnd, m, ctx, { stripIndent: 2 });
    const indented = mHtml
      .split("\n")
      .map((l) => `  ${l}`)
      .join("\n");
    memberLines.push(indented);
  }
  return `${headerHtml}\n${memberLines.join("\n")}\n}`;
}

function renderTypeLiteralConstSummarySig(
  sf: ts.SourceFile,
  stmt: ts.VariableStatement,
  typeNode: ts.TypeLiteralNode,
  ctx: LinkContext,
): string {
  const start = stmt.getStart(sf);
  const typeStart = typeNode.getStart(sf);
  const openBrace = sf.text.indexOf("{", typeStart);
  if (openBrace === -1) {
    return renderAstRangeWithLinks(sf, start, stmt.getEnd(), stmt, ctx, {
      stripIndent: detectIndent(sf, start),
    });
  }
  const headerHtml = renderAstRangeWithLinks(sf, start, openBrace + 1, stmt, ctx, {
    stripIndent: detectIndent(sf, start),
  });
  const members = typeNode.members;
  if (members.length === 0) {
    return `${headerHtml} };`;
  }
  const memberLines: string[] = [];
  for (const m of members) {
    const mStart = m.getStart(sf);
    const mEnd = m.getEnd();
    const mHtml = renderAstRangeWithLinks(sf, mStart, mEnd, m, ctx, {
      stripIndent: detectIndent(sf, mStart),
    });
    const indented = mHtml
      .split("\n")
      .map((l) => `  ${l}`)
      .join("\n");
    memberLines.push(indented);
  }
  return `${headerHtml}\n${memberLines.join("\n")}\n};`;
}
function detectIndent(sf: ts.SourceFile, nodeStart: number): number {
  const lineStart = sf.text.lastIndexOf("\n", nodeStart - 1) + 1;
  const prefix = sf.text.slice(lineStart, nodeStart);
  const match = prefix.match(/^( +)/);
  return match ? match[1].length : 0;
}

// ---------------------------------------------------------------------------
// Module AST Parser
// ---------------------------------------------------------------------------

function parseParamsFromSignature(
  sf: ts.SourceFile,
  params: ts.NodeArray<ts.ParameterDeclaration>,
  paramDocs: Map<string, string>,
  ctx: LinkContext,
): ParamDoc[] {
  return params.map((p) => {
    const rawName = p.name.getText(sf);
    const rest = Boolean(p.dotDotDotToken);
    const optional = Boolean(p.questionToken) || Boolean(p.initializer);
    let typeHtml = `<span class="vael-tok-kw">unknown</span>`;
    if (p.type) {
      typeHtml = renderAstRangeWithLinks(sf, p.type.getStart(sf), p.type.getEnd(), p.type, ctx);
    }
    const description = paramDocs.get(rawName) ?? "";
    return {
      name: rest ? `...${rawName}` : rawName,
      optional,
      rest,
      typeHtml,
      description,
    };
  });
}

function parseReturnTypeHtml(
  sf: ts.SourceFile,
  typeNode: ts.TypeNode | undefined,
  ctx: LinkContext,
): string {
  if (!typeNode) return `<span class="vael-tok-kw">void</span>`;
  return renderAstRangeWithLinks(sf, typeNode.getStart(sf), typeNode.getEnd(), typeNode, ctx);
}

function stripTrailingPeriod(text: string): string {
  return text.replace(/\.+$/, "").trim();
}

function deduplicateDescriptions(descs: string[]): string[] {
  const unique: string[] = [];
  for (const raw of descs) {
    const trimmed = raw.trim();
    if (trimmed && !unique.includes(trimmed)) {
      unique.push(trimmed);
    }
  }
  return unique.filter((d, i) => {
    const norm = stripTrailingPeriod(d).toLowerCase();
    return !unique.some(
      (other, j) => i !== j && stripTrailingPeriod(other).toLowerCase().includes(norm),
    );
  });
}

/**
 * Joins descriptions that came from different overloads.
 *
 * A semicolon glues a trailing availability note onto the next overload.
 * A blank line keeps each overload's text in its own paragraph.
 */
function joinDescriptions(descs: string[]): string {
  const clean = deduplicateDescriptions(descs);
  if (clean.length === 0) return "";
  if (clean.length === 1) return clean[0];
  return clean.join("\n\n");
}

function joinUnionTypeHtml(types: string[]): string {
  const unique = Array.from(new Set(types.filter(Boolean)));
  if (unique.length === 0) return "";
  if (unique.length === 1) return unique[0];
  return unique
    .map((t) => (t.includes(" =&gt; ") && !t.startsWith("(") ? `(${t})` : t))
    .join(" | ");
}

function areOverloadsAligned(paramLists: ParamDoc[][]): boolean {
  if (paramLists.length <= 1) return true;
  let longest = paramLists[0];
  for (const list of paramLists) {
    if (list.length > longest.length) longest = list;
  }
  for (const list of paramLists) {
    for (let i = 0; i < list.length; i++) {
      if (list[i].name !== longest[i].name) return false;
    }
  }
  return true;
}

function mergeAlignedParams(paramLists: ParamDoc[][]): ParamDoc[] {
  if (paramLists.length === 0) return [];
  let longest = paramLists[0];
  for (const list of paramLists) {
    if (list.length > longest.length) longest = list;
  }
  const merged: ParamDoc[] = [];
  for (let i = 0; i < longest.length; i++) {
    const atPos = paramLists.filter((list) => i < list.length).map((list) => list[i]);
    const optional =
      atPos.some((p) => p.optional) || paramLists.some((list) => list.length <= i);
    const rest = atPos.some((p) => p.rest);
    const typeHtml = joinUnionTypeHtml(atPos.map((p) => p.typeHtml));
    const description = joinDescriptions(atPos.map((p) => p.description));
    merged.push({
      name: longest[i].name,
      optional,
      rest,
      typeHtml,
      description,
    });
  }
  return merged;
}

function mergeReturns(returnsList: ReturnDoc[]): ReturnDoc[] {
  const byType = new Map<string, string[]>();
  for (const r of returnsList) {
    if (!r.typeHtml) continue;
    const descs = byType.get(r.typeHtml) ?? [];
    if (r.description.trim()) descs.push(r.description.trim());
    byType.set(r.typeHtml, descs);
  }
  const merged: ReturnDoc[] = [];
  for (const [typeHtml, descs] of byType) {
    merged.push({
      typeHtml,
      description: joinDescriptions(descs),
    });
  }
  return merged;
}

function mergeThrowsAcrossOverloads(docs: ExtractedJSDoc[]): ThrowsDoc[] {
  const byType = new Map<string, string[]>();
  for (const d of docs) {
    for (const t of d.throws) {
      const descs = byType.get(t.type) ?? [];
      if (t.description.trim()) descs.push(t.description.trim());
      byType.set(t.type, descs);
    }
  }
  const merged: ThrowsDoc[] = [];
  for (const [type, descs] of byType) {
    merged.push({
      type,
      description: joinDescriptions(descs),
    });
  }
  return merged;
}

interface CallableOverloadResult {
  summary: string;
  params: ParamDoc[];
  returns: ReturnDoc[];
  overloads?: OverloadDoc[];
  throws: ThrowsDoc[];
}

function buildCallableOverloadData(
  sf: ts.SourceFile,
  fnName: string,
  sigs: readonly { parameters: ts.NodeArray<ts.ParameterDeclaration>; type?: ts.TypeNode }[],
  docs: ExtractedJSDoc[],
  ctx: LinkContext,
  isConstructor = false,
): CallableOverloadResult {
  const paramLists = sigs.map((s, idx) =>
    parseParamsFromSignature(sf, s.parameters, docs[idx].params, ctx),
  );
  const returnsList: ReturnDoc[] = sigs.map((s, idx) => ({
    typeHtml: isConstructor ? "" : parseReturnTypeHtml(sf, s.type, ctx),
    description: docs[idx].returns,
  }));
  const throws = mergeThrowsAcrossOverloads(docs);

  if (sigs.length > 1 && !areOverloadsAligned(paramLists)) {
    const topSummary = docs.map((d) => d.summary).find(Boolean) ?? "";
    const overloads: OverloadDoc[] = sigs.map((_, idx) => {
      const params = paramLists[idx];
      const paramSig = params
        .map((p) => `${p.name}${p.optional ? "?" : ""}`)
        .join(", ");
      const ovSummary =
        docs[idx].summary && docs[idx].summary !== topSummary ? docs[idx].summary : "";
      return {
        signatureLabel: `${fnName}(${paramSig})`,
        summary: ovSummary,
        params,
        returns: isConstructor ? [] : mergeReturns([returnsList[idx]]),
      };
    });
    return {
      summary: topSummary,
      params: [],
      returns: [],
      overloads,
      throws,
    };
  }

  return {
    summary: Array.from(new Set(docs.map((d) => d.summary).filter(Boolean))).join("\n\n"),
    params: mergeAlignedParams(paramLists),
    returns: isConstructor ? [] : mergeReturns(returnsList),
    throws,
  };
}

function collectMethodHeadingNamesFromMembers(
  members: readonly ts.TypeElement[] | readonly ts.ClassElement[],
  sf: ts.SourceFile,
): string[] {
  const seenKeys = new Set<string>();
  const names: string[] = [];
  for (const m of members) {
    if (ts.isMethodDeclaration(m) || ts.isMethodSignature(m)) {
      const name = m.name.getText(sf);
      const isStatic = Boolean(
        ts.canHaveModifiers(m) && ts.getModifiers(m)?.some((mod) => mod.kind === ts.SyntaxKind.StaticKeyword),
      );
      const key = `${isStatic ? "static:" : "inst:"}${name}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        names.push(name);
      }
    }
  }
  return names;
}

function collectMethodHeadingNames(
  node: ts.ClassDeclaration | ts.InterfaceDeclaration,
  sf: ts.SourceFile,
): string[] {
  return collectMethodHeadingNamesFromMembers(node.members, sf);
}

function parseTypeMembers(
  sf: ts.SourceFile,
  members: readonly ts.TypeElement[] | readonly ts.ClassElement[],
  ownerName: string | undefined,
  ctx: LinkContext,
  defaultSince: string,
): MemberDoc[] {
  const result: MemberDoc[] = [];
  const methodGroups = new Map<string, { overloads: (ts.MethodSignature | ts.MethodDeclaration)[]; isStatic: boolean }>();
  const ctorOverloads: (ts.ConstructorDeclaration | ts.ConstructSignatureDeclaration)[] = [];

  for (const m of members) {
    if (ts.isConstructorDeclaration(m) || ts.isConstructSignatureDeclaration(m)) {
      ctorOverloads.push(m);
    } else if (ts.isPropertyDeclaration(m) || ts.isPropertySignature(m)) {
      const name = m.name.getText(sf);
      const doc = extractJSDoc(m, defaultSince);
      const isStatic = Boolean(
        ts.canHaveModifiers(m) && ts.getModifiers(m)?.some((mod) => mod.kind === ts.SyntaxKind.StaticKeyword),
      );
      const isReadonly = Boolean(
        ts.canHaveModifiers(m) && ts.getModifiers(m)?.some((mod) => mod.kind === ts.SyntaxKind.ReadonlyKeyword),
      );
      const isOptional = Boolean(m.questionToken);
      const typeHtml = m.type
        ? renderAstRangeWithLinks(sf, m.type.getStart(sf), m.type.getEnd(), m.type, ctx)
        : `<span class="vael-tok-kw">unknown</span>`;
      result.push({
        kind: "property",
        name,
        isStatic,
        isReadonly,
        isOptional,
        summary: doc.summary,
        since: doc.since,
        signaturesHtml: [renderAstRangeWithLinks(sf, m.getStart(sf), m.getEnd(), m, ctx)],
        params: [],
        returns: [],
        propertyTypeHtml: typeHtml,
        throws: doc.throws,
        examples: doc.examples,
      });
    } else if (ts.isMethodDeclaration(m) || ts.isMethodSignature(m)) {
      const name = m.name.getText(sf);
      const isStatic = Boolean(
        ts.canHaveModifiers(m) && ts.getModifiers(m)?.some((mod) => mod.kind === ts.SyntaxKind.StaticKeyword),
      );
      const key = `${isStatic ? "static:" : "inst:"}${name}`;
      const grp = methodGroups.get(key);
      if (grp) {
        grp.overloads.push(m);
      } else {
        methodGroups.set(key, { overloads: [m], isStatic });
      }
    } else if (ts.isCallSignatureDeclaration(m)) {
      const doc = extractJSDoc(m, defaultSince);
      const overloadData = buildCallableOverloadData(sf, "(call)", [m], [doc], ctx);
      result.push({
        kind: "call",
        name: "(call signature)",
        isStatic: false,
        isReadonly: false,
        isOptional: false,
        summary: overloadData.summary,
        since: doc.since,
        signaturesHtml: [
          renderAstRangeWithLinks(sf, m.getStart(sf), m.getEnd(), m, ctx, {
            stripIndent: detectIndent(sf, m.getStart(sf)),
          }),
        ],
        params: overloadData.params,
        returns: overloadData.returns,
        throws: overloadData.throws,
        examples: doc.examples,
      });
    }
  }

  if (ctorOverloads.length > 0) {
    const docs = ctorOverloads.map((c) => extractJSDoc(c, defaultSince));
    const ctorName = ownerName ? `new ${ownerName}` : "constructor";
    const overloadData = buildCallableOverloadData(sf, ctorName, ctorOverloads, docs, ctx, true);
    result.unshift({
      kind: "constructor",
      name: "constructor",
      isStatic: false,
      isReadonly: false,
      isOptional: false,
      summary: overloadData.summary,
      since: docs[0].since,
      signaturesHtml: ctorOverloads.map((c) =>
        renderAstRangeWithLinks(sf, c.getStart(sf), c.getEnd(), c, ctx, { stripIndent: detectIndent(sf, c.getStart(sf)) }),
      ),
      params: overloadData.params,
      returns: [],
      overloads: overloadData.overloads,
      throws: overloadData.throws,
      examples: docs.flatMap((d) => d.examples),
    });
  }

  for (const [, grp] of methodGroups) {
    const first = grp.overloads[0];
    const name = first.name.getText(sf);
    const docs = grp.overloads.map((o) => extractJSDoc(o, defaultSince));
    const overloadData = buildCallableOverloadData(sf, name, grp.overloads, docs, ctx);
    result.push({
      kind: "method",
      name,
      isStatic: grp.isStatic,
      isReadonly: false,
      isOptional: false,
      summary: overloadData.summary,
      since: docs[0].since,
      signaturesHtml: grp.overloads.map((o) =>
        renderAstRangeWithLinks(sf, o.getStart(sf), o.getEnd(), o, ctx, { stripIndent: detectIndent(sf, o.getStart(sf)) }),
      ),
      params: overloadData.params,
      returns: overloadData.returns,
      overloads: overloadData.overloads,
      throws: overloadData.throws,
      examples: docs.flatMap((d) => d.examples),
    });
  }

  return result;
}

function parseClassOrInterfaceMembers(
  sf: ts.SourceFile,
  node: ts.ClassDeclaration | ts.InterfaceDeclaration,
  ctx: LinkContext,
  defaultSince: string,
): MemberDoc[] {
  return parseTypeMembers(sf, node.members, node.name?.text, ctx, defaultSince);
}

const CATEGORY_ORDER: { kind: SymbolKind | "values"; title: string; kinds: SymbolKind[] }[] = [
  { kind: "function", title: "Functions", kinds: ["function"] },
  { kind: "class", title: "Classes", kinds: ["class"] },
  { kind: "interface", title: "Interfaces", kinds: ["interface"] },
  { kind: "type", title: "Type Aliases", kinds: ["type"] },
  { kind: "values", title: "Constants", kinds: ["const", "let"] },
  { kind: "default", title: "Default Export", kinds: ["default"] },
];

/** Return true if a top-level statement carries an `export` modifier. */
function hasExportModifier(node: ts.Node): boolean {
  return Boolean(
    ts.canHaveModifiers(node) && ts.getModifiers(node)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword),
  );
}

function getTopLevelExportDescriptor(
  stmt: ts.Statement,
  sf: ts.SourceFile,
): { name: string; kind: SymbolKind; methodNames: string[] } | null {
  if (ts.isFunctionDeclaration(stmt) && stmt.name && hasExportModifier(stmt)) {
    return { name: stmt.name.text, kind: "function", methodNames: [] };
  }
  if (ts.isClassDeclaration(stmt) && stmt.name && hasExportModifier(stmt)) {
    return { name: stmt.name.text, kind: "class", methodNames: collectMethodHeadingNames(stmt, sf) };
  }
  if (ts.isInterfaceDeclaration(stmt) && hasExportModifier(stmt)) {
    return { name: stmt.name.text, kind: "interface", methodNames: collectMethodHeadingNames(stmt, sf) };
  }
  if (ts.isTypeAliasDeclaration(stmt) && hasExportModifier(stmt)) {
    return { name: stmt.name.text, kind: "type", methodNames: [] };
  }
  if (ts.isVariableStatement(stmt)) {
    const isExported = hasExportModifier(stmt);
    if (isExported && stmt.declarationList.declarations[0]?.name) {
      const decl = stmt.declarationList.declarations[0];
      const isLet = (stmt.declarationList.flags & ts.NodeFlags.Let) !== 0;
      const methodNames =
        decl.type && ts.isTypeLiteralNode(decl.type)
          ? collectMethodHeadingNamesFromMembers(decl.type.members, sf)
          : [];
      return {
        name: decl.name.getText(sf),
        kind: isLet ? "let" : "const",
        methodNames,
      };
    }
  }
  if (ts.isExportAssignment(stmt)) {
    return { name: "default export", kind: "default", methodNames: [] };
  }
  return null;
}

function collectDefaultExportMembersFromSf(sf: ts.SourceFile): string[] {
  for (const stmt of sf.statements) {
    if (ts.isModuleDeclaration(stmt) && stmt.body && ts.isModuleBlock(stmt.body)) {
      const localTypes = new Map<string, ts.TypeNode>();
      for (const inner of stmt.body.statements) {
        if (ts.isVariableStatement(inner)) {
          const isExported = Boolean(
            ts.canHaveModifiers(inner) &&
              ts.getModifiers(inner)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword),
          );
          const decl = inner.declarationList.declarations[0];
          if (!isExported && decl?.type) {
            localTypes.set(decl.name.getText(sf), decl.type);
          }
        } else if (ts.isExportAssignment(inner)) {
          const exprName = inner.expression.getText(sf);
          const typeNode = localTypes.get(exprName);
          if (typeNode && ts.isTypeLiteralNode(typeNode)) {
            const members: string[] = [];
            for (const m of typeNode.members) {
              if ((ts.isPropertySignature(m) || ts.isMethodSignature(m)) && m.name) {
                members.push(m.name.getText(sf));
              }
            }
            return members;
          }
        }
      }
    }
  }
  return [];
}

function collectExportInfoFromDts(filePath: string): { exports: Set<string>; defaultMembers: Set<string> } {
  const exports = new Set<string>();
  const src = fs.readFileSync(filePath, "utf8");
  const sf = ts.createSourceFile(filePath, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  for (const stmt of sf.statements) {
    if (ts.isModuleDeclaration(stmt) && stmt.body && ts.isModuleBlock(stmt.body)) {
      for (const inner of stmt.body.statements) {
        const desc = getTopLevelExportDescriptor(inner, sf);
        if (desc) exports.add(desc.name);
      }
    }
  }
  const defaultMembers = new Set(collectDefaultExportMembersFromSf(sf));
  return { exports, defaultMembers };
}

function symbolSlugKey(kind: SymbolKind, name: string): string {
  return kind === "function" ? `fn:${name}` : `${kind}:${name}`;
}

function parseModuleFile(spec: ModuleSpec, primaryPath: string, litePath?: string): ParsedModule {
  const src = fs.readFileSync(primaryPath, "utf8");
  const sf = ts.createSourceFile(primaryPath, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const liteInfo = litePath && fs.existsSync(litePath) ? collectExportInfoFromDts(litePath) : null;
  const liteExports = liteInfo?.exports ?? null;

  let modStmt: ts.ModuleDeclaration | undefined;
  for (const s of sf.statements) {
    if (ts.isModuleDeclaration(s)) {
      modStmt = s;
      break;
    }
  }
  if (!modStmt || !modStmt.body || !ts.isModuleBlock(modStmt.body)) {
    throw new Error(`Expected declare module block in ${primaryPath}`);
  }

  const modDoc = extractJSDoc(modStmt, "0.0.0-alpha.0");
  const stmts = modStmt.body.statements;

  // Build local symbol -> slug map in the EXACT rendered heading order of renderModulePage:
  // optional ## Example -> each non-empty ## <Category> -> ### <Symbol> -> #### <Class/Interface>.<Method>
  const slugger = new GithubSlugger();
  if (modDoc.examples.length > 0) {
    slugger.slug("Example");
  }
  const descriptors: { name: string; kind: SymbolKind; methodNames: string[] }[] = [];
  const seenKeys = new Set<string>();
  for (const stmt of stmts) {
    const desc = getTopLevelExportDescriptor(stmt, sf);
    if (desc) {
      const descKey = symbolSlugKey(desc.kind, desc.name);
      if (!seenKeys.has(descKey)) {
        seenKeys.add(descKey);
        descriptors.push(desc);
      }
    }
  }
  const localSymbols = new Map<string, string>();
  const symbolSlugs = new Map<string, string>();
  for (const cat of CATEGORY_ORDER) {
    const catItems = descriptors.filter((d) => cat.kinds.includes(d.kind));
    if (catItems.length === 0) continue;
    slugger.slug(cat.title);
    for (const item of catItems) {
      const slug = slugger.slug(item.name);
      symbolSlugs.set(symbolSlugKey(item.kind, item.name), slug);
      if (!localSymbols.has(item.name)) {
        localSymbols.set(item.name, `#${slug}`);
      }
      for (const mName of item.methodNames) {
        slugger.slug(`${item.name}.${mName}`);
      }
    }
  }

  const ctx: LinkContext = {
    currentSpec: spec.specifier,
    localSymbols,
  };

  // Track non-exported local `const _default: ...` so `export default _default` shows full shape
  const localConsts = new Map<string, { stmt: ts.VariableStatement; doc: ExtractedJSDoc }>();
  const fnGroups = new Map<string, ts.FunctionDeclaration[]>();
  const orderedKeys: string[] = [];
  const otherSymbols: Map<string, ExportedSymbol> = new Map();

  for (const stmt of stmts) {
    if (ts.isVariableStatement(stmt)) {
      const isExported = hasExportModifier(stmt);
      const decl = stmt.declarationList.declarations[0];
      if (!decl) continue;
      const name = decl.name.getText(sf);
      if (!isExported) {
        localConsts.set(name, { stmt, doc: extractJSDoc(stmt, modDoc.since) });
        continue;
      }
      const isLet = (stmt.declarationList.flags & ts.NodeFlags.Let) !== 0;
      const doc = extractJSDoc(stmt, modDoc.since);
      const typeHtml = decl.type
        ? renderAstRangeWithLinks(sf, decl.type.getStart(sf), decl.type.getEnd(), decl.type, ctx)
        : `<span class="vael-tok-kw">unknown</span>`;
      const engines: "both" | "v8-only" =
        !spec.hasLite || (liteExports && !liteExports.has(name)) ? "v8-only" : "both";

      const isTypeLiteral = Boolean(decl.type && ts.isTypeLiteralNode(decl.type));
      const signatureHtml =
        decl.type && ts.isTypeLiteralNode(decl.type)
          ? renderTypeLiteralConstSummarySig(sf, stmt, decl.type, ctx)
          : renderAstRangeWithLinks(sf, stmt.getStart(sf), stmt.getEnd(), stmt, ctx, {
              stripIndent: detectIndent(sf, stmt.getStart(sf)),
            });
      const members =
        isTypeLiteral && decl.type && ts.isTypeLiteralNode(decl.type)
          ? parseTypeMembers(sf, decl.type.members, name, ctx, doc.since)
          : [];

      const kind: SymbolKind = isLet ? "let" : "const";
      const key = `const:${name}`;
      orderedKeys.push(key);
      otherSymbols.set(key, {
        name,
        kind,
        slug: symbolSlugs.get(symbolSlugKey(kind, name))!,
        summary: doc.summary,
        since: doc.since,
        engines,
        signaturesHtml: [signatureHtml],
        params: [],
        returns: [{ typeHtml, description: "" }],
        throws: mergeThrowsAcrossOverloads([doc]),
        examples: doc.examples,
        members,
      });
    } else if (ts.isFunctionDeclaration(stmt) && stmt.name && hasExportModifier(stmt)) {
      const name = stmt.name.text;
      const key = `fn:${name}`;
      const existing = fnGroups.get(key);
      if (existing) {
        existing.push(stmt);
      } else {
        fnGroups.set(key, [stmt]);
        orderedKeys.push(key);
      }
    } else if (ts.isClassDeclaration(stmt) && stmt.name && hasExportModifier(stmt)) {
      const name = stmt.name.text;
      const doc = extractJSDoc(stmt, modDoc.since);
      const engines: "both" | "v8-only" =
        !spec.hasLite || (liteExports && !liteExports.has(name)) ? "v8-only" : "both";
      const heritageClause = stmt.heritageClauses?.[0];
      const heritageHtml = heritageClause
        ? renderAstRangeWithLinks(sf, heritageClause.getStart(sf), heritageClause.getEnd(), heritageClause, ctx)
        : undefined;
      const key = `class:${name}`;
      orderedKeys.push(key);
      otherSymbols.set(key, {
        name,
        kind: "class",
        slug: symbolSlugs.get(symbolSlugKey("class", name))!,
        summary: doc.summary,
        since: doc.since,
        engines,
        signaturesHtml: [renderClassOrInterfaceSummarySig(sf, stmt, ctx)],
        params: [],
        returns: [],
        throws: mergeThrowsAcrossOverloads([doc]),
        examples: doc.examples,
        members: parseClassOrInterfaceMembers(sf, stmt, ctx, doc.since),
        heritageHtml,
      });
    } else if (ts.isInterfaceDeclaration(stmt) && hasExportModifier(stmt)) {
      const name = stmt.name.text;
      const doc = extractJSDoc(stmt, modDoc.since);
      const engines: "both" | "v8-only" =
        !spec.hasLite || (liteExports && !liteExports.has(name)) ? "v8-only" : "both";
      const key = `iface:${name}`;
      orderedKeys.push(key);
      otherSymbols.set(key, {
        name,
        kind: "interface",
        slug: symbolSlugs.get(symbolSlugKey("interface", name))!,
        summary: doc.summary,
        since: doc.since,
        engines,
        signaturesHtml: [renderClassOrInterfaceSummarySig(sf, stmt, ctx)],
        params: [],
        returns: [],
        throws: mergeThrowsAcrossOverloads([doc]),
        examples: doc.examples,
        members: parseClassOrInterfaceMembers(sf, stmt, ctx, doc.since),
      });
    } else if (ts.isTypeAliasDeclaration(stmt) && hasExportModifier(stmt)) {
      const name = stmt.name.text;
      const doc = extractJSDoc(stmt, modDoc.since);
      const engines: "both" | "v8-only" =
        !spec.hasLite || (liteExports && !liteExports.has(name)) ? "v8-only" : "both";
      const key = `type:${name}`;
      orderedKeys.push(key);
      otherSymbols.set(key, {
        name,
        kind: "type",
        slug: symbolSlugs.get(symbolSlugKey("type", name))!,
        summary: doc.summary,
        since: doc.since,
        engines,
        signaturesHtml: [
          renderAstRangeWithLinks(sf, stmt.getStart(sf), stmt.getEnd(), stmt, ctx, {
            stripIndent: detectIndent(sf, stmt.getStart(sf)),
          }),
        ],
        params: [],
        returns: [],
        throws: mergeThrowsAcrossOverloads([doc]),
        examples: doc.examples,
        members: [],
      });
    } else if (ts.isExportAssignment(stmt)) {
      const doc = extractJSDoc(stmt, modDoc.since);
      const exprText = stmt.expression.getText(sf);
      const localDecl = localConsts.get(exprText);
      const summary = doc.summary || localDecl?.doc.summary || `Default export of \`${spec.specifier}\`.`;
      const since = doc.since || localDecl?.doc.since || modDoc.since;
      const sigs: string[] = [];
      if (localDecl) {
        sigs.push(
          renderAstRangeWithLinks(
            sf,
            localDecl.stmt.getStart(sf),
            localDecl.stmt.getEnd(),
            localDecl.stmt,
            ctx,
            { stripIndent: detectIndent(sf, localDecl.stmt.getStart(sf)) },
          ),
        );
      }
      sigs.push(
        renderAstRangeWithLinks(sf, stmt.getStart(sf), stmt.getEnd(), stmt, ctx, {
          stripIndent: detectIndent(sf, stmt.getStart(sf)),
        }),
      );
      const engines: "both" | "v8-only" =
        !spec.hasLite || (liteExports && !liteExports.has("default export")) ? "v8-only" : "both";

      let parityNote: string | undefined;
      if (liteInfo) {
        const primaryDefaultMembers = collectDefaultExportMembersFromSf(sf);
        const omittedInLite = primaryDefaultMembers.filter((m) => !liteInfo.defaultMembers.has(m));
        if (omittedInLite.length > 0) {
          const memberList = omittedInLite.map((m) => `\`${m}\``).join(", ");
          const verb = omittedInLite.length === 1 ? "is" : "are";
          parityNote = `**vjs-lite parity:** ${memberList} ${verb} available in \`vjs\` (V8) only and omitted from the default export in \`vjs-lite\`.`;
        }
      }

      const key = "default:export";
      orderedKeys.push(key);
      otherSymbols.set(key, {
        name: "default export",
        kind: "default",
        slug: symbolSlugs.get(symbolSlugKey("default", "default export"))!,
        summary,
        since,
        engines,
        signaturesHtml: sigs,
        params: [],
        returns: [],
        throws: mergeThrowsAcrossOverloads([doc]),
        examples: doc.examples,
        members: [],
        parityNote,
      });
    }
  }

  // Finalize symbols list in exact CATEGORY_ORDER (preserving declaration order within each category)
  const rawSymbols: ExportedSymbol[] = [];
  for (const key of orderedKeys) {
    if (key.startsWith("fn:")) {
      const overloads = fnGroups.get(key)!;
      const name = overloads[0].name!.text;
      const docs = overloads.map((fn) => extractJSDoc(fn, modDoc.since));
      const overloadData = buildCallableOverloadData(sf, name, overloads, docs, ctx);
      const engines: "both" | "v8-only" =
        !spec.hasLite || (liteExports && !liteExports.has(name)) ? "v8-only" : "both";
      rawSymbols.push({
        name,
        kind: "function",
        slug: symbolSlugs.get(symbolSlugKey("function", name))!,
        summary: overloadData.summary,
        since: docs[0].since,
        engines,
        signaturesHtml: overloads.map((fn) =>
          renderAstRangeWithLinks(sf, fn.getStart(sf), fn.getEnd(), fn, ctx, {
            stripIndent: detectIndent(sf, fn.getStart(sf)),
          }),
        ),
        params: overloadData.params,
        returns: overloadData.returns,
        overloads: overloadData.overloads,
        throws: overloadData.throws,
        examples: docs.flatMap((d) => d.examples),
        members: [],
      });
    } else {
      rawSymbols.push(otherSymbols.get(key)!);
    }
  }

  const symbols: ExportedSymbol[] = [];
  for (const cat of CATEGORY_ORDER) {
    symbols.push(...rawSymbols.filter((s) => cat.kinds.includes(s.kind)));
  }

  return {
    spec,
    summary: withModuleDescription(spec.specifier, modDoc.summary),
    since: modDoc.since,
    examples: modDoc.examples,
    symbols,
  };
}

/** Replaces the summary's first sentence when module metadata supplies one. */
function withModuleDescription(specifier: string, summary: string): string {
  const override = MODULE_META[specifier]?.description;
  if (!override) return summary;
  const paragraphs = summary.split(/\n\s*\n/);
  if (paragraphs.length === 0) return override;
  paragraphs[0] = override;
  return paragraphs.join("\n\n").trim();
}

// ---------------------------------------------------------------------------
// Markdown / HTML Renderer (Node / JSR Style)
// ---------------------------------------------------------------------------

function renderEnginePill(engines: "both" | "v8-only"): string {
  if (engines === "v8-only") {
    return `<span class="vael-pill vael-pill-v8">vjs only</span>`;
  }
  return `<span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span>`;
}

function renderParamsTableHtml(params: ParamDoc[]): string {
  const rows = params
    .map((p) => {
      const optBadge = p.optional ? ` <span class="vael-pill vael-pill-opt">optional</span>` : "";
      const desc = p.description ? formatInlineMdToHtml(p.description) : `<span class="vael-muted">—</span>`;
      return `<tr><td><code>${escapeHtml(p.name)}</code>${optBadge}</td><td><code class="vael-type-inline">${p.typeHtml}</code></td><td>${desc}</td></tr>`;
    })
    .join("");
  return `<table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function renderParamsBlock(params: ParamDoc[]): string {
  if (params.length === 0) return "";
  return `<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div>${renderParamsTableHtml(params)}</div>`;
}

function renderReturnsContent(returns: ReturnDoc[]): string {
  if (returns.length === 0) return "";
  if (returns.length === 1) {
    const r = returns[0];
    const desc = r.description ? ` — ${formatInlineMdToHtml(r.description)}` : "";
    return `<div class="vael-api-return"><code class="vael-type-inline">${r.typeHtml}</code>${desc}</div>`;
  }
  const items = returns
    .map(
      (r) =>
        `<li><code class="vael-type-inline">${r.typeHtml}</code>${r.description ? ` — ${formatInlineMdToHtml(r.description)}` : ""}</li>`,
    )
    .join("");
  return `<ul class="vael-api-throws">${items}</ul>`;
}

function renderReturnsBlock(returns: ReturnDoc[]): string {
  if (returns.length === 0) return "";
  return `<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div>${renderReturnsContent(returns)}</div>`;
}

function renderOverloadsBlock(overloads: OverloadDoc[]): string {
  if (overloads.length === 0) return "";
  return overloads
    .map((ov, idx) => {
      const parts: string[] = [
        `<div class="vael-api-sublabel">Overload ${idx + 1} — <code>${escapeHtml(ov.signatureLabel)}</code></div>`,
      ];
      if (ov.summary) {
        parts.push(`<p>${formatInlineMdToHtml(ov.summary)}</p>`);
      }
      if (ov.params.length > 0) {
        parts.push(renderParamsTableHtml(ov.params));
      }
      if (ov.returns.length > 0) {
        parts.push(renderReturnsContent(ov.returns));
      }
      return `<div class="vael-api-subblock">${parts.join("")}</div>`;
    })
    .join("\n\n");
}

function renderThrowsBlock(throwsList: ThrowsDoc[]): string {
  if (throwsList.length === 0) return "";
  const items = throwsList
    .map((t) => `<li><code>${escapeHtml(t.type)}</code>${t.description ? ` — ${formatInlineMdToHtml(t.description)}` : ""}</li>`)
    .join("");
  return `<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws">${items}</ul></div>`;
}

function pushExampleBlocks(lines: string[], examples: string[]): void {
  if (examples.length === 0) return;
  const label = examples.length === 1 ? "Example" : "Examples";
  lines.push("", `<div class="vael-api-sublabel">${label}</div>`);
  for (const ex of examples) {
    // JSDoc examples may contain a fenced snippet followed by explanatory prose.
    // Wrapping that again closes the outer fence early and hides later headings.
    if (/^```/m.test(ex)) lines.push("", ex);
    else lines.push("", "```ts", ex, "```");
  }
}

function renderMemberSection(
  parentName: string,
  members: MemberDoc[],
  slugger: GithubSlugger,
): string[] {
  const lines: string[] = [];
  const ctors = members.filter((m) => m.kind === "constructor");
  const props = members.filter((m) => m.kind === "property");
  const calls = members.filter((m) => m.kind === "call");
  const methods = members.filter((m) => m.kind === "method");

  if (ctors.length > 0) {
    const c = ctors[0];
    lines.push("", `<div class="vael-api-sublabel">Constructor</div>`);
    lines.push(`<pre class="vael-sig"><code>${c.signaturesHtml.join("\n")}</code></pre>`);
    if (c.summary) lines.push("", c.summary);
    if (c.overloads && c.overloads.length > 0) {
      lines.push("", renderOverloadsBlock(c.overloads));
    } else {
      const pHtml = renderParamsBlock(c.params);
      if (pHtml) lines.push("", pHtml);
    }
    const tHtml = renderThrowsBlock(c.throws);
    if (tHtml) lines.push("", tHtml);
    pushExampleBlocks(lines, c.examples);
  }

  if (calls.length > 0) {
    for (const c of calls) {
      lines.push("", `<div class="vael-api-sublabel">Call Signature</div>`);
      lines.push(`<pre class="vael-sig"><code>${c.signaturesHtml.join("\n")}</code></pre>`);
      if (c.summary) lines.push("", c.summary);
      const pHtml = renderParamsBlock(c.params);
      if (pHtml) lines.push("", pHtml);
      const rHtml = renderReturnsBlock(c.returns);
      if (rHtml) lines.push("", rHtml);
      const tHtml = renderThrowsBlock(c.throws);
      if (tHtml) lines.push("", tHtml);
      pushExampleBlocks(lines, c.examples);
    }
  }

  if (props.length > 0) {
    const rows = props
      .map((p) => {
        const badges: string[] = [];
        if (p.isStatic) badges.push(`<span class="vael-pill vael-pill-kind">static</span>`);
        if (p.isReadonly) badges.push(`<span class="vael-pill vael-pill-opt">readonly</span>`);
        if (p.isOptional) badges.push(`<span class="vael-pill vael-pill-opt">optional</span>`);
        const desc = p.summary ? formatInlineMdToHtml(p.summary) : `<span class="vael-muted">—</span>`;
        return `<tr><td><code>${escapeHtml(p.name)}</code> ${badges.join(" ")}</td><td><code class="vael-type-inline">${p.propertyTypeHtml ?? ""}</code></td><td>${desc}</td><td><span class="vael-pill vael-pill-since">v${escapeHtml(p.since)}</span></td></tr>`;
      })
      .join("");
    lines.push(
      "",
      `<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody>${rows}</tbody></table></div>`,
    );
  }

  if (methods.length > 0) {
    lines.push("", `<div class="vael-api-sublabel">Methods</div>`);
    for (const m of methods) {
      const heading = `${parentName}.${m.name}`;
      slugger.slug(heading); // keep slugger in sync
      const staticPill = m.isStatic ? `<span class="vael-pill vael-pill-kind">static</span>` : "";
      lines.push("", `#### ${heading}`, "");
      lines.push(
        `<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span>${staticPill}<span class="vael-pill vael-pill-since">Since v${escapeHtml(m.since)}</span></div>`,
      );
      lines.push(`<pre class="vael-sig"><code>${m.signaturesHtml.join("\n")}</code></pre>`);
      if (m.summary) lines.push("", m.summary);
      if (m.overloads && m.overloads.length > 0) {
        lines.push("", renderOverloadsBlock(m.overloads));
      } else {
        const pHtml = renderParamsBlock(m.params);
        if (pHtml) lines.push("", pHtml);
        const rHtml = renderReturnsBlock(m.returns);
        if (rHtml) lines.push("", rHtml);
      }
      const tHtml = renderThrowsBlock(m.throws);
      if (tHtml) lines.push("", tHtml);
      pushExampleBlocks(lines, m.examples);
    }
  }

  return lines;
}

function renderModulePage(mod: ParsedModule): string {
  const { spec, summary, since, symbols } = mod;
  const meta = MODULE_META[spec.specifier] ?? { cargoFeature: "Default" };
  const descText = (MODULE_META[spec.specifier]?.shortDescription ?? summarizeFirstSentence(summary)) ||
    `${spec.specifier} API reference`;

  // Ensure slugger tracks category headings + symbol headings identically to Starlight
  const slugger = new GithubSlugger();
  const lines: string[] = [
    "---",
    `title: "${spec.specifier}"`,
    `description: ${JSON.stringify(descText)}`,
    "---",
    "",
    summary,
    "",
  ];

  // 1. Module Header Card
  const runtimePills = [
    spec.hasV8 ? `<span class="vael-pill vael-pill-v8">vjs (V8)</span>` : "",
    spec.hasLite ? `<span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span>` : "",
  ]
    .filter(Boolean)
    .join(" ");

  lines.push(
    `<div class="vael-api-header-card">`,
    `  <div class="vael-api-header-row">`,
    `    <span class="vael-api-spec"><code>import ... from "${escapeHtml(spec.specifier)}"</code></span>`,
    `    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v${escapeHtml(since)}</span> ${runtimePills}</div>`,
    `  </div>`,
    `  <div class="vael-api-feature"><strong>Cargo feature:</strong> ${formatInlineMdToHtml(meta.cargoFeature)}</div>`,
    meta.notes ? `  <div class="vael-api-note">${formatInlineMdToHtml(meta.notes)}</div>` : "",
    `</div>`,
    "",
  );

  // Module-level examples from .d.ts @example blocks
  if (mod.examples.length > 0) {
    slugger.slug("Example");
    lines.push("## Example", "");
    for (const ex of mod.examples) {
      if (/^```/m.test(ex)) lines.push(ex, "");
      else lines.push("```ts", ex, "```", "");
    }
  }

  // 2. Top-of-Page Categorized Symbol TOC
  lines.push(`<div class="vael-api-toc">`, `<div class="vael-api-toc-title">API Symbols</div>`);
  for (const cat of CATEGORY_ORDER) {
    const items = symbols.filter((s) => cat.kinds.includes(s.kind));
    if (items.length === 0) continue;
    lines.push(`<div class="vael-api-toc-group">`);
    lines.push(`<div class="vael-api-toc-cat">${escapeHtml(cat.title)} (${items.length})</div>`);
    lines.push(`<div class="vael-api-toc-grid">`);
    for (const sym of items) {
      const short = summarizeFirstSentence(sym.summary);
      const engineBadge =
        sym.engines === "v8-only" ? `<span class="vael-pill vael-pill-v8">vjs only</span>` : "";
      lines.push(
        `<a class="vael-api-toc-item" href="#${escapeHtml(sym.slug)}"><div class="vael-api-toc-name"><code>${escapeHtml(sym.name)}</code><span class="vael-api-toc-badges">${engineBadge}<span class="vael-pill vael-pill-since">v${escapeHtml(sym.since)}</span></span></div><div class="vael-api-toc-desc">${formatInlineMdToHtml(short)}</div></a>`,
      );
    }
    lines.push(`</div></div>`);
  }
  lines.push(`</div>`, "");

  // 3. Per-Symbol JSR / Node Reference Sections
  for (const cat of CATEGORY_ORDER) {
    const items = symbols.filter((s) => cat.kinds.includes(s.kind));
    if (items.length === 0) continue;
    slugger.slug(cat.title);
    lines.push(`## ${cat.title}`, "");

    for (const sym of items) {
      slugger.slug(sym.name);
      lines.push(`### ${sym.name}`, "");
      lines.push(
        `<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">${escapeHtml(sym.kind)}</span><span class="vael-pill vael-pill-since">Since v${escapeHtml(sym.since)}</span>${renderEnginePill(sym.engines)}</div>`,
      );
      lines.push(`<pre class="vael-sig"><code>${sym.signaturesHtml.join("\n")}</code></pre>`);

      if (sym.parityNote) {
        lines.push("", `<div class="vael-api-note">${formatInlineMdToHtml(sym.parityNote)}</div>`);
      }

      if (sym.summary) {
        lines.push("", sym.summary);
      }

      if (sym.overloads && sym.overloads.length > 0) {
        lines.push("", renderOverloadsBlock(sym.overloads));
      } else {
        const paramsHtml = renderParamsBlock(sym.params);
        if (paramsHtml) lines.push("", paramsHtml);

        if (sym.kind === "function") {
          const retHtml = renderReturnsBlock(sym.returns);
          if (retHtml) lines.push("", retHtml);
        }
      }

      const throwsHtml = renderThrowsBlock(sym.throws);
      if (throwsHtml) lines.push("", throwsHtml);

      pushExampleBlocks(lines, sym.examples);

      if (sym.members.length > 0) {
        lines.push(...renderMemberSection(sym.name, sym.members, slugger));
      }

      lines.push("");
    }
  }

  return lines.filter((l) => l !== undefined).join("\n").replace(/\n{3,}/g, "\n\n");
}

// ---------------------------------------------------------------------------
// Globals Page Generator (v8/globals.d.ts + lite/globals.d.ts)
// ---------------------------------------------------------------------------

function renderGlobalsPage(v8GlobalsPath: string, liteGlobalsPath: string): string {
  const v8Src = fs.readFileSync(v8GlobalsPath, "utf8");
  const liteSrc = fs.readFileSync(liteGlobalsPath, "utf8");
  const v8Sf = ts.createSourceFile(v8GlobalsPath, v8Src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const liteSf = ts.createSourceFile(liteGlobalsPath, liteSrc, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

  const localSymbols = new Map<string, string>();
  const slugger = new GithubSlugger();
  slugger.slug("Ambient Declarations");
  for (const stmt of v8Sf.statements) {
    if (ts.isVariableStatement(stmt) && stmt.declarationList.declarations[0]) {
      const name = stmt.declarationList.declarations[0].name.getText(v8Sf);
      localSymbols.set(name, `#${slugger.slug(name)}`);
    }
  }
  slugger.slug("Functions and Type Aliases");
  for (const stmt of v8Sf.statements) {
    if ((ts.isFunctionDeclaration(stmt) || ts.isTypeAliasDeclaration(stmt)) && stmt.name) {
      localSymbols.set(stmt.name.text, `#${slugger.slug(stmt.name.text)}`);
    }
  }
  slugger.slug("Interfaces");
  for (const stmt of v8Sf.statements) {
    if (ts.isInterfaceDeclaration(stmt)) {
      const name = stmt.name.text;
      localSymbols.set(name, `#${slugger.slug(name)}`);
      if (name !== "VaelBuiltInModuleMap") {
        for (const mName of collectMethodHeadingNames(stmt, v8Sf)) {
          slugger.slug(`${name}.${mName}`);
        }
      }
    }
  }
  const ctx: LinkContext = { currentSpec: "globals", localSymbols };

  // Extract lite module map keys for comparison
  const liteMapKeys = new Set<string>();
  for (const stmt of liteSf.statements) {
    if (ts.isInterfaceDeclaration(stmt) && stmt.name.text === "VaelBuiltInModuleMap") {
      for (const m of stmt.members) {
        if (ts.isPropertySignature(m) && m.name) {
          liteMapKeys.add(m.name.getText(liteSf).replace(/^["']|["']$/g, ""));
        }
      }
    }
  }

  const lines: string[] = [
    "---",
    'title: "Globals (Web, Vael & console)"',
    'description: "Default Web/WinterCG globals, opt-in Node globals, Vael introspection, and console across native vjs and vjs-lite."',
    "---",
    "",
    "Since `v0.0.0-alpha.14`, native `vjs` (V8) and `vjs-lite` (QuickJS) enable Web/WinterCG globals by default alongside `Vael` and `console`. Node-specific globals remain opt-in.",
    "",
    "Default Web globals include streaming WHATWG `fetch` / `Headers` / `Request` / `Response`, `crypto` / `Crypto` / `SubtleCrypto` / `CryptoKey`, Web Streams, `TextEncoder` / `TextDecoder`, `atob` / `btoa`, `URL` / `URLSearchParams`, `Blob` / `File` / `FormData`, events, abort signals, `DOMException`, `structuredClone`, `MessageChannel` / `MessagePort` / `BroadcastChannel`, `queueMicrotask`, timers, and `performance` / `Performance*`. Global `fetch` permits private/loopback endpoints; [`vael:fetch`](/modules/vael-fetch/) retains SSRF-hardened defaults and atomic download/progress extensions.",
    "",
    "`--node-globals` / `VAELJS_NODE_GLOBALS` adds only `global`, `process`, `Buffer`, `setImmediate`, and `clearImmediate`. `--no-node-globals` overrides the environment without removing Web globals; `--no-node-compat` disables `node:*` modules, Node globals, npm CommonJS, and the extra WinterCG globals while keeping native `TextEncoder`, `TextDecoder`, WHATWG `URL` / `URLSearchParams`, and the WebCrypto subset (QuickJS requires `vael-crypto` or `node-compat` for WebCrypto). Lite timers require the `timers` feature. The browser Wasm playground stays at 36 `vael:*` modules without `node:*` or Web global expansion. See the [compatibility matrix](/architecture/node-compat-matrix/#opt-in-node-globals). The declarations below describe the default surface; opt-in Node globals are intentionally absent.",
    "",
    `<div class="vael-api-header-card">`,
    `  <div class="vael-api-header-row">`,
    `    <span class="vael-api-spec"><code>globalThis.Vael &amp; globalThis.console</code></span>`,
    `    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>`,
    `  </div>`,
    `  <div class="vael-api-feature"><strong>Profiles:</strong> Generated from <code>v8/globals.d.ts</code> and <code>lite/globals.d.ts</code></div>`,
    `</div>`,
    "",
    "## Ambient Declarations",
    "",
  ];

  for (const stmt of v8Sf.statements) {
    if (ts.isVariableStatement(stmt) && stmt.declarationList.declarations[0]) {
      const decl = stmt.declarationList.declarations[0];
      const name = decl.name.getText(v8Sf);
      const doc = extractJSDoc(stmt);
      const sigHtml = renderAstRangeWithLinks(v8Sf, stmt.getStart(v8Sf), stmt.getEnd(), stmt, ctx);
      lines.push(`### ${name}`, "");
      lines.push(
        `<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v${escapeHtml(doc.since)}</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>`,
      );
      lines.push(`<pre class="vael-sig"><code>${sigHtml}</code></pre>`);
      if (doc.summary) lines.push("", doc.summary);
      lines.push("");
    }
  }

  lines.push("## Functions and Type Aliases", "");
  for (const stmt of v8Sf.statements) {
    if (!(ts.isFunctionDeclaration(stmt) || ts.isTypeAliasDeclaration(stmt)) || !stmt.name) continue;
    const doc = extractJSDoc(stmt);
    const kind = ts.isFunctionDeclaration(stmt) ? "function" : "type";
    lines.push(`### ${stmt.name.text}`, "");
    lines.push(
      `<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">${kind}</span><span class="vael-pill vael-pill-since">Since v${escapeHtml(doc.since)}</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>`,
      `<pre class="vael-sig"><code>${renderAstRangeWithLinks(v8Sf, stmt.getStart(v8Sf), stmt.getEnd(), stmt, ctx)}</code></pre>`,
    );
    if (doc.summary) lines.push("", doc.summary);
    if (ts.isFunctionDeclaration(stmt)) {
      const paramsHtml = renderParamsBlock(parseParamsFromSignature(v8Sf, stmt.parameters, doc.params, ctx));
      if (paramsHtml) lines.push("", paramsHtml);
      const returnsHtml = renderReturnsBlock([{
        typeHtml: parseReturnTypeHtml(v8Sf, stmt.type, ctx),
        description: doc.returns,
      }]);
      if (returnsHtml) lines.push("", returnsHtml);
    }
    const throwsHtml = renderThrowsBlock(doc.throws);
    if (throwsHtml) lines.push("", throwsHtml);
    pushExampleBlocks(lines, doc.examples);
    lines.push("");
  }
  lines.push("## Interfaces", "");
  const innerSlugger = new GithubSlugger();
  let isFirstIface = true;
  for (const stmt of v8Sf.statements) {
    if (ts.isInterfaceDeclaration(stmt)) {
      const name = stmt.name.text;
      const doc = extractJSDoc(stmt, "0.0.0-alpha.0", isFirstIface);
      isFirstIface = false;
      const sigHtml = renderClassOrInterfaceSummarySig(v8Sf, stmt, ctx);
      lines.push(`### ${name}`, "");
      lines.push(
        `<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v${escapeHtml(doc.since)}</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>`,
      );
      lines.push(`<pre class="vael-sig"><code>${sigHtml}</code></pre>`);
      if (doc.summary) lines.push("", doc.summary);

      if (name === "VaelGlobal") {
        lines.push(
          "",
          ":::note[Engine Identifier Difference]",
          "`Vael.engine` is `\"vael\"` in `vjs` (V8) and `\"vael-lite\"` in `vjs-lite` (QuickJS).",
          ":::",
        );
      }

      if (name === "VaelBuiltInModuleMap") {
        const rows = stmt.members
          .filter(ts.isPropertySignature)
          .map((m) => {
            const specName = m.name.getText(v8Sf).replace(/^["']|["']$/g, "");
            const modSlug = specName.replace(/[:/_]/g, "-");
            const inLite = liteMapKeys.has(specName);
            const pill = inLite
              ? `<span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span>`
              : `<span class="vael-pill vael-pill-v8">vjs only</span>`;
            const typeHtml = m.type
              ? renderAstRangeWithLinks(v8Sf, m.type.getStart(v8Sf), m.type.getEnd(), m.type, ctx)
              : "";
            return `<tr><td><a href="/modules/${modSlug}/"><code>${escapeHtml(specName)}</code></a></td><td><code class="vael-type-inline">${typeHtml}</code></td><td>${pill}</td></tr>`;
          })
          .join("");
        lines.push(
          "",
          `<table class="vael-api-table"><thead><tr><th>Specifier</th><th>Returned Value Type</th><th>Availability</th></tr></thead><tbody>${rows}</tbody></table>`,
        );
      } else {
        const members = parseClassOrInterfaceMembers(v8Sf, stmt, ctx, doc.since);
        if (members.length > 0) {
          lines.push(...renderMemberSection(name, members, innerSlugger));
        }
      }
      lines.push("");
    }
  }

  return lines.join("\n").replace(/\n{3,}/g, "\n\n");
}

// ---------------------------------------------------------------------------
// Overview Page Generator
// ---------------------------------------------------------------------------

const LITE_OPT_IN_MODULES = new Set(["vael:db", "vael:db/migrate", "vael:otel"]);
const V8_OPT_IN_MODULES = new Set(["vael:amqp", "vael:nats", "vael:redis", "vael:otel"]);

function renderOverviewPage(modules: ParsedModule[]): string {
  const vaelMods = modules.filter((m) => !m.spec.isNode);
  const nodeMods = modules.filter((m) => m.spec.isNode);
  const v8Mods = modules.filter((m) => m.spec.hasV8);
  const v8DefaultMods = v8Mods.filter((m) => !V8_OPT_IN_MODULES.has(m.spec.specifier));
  const liteMods = modules.filter((m) => m.spec.hasLite);
  const liteDefaultMods = liteMods.filter((m) => !LITE_OPT_IN_MODULES.has(m.spec.specifier));
  const v8DefaultVael = v8DefaultMods.filter((m) => !m.spec.isNode).length;
  const liteDefaultVael = liteDefaultMods.filter((m) => !m.spec.isNode).length;

  const vaelRows = vaelMods
    .map((m) => {
      const v8 = m.spec.hasV8 ? (V8_OPT_IN_MODULES.has(m.spec.specifier) ? "Opt-in" : "Yes") : "No";
      const lite = LITE_OPT_IN_MODULES.has(m.spec.specifier)
        ? "Opt-in"
        : m.spec.hasLite
          ? "Yes"
          : "No";
      const summary = MODULE_META[m.spec.specifier]?.shortDescription ?? summarizeFirstSentence(m.summary);
      return `| [\`${m.spec.specifier}\`](/modules/${m.spec.slug}/) | ${v8} | ${lite} | ${summary} | \`${m.since}\` |`;
    })
    .join("\n");

  const nodeRows = nodeMods
    .map((m) => {
      const v8 = m.spec.hasV8 ? "Yes" : "No";
      const lite = m.spec.hasLite ? "Yes" : "No";
      const summary = summarizeFirstSentence(m.summary);
      return `| [\`${m.spec.specifier}\`](/modules/${m.spec.slug}/) | ${v8} | ${lite} | ${summary} | \`${m.since}\` |`;
    })
    .join("\n");

  return `---
title: Modules Overview
description: Complete index of all ${modules.length} built-in vael:* and node:* modules, plus ambient Vael and console globals across vjs and vjs-lite.
---

VaelJS exposes a canonical, explicit module surface across both the full V8 runtime (\`vjs\`) and the QuickJS runtime (\`vjs-lite\`). Built-in modules use the \`vael:*\` scheme, and opt-outable Node.js automation compatibility modules use the \`node:*\` scheme.

| Added in | Runtimes | Cargo Feature |
| --- | --- | --- |
| \`v0.0.0-alpha.0\`–\`v0.0.0-alpha.20\` | \`vjs\` (V8: ${v8Mods.length} total, ${v8DefaultMods.length} default) & \`vjs-lite\` (QuickJS: ${liteMods.length} declared, ${liteDefaultMods.length} default) | Per-module features; 3 messaging modules + \`vael:otel\` opt-in on V8, \`vael:otel\` & \`vael:db\`/\`vael:db/migrate\` opt-in on Lite |

Default counts: **${v8DefaultMods.length}** on V8 (${v8DefaultVael} \`vael:*\` + ${nodeMods.length} \`node:*\`), **${liteDefaultMods.length}** on native Lite (${liteDefaultVael} + ${nodeMods.length}; ${liteDefaultMods.length - 2} without \`timers\`), and **${WASM_PLAYGROUND_MODULES.size}** \`vael:*\` modules in the Wasm playground. \`vael:otel\` is opt-in on both runtimes; \`vael:db\`/\`vael:db/migrate\` are opt-in on Lite.

## Canonical \`vael:*\` Specifier Rules

Every VaelJS built-in module requires its exact \`vael:*\` specifier (for example \`"vael:fs"\` or \`"vael:uuid/v4"\`). Bare specifiers such as \`"fs"\`, \`"path"\`, or \`"crypto"\` are never silently aliased to \`vael:*\` modules.

\`\`\`ts
import { readTextFile } from "vael:fs";
import { v7 } from "vael:uuid/v7";

const id = v7();
const config = await readTextFile("./vael.jsonc");
console.log(id, config.length);
\`\`\`

## Ambient Globals (\`Vael\` & \`console\`)

Since \`v0.0.0-alpha.14\`, native runtimes enable Web/WinterCG globals by default; since \`v0.0.0-alpha.16\`, native \`TextEncoder\`, \`TextDecoder\`, and a WebCrypto subset remain available even under \`--no-node-compat\`; and since \`v0.0.0-alpha.18\`, native WHATWG \`URL\` and \`URLSearchParams\` also stay installed without Node compatibility (including on \`wasm32\`). Only \`global\`, \`process\`, \`Buffer\`, \`setImmediate\`, and \`clearImmediate\` require \`--node-globals\`. See the [Globals Reference](/modules/globals/) for the default Web surface and \`Vael.getBuiltInModule()\` mappings. The Wasm playground ships **36** \`vael:*\` modules including the async-first [virtual filesystem API](/modules/vael-fs/).

## Generating TypeScript Declarations (\`types\`)

Both \`vjs\` and \`vjs-lite\` embed profile-accurate \`.d.ts\` declarations (\`vaeljs-dts\`) for IDE support and type checking.

\`\`\`sh
# Emit a single self-contained .d.ts bundle to stdout
vjs types > vjs.d.ts
vjs-lite types > vjs-lite.d.ts

# Cross-generate the other profile's declarations
vjs types --profile lite > vjs-lite.d.ts
vjs-lite types --profile v8 > vjs.d.ts

# Materialize the full types/ directory (index.d.ts, globals.d.ts, vael/*, node/*)
vjs types --out-dir ./types
\`\`\`

## \`vael:*\` Standard Library (${vaelMods.length} Modules)

| Specifier | \`vjs\` (V8) | \`vjs-lite\` (QuickJS) | Summary | Since |
| --- | --- | --- | --- | --- |
${vaelRows}

## \`node:*\` Compatibility Modules (${nodeMods.length} Modules)

All \`node:*\` modules require the \`node-compat\` Cargo feature (enabled by default) and can be disabled at runtime with \`--no-node-compat\`.

| Specifier | \`vjs\` (V8) | \`vjs-lite\` (QuickJS) | Summary | Since |
| --- | --- | --- | --- | --- |
${nodeRows}
`;
}

// ---------------------------------------------------------------------------
// Playground Docs Index Generator (public/playground/docs-index.json)
// ---------------------------------------------------------------------------

interface DocsIndexParam {
  name: string;
  type: string;
  optional?: boolean;
  rest?: boolean;
  description?: string;
}

interface DocsIndexReturn {
  type: string;
  description?: string;
}

interface DocsIndexOverload {
  signatureLabel: string;
  summary?: string;
  params?: DocsIndexParam[];
  returns?: DocsIndexReturn[];
}

interface DocsIndexThrows {
  type: string;
  description?: string;
}

interface DocsIndexMember {
  name: string;
  kind: MemberDoc["kind"];
  isStatic?: boolean;
  isReadonly?: boolean;
  isOptional?: boolean;
  summary?: string;
  signatures: string[];
  params?: DocsIndexParam[];
  returns?: DocsIndexReturn[];
  overloads?: DocsIndexOverload[];
  throws?: DocsIndexThrows[];
  examples?: string[];
}

interface DocsIndexSymbol {
  name: string;
  kind: SymbolKind;
  summary?: string;
  signatures: string[];
  params?: DocsIndexParam[];
  returns?: DocsIndexReturn[];
  overloads?: DocsIndexOverload[];
  throws?: DocsIndexThrows[];
  examples?: string[];
  members?: DocsIndexMember[];
}

interface DocsIndexModule {
  specifier: string;
  slug: string;
  docUrl: string;
  summary: string;
  notes?: string;
  symbols: DocsIndexSymbol[];
}

interface DocsIndexGlobals {
  specifier: "globals";
  slug: "globals";
  title: string;
  docUrl: "/modules/globals/";
  summary: string;
  symbols: DocsIndexSymbol[];
}

interface DocsIndexPayload {
  version: 1;
  globals: DocsIndexGlobals;
  modules: DocsIndexModule[];
}

function toDocsIndexParams(params: ParamDoc[]): DocsIndexParam[] | undefined {
  if (params.length === 0) return undefined;
  return params.map((p) => {
    const item: DocsIndexParam = {
      name: p.name,
      type: stripHtmlTags(p.typeHtml).trim(),
    };
    if (p.optional) item.optional = true;
    if (p.rest) item.rest = true;
    const desc = p.description.trim();
    if (desc) item.description = desc;
    return item;
  });
}

function toDocsIndexReturns(returns: ReturnDoc[]): DocsIndexReturn[] | undefined {
  if (returns.length === 0) return undefined;
  return returns.map((r) => {
    const item: DocsIndexReturn = {
      type: stripHtmlTags(r.typeHtml).trim(),
    };
    const desc = r.description.trim();
    if (desc) item.description = desc;
    return item;
  });
}

function toDocsIndexOverloads(overloads?: OverloadDoc[]): DocsIndexOverload[] | undefined {
  if (!overloads || overloads.length === 0) return undefined;
  return overloads.map((ov) => {
    const item: DocsIndexOverload = {
      signatureLabel: ov.signatureLabel,
    };
    const summary = ov.summary.trim();
    if (summary) item.summary = summary;
    const params = toDocsIndexParams(ov.params);
    if (params) item.params = params;
    const returns = toDocsIndexReturns(ov.returns);
    if (returns) item.returns = returns;
    return item;
  });
}

function toDocsIndexThrows(throwsList: ThrowsDoc[]): DocsIndexThrows[] | undefined {
  if (throwsList.length === 0) return undefined;
  return throwsList.map((t) => {
    const item: DocsIndexThrows = {
      type: t.type.trim(),
    };
    const desc = t.description.trim();
    if (desc) item.description = desc;
    return item;
  });
}

function toDocsIndexMembers(members: MemberDoc[]): DocsIndexMember[] | undefined {
  if (members.length === 0) return undefined;
  return members.map((m) => {
    const item: DocsIndexMember = {
      name: m.name,
      kind: m.kind,
      signatures: m.signaturesHtml.map((s) => stripHtmlTags(s).trim()).filter(Boolean),
    };
    if (m.isStatic) item.isStatic = true;
    if (m.isReadonly) item.isReadonly = true;
    if (m.isOptional) item.isOptional = true;
    const summary = m.summary.trim();
    if (summary) item.summary = summary;
    const params = toDocsIndexParams(m.params);
    if (params) item.params = params;
    const returns = m.kind === "method" || m.kind === "call" ? toDocsIndexReturns(m.returns) : undefined;
    if (returns) item.returns = returns;
    const overloads = toDocsIndexOverloads(m.overloads);
    if (overloads) item.overloads = overloads;
    const throws = toDocsIndexThrows(m.throws);
    if (throws) item.throws = throws;
    if (m.examples.length > 0) item.examples = m.examples;
    return item;
  });
}

function toDocsIndexSymbol(sym: ExportedSymbol): DocsIndexSymbol {
  const item: DocsIndexSymbol = {
    name: sym.name,
    kind: sym.kind,
    signatures: sym.signaturesHtml.map((s) => stripHtmlTags(s).trim()).filter(Boolean),
  };
  const summary = sym.summary.trim();
  if (summary) item.summary = summary;
  const params = toDocsIndexParams(sym.params);
  if (params) item.params = params;
  const returns = sym.kind === "function" ? toDocsIndexReturns(sym.returns) : undefined;
  if (returns) item.returns = returns;
  const overloads = toDocsIndexOverloads(sym.overloads);
  if (overloads) item.overloads = overloads;
  const throws = toDocsIndexThrows(sym.throws);
  if (throws) item.throws = throws;
  if (sym.examples.length > 0) item.examples = sym.examples;
  const members = toDocsIndexMembers(sym.members);
  if (members) item.members = members;
  return item;
}

function toDocsIndexModule(mod: ParsedModule): DocsIndexModule {
  const meta = MODULE_META[mod.spec.specifier];
  const out: DocsIndexModule = {
    specifier: mod.spec.specifier,
    slug: mod.spec.slug,
    docUrl: `/modules/${mod.spec.slug}/`,
    summary: mod.summary.trim(),
    symbols: mod.symbols.filter((s) => s.engines !== "v8-only").map(toDocsIndexSymbol),
  };
  if (meta?.notes) {
    out.notes = meta.notes;
  }
  return out;
}

function buildGlobalsIndexEntry(liteGlobalsPath: string): DocsIndexGlobals {
  const src = fs.readFileSync(liteGlobalsPath, "utf8");
  const sf = ts.createSourceFile(liteGlobalsPath, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const ctx: LinkContext = { currentSpec: "globals", localSymbols: new Map() };

  const ambientSymbols: DocsIndexSymbol[] = [];
  const interfaceSymbols: DocsIndexSymbol[] = [];
  let isFirstIface = true;

  for (const stmt of sf.statements) {
    if (ts.isVariableStatement(stmt) && stmt.declarationList.declarations[0]) {
      const decl = stmt.declarationList.declarations[0];
      const name = decl.name.getText(sf);
      const doc = extractJSDoc(stmt);
      const sig = stripHtmlTags(
        renderAstRangeWithLinks(sf, stmt.getStart(sf), stmt.getEnd(), stmt, ctx),
      ).trim();
      const sym: DocsIndexSymbol = {
        name,
        kind: "const",
        signatures: [sig],
      };
      if (doc.summary) sym.summary = doc.summary;
      if (doc.examples.length > 0) sym.examples = doc.examples;
      ambientSymbols.push(sym);
    } else if (ts.isInterfaceDeclaration(stmt)) {
      const name = stmt.name.text;
      const doc = extractJSDoc(stmt, "0.0.0-alpha.0", isFirstIface);
      isFirstIface = false;
      if (name === "VaelBuiltInModuleMap") continue;

      const sig = stripHtmlTags(renderClassOrInterfaceSummarySig(sf, stmt, ctx)).trim();
      const members = toDocsIndexMembers(parseClassOrInterfaceMembers(sf, stmt, ctx, doc.since));
      const sym: DocsIndexSymbol = {
        name,
        kind: "interface",
        signatures: [sig],
      };
      if (doc.summary) sym.summary = doc.summary;
      if (doc.examples.length > 0) sym.examples = doc.examples;
      if (members) sym.members = members;
      interfaceSymbols.push(sym);
    }
  }

  return {
    specifier: "globals",
    slug: "globals",
    title: "Globals (Vael & console)",
    docUrl: "/modules/globals/",
    summary:
      "Both vjs (V8) and vjs-lite (QuickJS / wasm32) install only two ambient globals — Vael and console — with no browser or legacy host globals.",
    symbols: [...ambientSymbols, ...interfaceSymbols],
  };
}

function buildPlaygroundDocsIndex(parsedModules: ParsedModule[], liteGlobalsPath: string): DocsIndexPayload {
  const wasmModules = parsedModules
    .filter((m) => WASM_PLAYGROUND_MODULES.has(m.spec.specifier))
    .sort((a, b) => (a.spec.specifier < b.spec.specifier ? -1 : a.spec.specifier > b.spec.specifier ? 1 : 0))
    .map(toDocsIndexModule);

  if (wasmModules.length !== WASM_PLAYGROUND_MODULES.size) {
    const found = new Set(wasmModules.map((m) => m.specifier));
    const missing = Array.from(WASM_PLAYGROUND_MODULES).filter((s) => !found.has(s));
    throw new Error(
      `Expected ${WASM_PLAYGROUND_MODULES.size} Wasm playground modules, found ${wasmModules.length}. Missing: ${missing.join(", ")}`,
    );
  }

  return {
    version: 1,
    globals: buildGlobalsIndexEntry(liteGlobalsPath),
    modules: wasmModules,
  };
}

// ---------------------------------------------------------------------------
// Main Driver
// ---------------------------------------------------------------------------

function resolveDtsDir(): string {
  const flagIdx = process.argv.indexOf("--dts-dir");
  if (flagIdx !== -1 && process.argv[flagIdx + 1]) {
    return path.resolve(process.argv[flagIdx + 1]);
  }
  if (process.env.VAELJS_DTS_DIR) {
    return path.resolve(process.env.VAELJS_DTS_DIR);
  }
  return path.resolve(process.cwd(), "../vaeljs/vaeljs-dts/types");
}

function parseIndexRefs(indexPath: string): Set<string> {
  const src = fs.readFileSync(indexPath, "utf8");
  const refs = new Set<string>();
  for (const match of src.matchAll(/\/\/\/\s*<reference\s+path="\.\/([^"]+)"\s*\/>/g)) {
    const rel = match[1];
    if (rel !== "globals.d.ts") refs.add(rel);
  }
  return refs;
}

function extractSpecifierFromFile(filePath: string): string {
  const src = fs.readFileSync(filePath, "utf8");
  const sf = ts.createSourceFile(filePath, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  for (const stmt of sf.statements) {
    if (ts.isModuleDeclaration(stmt) && ts.isStringLiteral(stmt.name)) {
      return stmt.name.text;
    }
  }
  throw new Error(`No declare module "..." found in ${filePath}`);
}

function main() {
  const dtsDir = resolveDtsDir();
  const outDir = path.resolve(process.cwd(), "src/content/docs/modules");
  if (!fs.existsSync(dtsDir)) {
    throw new Error(`DTS directory not found: ${dtsDir}`);
  }
  fs.mkdirSync(outDir, { recursive: true });

  // Clean up old grouped pages
  for (const stale of STALE_GROUPED_FILES) {
    const stalePath = path.join(outDir, stale);
    if (fs.existsSync(stalePath)) {
      fs.unlinkSync(stalePath);
      console.log(`Removed stale grouped page: ${stale}`);
    }
  }

  const v8Refs = parseIndexRefs(path.join(dtsDir, "v8/index.d.ts"));
  const liteRefs = parseIndexRefs(path.join(dtsDir, "lite/index.d.ts"));
  const allRefs = Array.from(new Set([...v8Refs, ...liteRefs]));

  const parsedModules: ParsedModule[] = [];
  for (const relPath of allRefs) {
    const primaryPath = path.join(dtsDir, relPath);
    const liteCandidates = [
      relPath.replace(/\.d\.ts$/, "-lite.d.ts"),
      relPath.replace(/\.d\.ts$/, ".lite.d.ts"),
    ];
    const liteVariantRel = liteCandidates.find((cand) => fs.existsSync(path.join(dtsDir, cand)));
    const liteVariantPath = liteVariantRel ? path.join(dtsDir, liteVariantRel) : undefined;
    const specifier = extractSpecifierFromFile(primaryPath);
    const slug = specifier.replace(/[:/_]/g, "-");
    const spec: ModuleSpec = {
      specifier,
      slug,
      relPath,
      liteRelPath: liteVariantRel,
      hasV8: v8Refs.has(relPath),
      hasLite: liteRefs.has(relPath),
      isNode: specifier.startsWith("node:"),
    };
    const parsed = parseModuleFile(spec, primaryPath, liteVariantPath);
    parsedModules.push(parsed);

    const outFile = path.join(outDir, `${slug}.md`);
    fs.writeFileSync(outFile, renderModulePage(parsed), "utf8");
  }

  // Generate globals.md
  const v8GlobalsPath = path.join(dtsDir, "v8/globals.d.ts");
  const liteGlobalsPath = path.join(dtsDir, "lite/globals.d.ts");
  const globalsOut = path.join(outDir, "globals.md");
  fs.writeFileSync(
    globalsOut,
    renderGlobalsPage(v8GlobalsPath, liteGlobalsPath),
    "utf8",
  );

  // Generate overview.md
  const overviewOut = path.join(outDir, "overview.md");
  fs.writeFileSync(overviewOut, renderOverviewPage(parsedModules), "utf8");

  // Generate public/playground/docs-index.json
  const docsIndexOut = path.resolve(process.cwd(), "public/playground/docs-index.json");
  fs.mkdirSync(path.dirname(docsIndexOut), { recursive: true });
  const docsIndexPayload = buildPlaygroundDocsIndex(parsedModules, liteGlobalsPath);
  const docsIndexJson = JSON.stringify(docsIndexPayload);
  fs.writeFileSync(docsIndexOut, docsIndexJson, "utf8");

  console.log(
    `Generated ${parsedModules.length} module pages + globals.md + overview.md (${parsedModules.length + 2} total) + docs-index.json (${docsIndexPayload.modules.length} Wasm modules + globals, ${(Buffer.byteLength(docsIndexJson, "utf8") / 1024).toFixed(1)} KiB) from ${dtsDir}`,
  );
}

main();
