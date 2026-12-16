---
title: VaelJS v0.0.0-alpha.13 — opt-in Node globals, import attributes, and a 91/100 npm scorecard
date: 2026-12-10
authors:
  - neotales
tags:
  - release
  - node-compat
  - npm
  - cli
excerpt: "VaelJS v0.0.0-alpha.13 adds opt-in --node-globals (39 globals incl. structuredClone), ES2025 import ... with { type: \"json\" | \"text\" | \"bytes\" }, confined synchronous require(esm), node:constants / node:v8 / Zstd / KeyObject, and npm resolution that is about 5x faster with zero timeouts. The curated Top-100 scorecard reaches 91/100 on vjs and 83/100 on vjs-lite with --node-globals."
---

Today we are releasing **VaelJS `v0.0.0-alpha.13`**. `vjs` grows to **113 built-in modules** (72 `vael:*` — 69 default + 3 opt-in messaging — and **41 `node:*`**, **110 default**). `vjs-lite` grows to **95 default modules** (`63 vael:*` + **32 `node:*`**). The browser Wasm playground stays at **32 `vael:*` modules**. The new `node:*` modules are [`node:constants`](/modules/node-constants/) and [`node:v8`](/modules/node-v8/).

The [GitHub Release](https://github.com/vaelworks/vaeljs/releases/tag/v0.0.0-alpha.13) is live: 24 assets, SLSA build provenance, SPDX / CycloneDX attestations, and all 15 crates at `0.0.0-alpha.13` on [crates.io](https://crates.io/crates/vaeljs-lite-core). Hosted [`latest.txt`](https://vaeljs.com/latest.txt) names **`v0.0.0-alpha.13`**. An omitted `install.sh` / `install.ps1` version installs that tag.

## `--node-globals` (opt-in, 39 globals)

Node packages assume `globalThis.process`, `Buffer`, `URL`, `crypto`, and the WHATWG stream classes exist. Until now, VaelJS installed only `Vael` and `console`, so those packages failed with `x is not defined` even when every API they called was shipped. `--node-globals` closes that gap without making the default surface larger.

```sh
vjs --node-globals app.vts
vjs-lite --node-globals app.vts
VAELJS_NODE_GLOBALS=1 vjs app.vts
```

The flag is **off by default**. `--no-node-globals` forces it off and overrides `VAELJS_NODE_GLOBALS`. `--no-node-compat` suppresses it (and combining the two is a startup error), because the globals are backed by the same `node:*` modules it disables. Embedders use `RuntimeOptions::with_node_globals(true)`.

The installed set is 39 names:

- `global` (identical to `globalThis`), `process`, `Buffer`, `Blob`, `atob`, `btoa`.
- `setTimeout`, `clearTimeout`, `setInterval`, `clearInterval`, `setImmediate`, `clearImmediate` (absent on a Lite build without the `timers` feature).
- `URL`, `URLSearchParams`, `TextEncoder`, `TextDecoder`.
- `crypto` (getter-only; its value is `node:crypto`'s `webcrypto`).
- `performance`, `PerformanceEntry`, `PerformanceMark`, `PerformanceMeasure`, `PerformanceObserver`.
- The ten `node:stream/web` classes: `ReadableStream`, `ReadableStreamDefaultController`, `ReadableStreamDefaultReader`, `WritableStream`, `WritableStreamDefaultController`, `WritableStreamDefaultWriter`, `TransformStream`, `TransformStreamDefaultController`, `ByteLengthQueuingStrategy`, `CountQueuingStrategy`.
- `DOMException`, `Event`, `CustomEvent`, `EventTarget`, `AbortSignal`, `AbortController`, `structuredClone`.

Each global is the **same object** as the corresponding module export, so `Buffer` passed across an API boundary and `(await import("node:buffer")).Buffer` are `===`. Node's descriptor shapes are matched: `process`, `Buffer`, and `performance` are replaceable accessors, `crypto` is a getter with no setter, and the rest are writable, configurable data properties. The enumerable set is exactly `global`, `atob`, `btoa`, the six timer functions, `crypto`, `performance`, and `structuredClone`.

`structuredClone` is implemented in pure JavaScript rather than delegated to an engine built-in, so it behaves identically on V8 and QuickJS and cannot be used to escape into engine internals. It carries explicit bounds:

- maximum depth **100**, maximum node count **65,536**, maximum cloned bytes **64 MiB**;
- `transfer` detaches the source `ArrayBuffer` only after a successful clone, and a failed clone leaves the source intact;
- typed-array views over a transferred buffer are rebound onto the clone;
- functions, symbols, `WeakMap`, `WeakSet`, and `SharedArrayBuffer` throw `DataCloneError`;
- an own enumerable `"__proto__"` key stays a data property, so cloning cannot mutate a prototype.

Hidden engine internals stay hidden. `globalThis.Deno` and `globalThis.__bootstrap` are now deleted in every V8 runtime mode, and the internal `op_import_sync`, `op_import_sync_with_source`, `op_eval_context`, and `op_compile_function` ops are scrubbed before user code runs. `chalk`, `supports-color`, `boxen`, and `ora` were reading `Deno.args` and `Deno.env`; they no longer find them.

## ES2025 `import ... with { type }`

Both engines now support the TC39 import-attribute syntax for local files, `npm:` packages, remote and locked `https:` / `jsr:` / `github:` modules, and `virtual-fs` modules:

```ts
import config from "./app.json" with { type: "json" };
import page from "./page.html" with { type: "text" };
import icon from "./icon.bin" with { type: "bytes" };
import data from "./data.json" with { type: "json" };
```

- `type: "json"` parses the body and exposes it as the **default export**. JSON is never executed as script, and a `.json` file imported without the attribute fails closed with `ERR_IMPORT_ATTRIBUTE_MISSING`.
- `type: "text"` exposes a UTF-8 string default export. The file is not executed and invalid UTF-8 is rejected.
- `type: "bytes"` exposes a raw `Uint8Array` default export; UTF-8 is not required.

The only accepted key is `type`, the only accepted values are `json`, `text`, and `bytes` (case-sensitive), duplicate keys are rejected, and every other key fails closed with `ERR_IMPORT_ATTRIBUTE_UNSUPPORTED`. A type that contradicts the file's content is `ERR_IMPORT_ATTRIBUTE_TYPE_INCOMPATIBLE`. The same 16 MiB cap applies to all three kinds. Static imports, re-exports, and dynamic `import(..., { with: ... })` all take the same path, and V8 uses `deno_core`'s native `ModuleType` rather than a rewrite.

## CJS / ESM interop and confined `require(esm)`

Confined `npm:` CommonJS shipped in `v0.0.0-alpha.12`. This release makes the wrapper match what real packages expect:

- CJS modules are compiled inside an outer closure, so a UMD bundle's `factory(exports)` sees callable `require("events" | "stream" | "assert")` shapes.
- `Buffer` statics are enumerable and own properties, and `Buffer.MAX_LENGTH` is enforced.
- Static named-export synthesis understands `__export`, `__exportStar`, `Object.assign`, and `Object.defineProperties`, with bounded recursion (depth 16, 64 files, cycle-safe).
- Resolution now uses Node's `NODE_IMPORT_CONDITIONS` (`["node", "import", "default"]`), and `"main"` beats `"module"` when the package is CJS.

Inside that confined graph, `require()` of an ES module now works synchronously. On V8 it reuses the shared module map, so a module loaded with `import` and then `require`d is one instance. On QuickJS the loader pre-walks the AST for top-level `await` and refuses the synchronous load when it finds one, instead of deadlocking. Confinement is per-load: one `active_root`, no `eval`, no `new Function`, no `JsrModuleLoader`, and no custom `HostModule` override crosses the boundary. Outside an `npm:` package, user scripts are still strict ESM and `createRequire()` still throws `ERR_UNSUPPORTED`.

Two interoperability bugs that broke real packages are fixed:

- [`fileURLToPath`](/modules/node-url/) accepts a canonical `npm://registry/name/version/hash/path` URL and maps it to the confined virtual path, instead of throwing `ERR_INVALID_URL_SCHEME`.
- `createRequire("npm://...")` (or its virtual path) returns a require bound to that package. `yargs` and `open` use this pattern; they now load.

`vjs-lite` also gains a real `Error.prepareStackTrace` / `CallSite` shim. QuickJS ignores `Error.prepareStackTrace`, so `depd` and everything built on `http-errors` read a raw string stack, failed on `stack[1].isEval()`, and took `express`, `send`, `serve-static`, and `body-parser` with them. The shim is installed unconditionally, works under `--no-default-features`, and honours `constructorOpt` frame trimming.

## `node:*` growth (41 on `vjs`, 32 on `vjs-lite`)

All new APIs are tagged `@since 0.0.0-alpha.13` in [`vaeljs-dts`](/modules/overview/) and are available on both engines unless noted. None are available on `wasm32`.

- [`node:constants`](/modules/node-constants/) — the merged `os.constants` + `fs.constants` + `crypto.constants` object Node still ships as a deprecated module.
- [`node:v8`](/modules/node-v8/) — `getHeapStatistics`, `getHeapSpaceStatistics`, `getHeapCodeStatistics`, `getHeapSnapshot`, `cachedDataVersionTag`, `Serializer` / `Deserializer`, and `startupSnapshot`. `writeValue` / `readValue` throw `ERR_NOT_IMPLEMENTED`, `setFlagsFromString` is a no-op, and `startupSnapshot.isBuildingSnapshot()` is always `false`. Heap numbers are this runtime's, not V8's.
- [`node:zlib`](/modules/node-zlib/) — real Zstd through `zstdCompress*` / `zstdDecompress*` and `createZstdCompress` / `createZstdDecompress`, plus the `ZSTD_*` constants. `windowLogMax` is clamped so a crafted option cannot force an unbounded window.
- [`node:crypto`](/modules/node-crypto/) — `KeyObject`, `createSecretKey`, `createPrivateKey`, and `createPublicKey`, wired into `createHmac`, `createSign`, and `createVerify`. Deriving a public key from private material throws `ERR_NOT_IMPLEMENTED` and never relabels private bytes as public.
- [`node:fs`](/modules/node-fs/) — the `Dirent` class is a real export (so `instanceof` works), and `rmdir` / `rmdirSync` / `promises.rmdir` exist for packages that still call them.
- [`node:async_hooks`](/modules/node-async-hooks/) — `createHook` on V8. Callbacks are validated, then no-ops; `AsyncLocalStorage` remains the supported propagation mechanism.

## npm resolution: about 5x faster, zero timeouts

The resolver and cache work in this release is mostly invisible until you measure it.

- **Abbreviated packuments:** registry metadata is requested with `Accept: application/vnd.npm.install-v1+json`, with a `406` fallback to the full document. The cache key includes the `Accept` value, and a `Content-Type` mismatch is rejected rather than parsed.
- **Pre-download platform filtering:** `optionalDependencies` whose `os` / `cpu` / `libc` constraints cannot match the host are dropped before download, with npm's dual-listing override respected across resolver, install, and frozen-lockfile reload. `esbuild` and `typescript` stop pulling every platform binary.
- **Path normalization:** trailing-slash package roots, directory-index probing, and tar `package/./path` normalization are handled; native binaries and nested `node_modules/` fixtures are skipped before the 16 MiB cap.
- **`npm:` aliases:** `"pkg": "npm:other@^1"` dependencies resolve.
- **Batched CAS durability:** verified blobs are written once and flushed in a batch (`write_verified_deferred`) instead of `sync_data` per file, with a Windows-safe best-effort parent-directory sync and self-healing overwrite of a torn blob.

The effect on the objective Top-500 suite, measured on `--release` binaries:

| Run | Wall clock | Cumulative per-package time | p95 | Worst package | Timeouts |
| --- | ---: | ---: | ---: | ---: | ---: |
| Before (Wave 0) | 9m44s | 27m04s | 5.88s | 104.0s | 0 |
| `v0.0.0-alpha.13` | **1m58s** | **5m39s** | **1.26s** | **7.19s** | **0** |

That is roughly **5x** wall-clock and **4.8x** cumulative, with the slowest single package **14.7x** faster. Across 2,400 scored runs there were **zero timeouts**, down from nine.

## CLI: `vael.json`, `package.json` scripts, bare `vjs add`

Three pieces of friction from Windows field testing are gone.

- **`vael.json` discovery:** a plain-JSON manifest is now accepted beside `vael.jsonc`. In each directory `vael.jsonc` wins, then `vael.json`; a nearer `vael.json` still beats a parent `vael.jsonc`. A present but unreadable candidate fails closed instead of silently falling back. `--config` accepts `vael.jsonc`, `vael.json`, or `package.json` and rejects anything else; `vjs add` creates `vael.jsonc` when neither file exists and edits an existing `vael.json` in place.
- **`package.json` scripts as tasks:** `vjs tasks` and the top-level shorthand now fall back to the nearest `package.json` `"scripts"` map. `vael.jsonc` tasks win on a name collision, and a script can never shadow a built-in subcommand or a real file. Scripts are read as strict JSON (comments and trailing commas are not scripts), and nothing triggers lifecycle hooks.
- **Bare names in `vjs add`:** `vjs add zod`, `vjs add zod@^3`, and `vjs add @scope/pkg@2` now mean `npm:`. Previously they were a usage error, which made the common case the noisy one.

```sh
vjs add zod@^3.24.0
vjs add jsr:@std/assert@^1
vjs add github:owner/repo@v1.2.3
vjs install --frozen-lockfile
```

## Verified scorecards

Two npm suites are run manually (`workflow_dispatch` only; neither gates push or release CI) against `--release` binaries. All figures below are for `v0.0.0-alpha.13` on Linux, with a 90-second per-package timeout.

| Suite | `vjs` | `vjs-lite` | Notes |
| --- | ---: | ---: | --- |
| Top-100, default | 73/100 | 69/100 | 0 timeouts |
| Top-100, `--node-globals` | **91/100** | **83/100** | 174/200 combined |
| Top-500, default | 382/500 | 363/500 | 0 timeouts |
| Top-500, `--node-globals` | **425/500** | **403/500** | 425/449 strict-applicable = **94.7%**; 403/449 = **89.8%** |

The curated Top-100 number is the headline: **91/100 on `vjs`** and **83/100 on `vjs-lite`**, up from **64/100** and **63/100** in `v0.0.0-alpha.12`, with **zero regressions** across all 2,400 scored runs. The Top-500 suite measures import-and-use rather than behavioural smokes, and 51 of its 500 packages are not applicable to any JS runtime that is not Node: undeclared peer dependencies, subpath-only or types-only packages, CLI- or data-only packages, empty namespaces, OS-specific native binaries, and `.node` addon wrappers. Excluding those leaves 449 strict-applicable packages, which is where the 94.7% / 89.8% figures come from. Only 24 actionable `vjs` failures remain across the whole Top-500.

`vjs` now strictly dominates `vjs-lite`: no package passes on `vjs-lite` and fails on `vjs`. The remaining `vjs-lite` gaps are `node:net` / `node:http` / `node:https` / `node:async_hooks` (not shipped on QuickJS), `Intl`, `WebAssembly`, and one `/iv` regular-expression parse.

## Installers and dependency pins

`install.sh` runs on Linux, macOS bash 3.2+, and Windows Git Bash / MSYS2 / Cygwin. `install.ps1` runs on Windows PowerShell 5.1 and 7+, and on Linux and macOS `pwsh` 7+. On Windows, `Unblock-File` runs only after the SHA-256 check matches. See [Installation](/getting-started/installation/).

Install or update via [Installation](/getting-started/installation/), read the new flags in [Commands & Flags](/cli/commands/), or compare engines in [vjs vs vjs-lite](/getting-started/vjs-vs-vjs-lite/).
