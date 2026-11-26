---
title: "Node.js Compatibility Matrix"
description: Transparent audit of all 72 Node.js 22/24 LTS built-in modules in VaelJS (vjs and vjs-lite), shipped scope, known gaps, tiered roadmap, and CI conformance plan.
---

VaelJS treats `node:*` compatibility as an **opt-outable automation and npm-ESM interoperability layer** rather than a drop-in Node.js clone. This reference audits every built-in specifier in **Node.js 22 LTS (*Jod*)** and **Node.js 24 LTS (*Krypton*)** against **`vjs`** (V8) and **`vjs-lite`** (QuickJS).

## Summary Across 72 Node.js 22/24 Built-in Modules

| Classification | Count | `vjs` (V8) | `vjs-lite` (QuickJS) | Scope |
| --- | --- | --- | --- | --- |
| **Shipped Today (Partial)** | **11** | 11 | 10 (sync) | Core automation & npm ESM primitives (`node:fs/promises` is V8-only) |
| **Planned — Tier 1** | **14** | 14 | 11 (sync / pure JS) | CLI & npm ESM core (`events`, `util`, `assert`, `stream`, `timers`, `zlib`, etc.) |
| **Planned — Tier 2** | **14** | 14 | 4 (partial/meta) | Networking & diagnostics (`net`, `tls`, `http`, `https`, `dns`, `tty`, `module`, etc.) |
| **Not Planned (Public)** | **19** | 0 | 0 | Out of scope or replaced by `vael:*` / Rust embedding |
| **Not Planned (Internal `node:_*`)** | **14** | 0 | 0 | Private Node internals coupled to `libuv` / OpenSSL / `http_parser` |
| **Total (`module.builtinModules`)** | **72** | **39 target** | **25 target** | Plus 2 post-Node-24 experimental modules (`node:quic`, `node:ffi`) out of scope |

## Architectural Invariants

1. **Canonical `node:` specifiers only:** Bare specifiers like `"fs"` or `"path"` never alias `node:*` unless explicitly mapped in `vael.jsonc`. `node:*` modules are omitted from `Vael.getBuiltInModulesList()` and `Vael.getBuiltInModule("node:*")` returns `undefined`.
2. **Zero ambient Node or Web globals:** `globalThis` exposes only `Vael` and `console`. `globalThis.process`, `globalThis.Buffer`, `globalThis.URL`, and `require` remain `undefined`.
3. **Strict ESM-only, zero CJS, zero N-API:** `.cjs`, `.cts`, `.node` native addons, and `.js` inside packages without `"type": "module"` fail closed.
4. **Engine isolation & zero-`unsafe` core:** `vaeljs-node-core` carries `#![forbid(unsafe_code)]` with zero JS-engine or Tokio dependencies; `vjs-lite` keeps a pure microtask queue with no host timers or TCP listeners.
5. **Opt-outable at build and runtime:** Enabled by default via the `node-compat` Cargo feature; disable at build time with `--no-default-features` or per invocation with `--no-node-compat`. Live exports are verified 1:1 against `vaeljs-dts` by `dts_drift`.

## Shipped Today (11 `vjs` / 10 `vjs-lite`)

| Module | `vjs` (V8) | `vjs-lite` (QuickJS) | Shipped Scope | Key Known Gaps & Intentional Divergences |
| --- | --- | --- | --- | --- |
| [`node:buffer`](/modules/node-buffer/) | Partial | Partial (parity) | `Buffer` (`extends Uint8Array`), `from`, `alloc`, `allocUnsafe` (zero-filled), `concat`, `isBuffer`, `byteLength`, `toString`, `toJSON`, `equals` (`utf8`, `hex`, `base64`, `base64url`, `latin1`, `ascii`; 16 MiB cap) | Missing `utf16le`, `compare`, `copy`, `indexOf`, `read*`/`write*` binary helpers, `Blob`/`File`; fails closed on invalid hex/base64 instead of truncating; `isEncoding` exists at runtime (needs `.d.ts` entry). |
| [`node:child_process`](/modules/node-child-process/) | `spawnSync`, `execFileSync`, `execFile` | `spawnSync`, `execFileSync` | Direct shell-free execution (`shell: true` throws `ERR_UNSUPPORTED`), 4,096 args/env cap, 10 MiB default `maxBuffer`; `execFile` returns Promise or uses callback in `vjs` | Missing streaming `spawn()` (`ChildProcess`), `stdio` inheritance, and `killSignal`; `execFile` returns Promise directly rather than `ChildProcess`; truncated `maxBuffer` sets `truncated: true` rather than `ENOBUFS`. |
| [`node:crypto`](/modules/node-crypto/) | Partial | Partial (parity) | `randomBytes` (`<= 8 MiB`), `randomUUID`, `createHash`, `createHmac`, `pbkdf2Sync`, `timingSafeEqual` (SHA-2: `sha256`, `sha384`, `sha512`) | Missing `webcrypto`, `createCipheriv`/`createDecipheriv`, `scrypt*`, `hkdf*`, `randomInt`, `createSign`/`createVerify`. **Intentional policy:** MD5, SHA-1, and weak digests are rejected. |
| [`node:fs`](/modules/node-fs/) | Sync + `.promises` | Sync only | 15 sync exports (`readFileSync`, `writeFileSync`, `appendFileSync`, `existsSync`, `statSync`, `lstatSync`, `readdirSync`, `mkdirSync`, `rmSync`, `unlinkSync`, `renameSync`, `copyFileSync`, `realpathSync`, `mkdtempSync`, `constants`) | Missing streams (`createReadStream`/`WriteStream`), `watch`, FDs/`openSync`, `accessSync`, `chmodSync`, `symlinkSync`/`readlinkSync`, `cpSync`, callback async `fs.*`; `toFsPath` rejects `Buffer` paths; `Stats`/`Dirent` expose core fields only. |
| [`node:fs/promises`](/modules/node-fs-promises/) | Partial | — | 14 async exports (`readFile`, `writeFile`, `appendFile`, `stat`, `lstat`, `readdir`, `mkdir`, `rm`, `unlink`, `rename`, `copyFile`, `realpath`, `mkdtemp`, `constants`) via Tokio `spawn_blocking` | Absent in `vjs-lite` (no Tokio/async FS); missing `open` (`FileHandle`), `watch`, `access`, `chmod`, `symlink`, `cp`, `glob`. |
| [`node:os`](/modules/node-os/) | Partial | Partial (parity) | 10 exports: `platform`, `arch`, `EOL`, `homedir`, `tmpdir`, `hostname`, `cpus`, `endianness`, `type`, `machine` | Missing `availableParallelism`, `release`, `uptime`, `totalmem`, `freemem`, `userInfo`, `networkInterfaces`, `devNull`, `constants`; `cpus()` returns logical core count with placeholder model/speed/times (`#![forbid(unsafe_code)]`). |
| [`node:path`](/modules/node-path/) | Partial | Partial (parity) | Host dialect (`win32` or `posix`), 14 exports: `sep`, `delimiter`, `join`, `resolve`, `normalize`, `relative`, `dirname`, `basename`, `extname`, `parse`, `format`, `isAbsolute`, `posix`, `win32` | Missing `toNamespacedPath` and `matchesGlob`; 64 KiB single-path / 256 KiB aggregate bounds; NUL rejected; non-native `relative()` rejects mixed absolute/relative inputs. |
| [`node:path/posix`](/modules/node-path-posix/) | Partial | Partial (parity) | Forced POSIX dialect (`sep = "/"`, `delimiter = ":"`); same 14 exports | Same as `node:path`. |
| [`node:path/win32`](/modules/node-path-win32/) | Partial | Partial (parity) | Forced Win32 dialect (`sep = "\\"`, `delimiter = ";"`), drive/UNC/device-namespace aware; same 14 exports | Same as `node:path`. |
| [`node:process`](/modules/node-process/) | Partial | Partial (engine key diff) | 12 exports: `argv`, `cwd`, `chdir`, `env` (Proxy), `exit`, `exitCode`, `platform`, `arch`, `pid`, `version` (`"v22.0.0"`), `versions`, `hrtime` (+ `.bigint()`) | Missing `stdin`/`stdout`/`stderr`, `nextTick`, `execPath`, `uptime`, `memoryUsage`, `EventEmitter` signal/exit hooks; `process.env` writes stay JS-local (pass `options.env` to `child_process`); `versions` keys differ (`vjs`/`v8` vs `vaeljs`/`quickjs`). |
| [`node:url`](/modules/node-url/) | Partial | Partial (parity) | `URL` (`canParse`, `parse`), `URLSearchParams` (`.size`, `.sort()`, `.forEach()`, iterators), `fileURLToPath`, `pathToFileURL` (64 KiB cap) | Missing `domainToASCII`, `domainToUnicode`, `urlToHttpOptions`, and legacy `url.parse`/`format`/`resolve`; `fileURLToPath` strictly rejects embedded NUL, userinfo, `%2f`/`%5c`, bare drives, and non-local POSIX hosts. |

## Planned — Tier 1 (CLI & npm ESM Core, 14 Modules)

Tier 1 unblocks the vast majority of pure-ESM npm packages, CLI utilities, and upstream Node.js tests:

| Specifier | `vjs` Target | `vjs-lite` Target | Planned Scope & Rationale |
| --- | --- | --- | --- |
| `node:events` | Yes | Yes (pure JS) | Prerequisite for streams, `process` hooks, HTTP, and `child_process.spawn` (`EventEmitter`, `once`, `on`, `getEventListeners`). |
| `node:util` | Yes | Yes (subset) | `format`, `inspect`, `promisify`, `callbackify`, `deprecate`, `inherits`, `parseArgs`, `styleText`, streaming UTF-8 encoding utilities, `types`. |
| `node:util/types` | Yes | Yes | Engine tag checks (`isUint8Array`, `isDate`, `isRegExp`, `isPromise`, `isNativeError`, `isProxy`). |
| `node:assert` | Yes | Yes | Adapter over `vael:assert` (`strictEqual`, `deepStrictEqual`, `deepEqual`, `match`, `ifError`, `AssertionError`). |
| `node:assert/strict` | Yes | Yes | Strict-mode alias of `node:assert`. |
| `node:timers` | Yes (Tokio) | **No** | `setTimeout`, `setInterval`, `setImmediate`, `clear*` (`vjs-lite` deliberately omits host timers). |
| `node:timers/promises` | Yes (Tokio) | **No** | Promise-based `setTimeout`, `setInterval`, `setImmediate`, `scheduler.wait` with `AbortSignal`. |
| `node:stream` | Yes | Partial / Optional | `Readable`, `Writable`, `Duplex`, `Transform`, `PassThrough`, `pipeline`, `finished`, `compose`, `addAbortSignal`. |
| `node:stream/promises` | Yes | Partial | Promise-returning `pipeline` and `finished`. |
| `node:stream/web` | Yes | Deferred | WHATWG `ReadableStream`, `WritableStream`, `TransformStream`, queuing strategies. |
| `node:stream/consumers` | Yes | Deferred | `text`, `json`, `buffer`, `arrayBuffer`, `bytes`, `blob`. |
| `node:string_decoder` | Yes | Yes | Pure-JS `StringDecoder` for multi-byte UTF-8/UTF-16LE sequences split across chunks. |
| `node:querystring` | Yes | Yes | Pure-JS `parse`, `stringify`, `escape`, `unescape` used by legacy npm ESM dependencies. |
| `node:zlib` | Yes (sync + stream) | Yes (sync only) | Sync `gzipSync`/`gunzipSync`/`deflateSync`/`inflateSync` backed by workspace `flate2`; streaming + Brotli/Zstd on `vjs`. |

## Planned — Tier 2 (Networking & Diagnostics, 14 Modules)

Tier 2 targets networking, server observability, and interactive CLI tooling (primarily `vjs` with Tokio/`rustls`/`hyper`):

| Specifier | `vjs` Target | `vjs-lite` Target | Planned Scope & Rationale |
| --- | --- | --- | --- |
| `node:net` | Yes (Tokio TCP/Unix) | **No** | `Socket`, `Server`, `createServer`, `connect`, `createConnection`, `isIP*`, `BlockList`, `SocketAddress`. |
| `node:tls` | Yes (`rustls`) | **No** | `TLSSocket`, `connect`, `createServer`, `rootCertificates` over workspace `rustls` + `webpki-roots`. |
| `node:http` | Yes (`hyper` / Tokio) | **No** | HTTP/1.1 `request`, `get`, `createServer`, `Agent`, `Server`, `IncomingMessage`, `ServerResponse`, `STATUS_CODES`, `METHODS`. |
| `node:https` | Yes (`rustls` + `http`) | **No** | HTTPS client/server wrapper over `node:http` + `node:tls`. |
| `node:dns` | Yes (Tokio async DNS) | **No** | `lookup`, `resolve*`, `Resolver`, `getServers`. |
| `node:dns/promises` | Yes | **No** | Promise variant of `node:dns`. |
| `node:perf_hooks` | Yes | Partial (`now`, `timeOrigin`) | `performance.now()`, `mark()`, `measure()`, `timeOrigin`, `PerformanceObserver`; `monitorEventLoopDelay` V8-only. |
| `node:diagnostics_channel` | Yes | Yes | Lightweight pub-sub (`channel`, `hasSubscribers`, `subscribe`, `tracingChannel`) for HTTP/telemetry instrumentation. |
| `node:tty` | Yes | Partial (`isatty`) | `isatty(fd)` via `std::io::IsTerminal`; `ReadStream`/`WriteStream` raw-mode/resize on `vjs`. |
| `node:readline` | Yes | **No** | Line-oriented CLI input over `node:stream`, `node:tty`, and `node:events`. |
| `node:readline/promises` | Yes | **No** | `createInterface` with async `question()` and `[Symbol.asyncIterator]`. |
| `node:async_hooks` | Partial (`AsyncLocalStorage`) | **No** | Context propagation (`AsyncLocalStorage`, `AsyncResource`) without unsafe legacy `createHook()` embedder hooks. |
| `node:module` | Partial (metadata only) | Partial (metadata only) | `builtinModules`, `isBuiltin`, `findPackageJSON`. **`createRequire` remains excluded / `ERR_UNSUPPORTED`** (zero-CJS invariant). |
| `node:console` | Yes | Yes | Thin adapter over [`vael:console`](/modules/vael-console/) plus `Console` constructor. |

## Not Planned (Out of Scope + VaelJS Alternatives)

### Public Specifiers (19 + 2 Post-Node-24 Experimental)

| Node.js Specifier | Why Excluded | VaelJS Alternative |
| --- | --- | --- |
| `node:sqlite` | Redundant built-in database wrapper | [`vael:db`](/modules/vael-db/) (SQLite, strict `@name`/`?` binding, redacted errors) |
| `node:test`, `node:test/reporters` | Redundant test runner | [`vael:test`](/modules/vael-test/) (`vjs test` / `vjs-lite test`) + [`vael:assert`](/modules/vael-assert/) |
| `node:http2` | `hyper` in `vjs` intentionally enables HTTP/1.1 only | Terminate HTTP/2 at reverse proxy / use [`vael:http`](/modules/vael-http/) |
| `node:sea` | Node Single Executable Application blob API | Rust embedding (`vaeljs-lite-core` / `include_bytes!`) |
| `node:wasi` | `.wasm` modules are rejected by `vaeljs-module-policy` | Native Rust crates or `vaeljs-lite-core` host ops |
| `node:v8`, `node:inspector`, `node:inspector/promises` | V8 heap/CDP internals break QuickJS portability and expand attack surface | Engine-neutral diagnostics (`node:perf_hooks`, `node:diagnostics_channel`) |
| `node:vm`, `node:repl` | Arbitrary dynamic eval bypasses static module policy & QuickJS parity | Static ES modules (`vael.jsonc` + `npm:`) |
| `node:cluster`, `node:dgram` | Multi-process FD passing / raw UDP out of scope | OS process replication + [`vael:http`](/modules/vael-http/) |
| `node:domain`, `node:punycode`, `node:constants`, `node:sys` | Deprecated in Node.js (`Stability: 0` / `DEP0040`) | `try`/`catch`, `node:url`, `fs.constants`, `node:util` |
| `node:trace_events` | V8/libuv trace writer | `node:diagnostics_channel` (Tier 2) |
| `node:worker_threads` | High isolate/SAB lifecycle complexity; absent in single-threaded QuickJS | [`vael:crypto`](/modules/vael-crypto/) `*Async` worker pool or [`node:child_process`](/modules/node-child-process/) |
| `node:quic`, `node:ffi` (post-Node-24) | Experimental Node 25/26 APIs; raw C FFI conflicts with `#![forbid(unsafe_code)]` | [`vael:http`](/modules/vael-http/) and typed Rust host modules |

### Private Internal Modules (14)

All 14 private Node internal specifiers (`node:_http_agent`, `node:_http_client`, `node:_http_common`, `node:_http_incoming`, `node:_http_outgoing`, `node:_http_server`, `node:_stream_duplex`, `node:_stream_passthrough`, `node:_stream_readable`, `node:_stream_transform`, `node:_stream_wrap`, `node:_stream_writable`, `node:_tls_common`, `node:_tls_wrap`) are tied to `libuv`/OpenSSL/`http_parser` internals and are permanently out of scope.

## Conformance Verification Plan

Compatibility claims must be backed by automated upstream test suites rather than ad-hoc unit tests alone:

1. **Zero release binary impact:** All vendored test fixtures, shims, and conformance manifests live strictly outside `vaeljs-core` and `vaeljs-lite-core` runtime dependencies so binary size gates stay unaffected.
2. **Native WPT `url` JSON runner (`vael:test`):** Language-neutral Web Platform Tests fixtures (`urltestdata.json` and `setters_tests.json`) execute natively inside `vjs test` and `vjs-lite test` against `URL` and `URLSearchParams` from [`node:url`](/modules/node-url/).
3. **Curated `nodejs/node` ESM subprocess runner:** Upstream Node.js `test/parallel/` and `test/es-module/` files use top-level assertions expecting exit code `0` (whereas `vjs test` fails any file that registers zero `vael:test` callbacks). The conformance runner therefore spawns `vjs` and `vjs-lite` per test file in an isolated temp directory using a minimal ESM `shims/common.mjs` (`mustCall`, `mustNotCall`, `expectsError`, `tmpdir`).
4. **Authoritative `node-compat-tests.jsonc` CI scorecard:**
   - Every test entry pins an upstream `nodejs/node` / `wpt` commit + SHA-256 checksum and tracks `vjs` and `vjs-lite` independently (`"pass"`, `"skip"`, `"xfail"`) plus host OS flags (`linux`, `darwin`, `windows`).
   - Skipped entries distinguish **`missing-api`** and **`engine-scope`** from intentional **`policy-divergence`** (such as strict hex/base64 validation in `node:buffer`, SHA-2-only `node:crypto`, and `shell: true` rejection in `node:child_process`).
   - **PR Gate** runs all `"pass"` tests and fails on any regression; **Nightly Multi-OS Sweep** executes the full in-scope corpus on Linux, macOS, and Windows and emits a machine-readable `compat-scorecard.json` artifact.
