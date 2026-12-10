---
title: "Node.js Compatibility Matrix"
description: Live audit of all 72 Node.js 22/24 LTS built-in modules in VaelJS (39 shipped in vjs and 30 in vjs-lite, expanded in v0.0.0-alpha.12, plus wasm32 status), architectural divergences, and the Top-100 npm scorecard.
---

VaelJS treats `node:*` compatibility as an **opt-outable automation and npm-ESM interoperability layer** rather than a drop-in Node.js clone. This reference audits every built-in specifier in **Node.js 22 LTS (*Jod*)** and **Node.js 24 LTS (*Krypton*)** against **`vjs`** (V8), **`vjs-lite`** (QuickJS), and **`wasm32`**, backed by our pinned upstream conformance harness.

:::note[Release Scope (`v0.0.0-alpha.12`)]
All **39 `vjs` / 30 `vjs-lite`** `node:*` modules below are live in **`v0.0.0-alpha.12`**. The specifier list is unchanged since `v0.0.0-alpha.8`. Phases 1–3C expanded the implementations: streaming `child_process.spawn`, callback `fs`, streaming `zlib` plus pure-Rust brotli `9.1.5`, legacy `url`, `util.debuglog`, callable `Buffer`, `os.userInfo` / `networkInterfaces`, and V8 `AsyncLocalStorage` propagation across `http` / `net` / `scheduleMicrotask`. Confined `npm:` CommonJS is on by default. None of the `node:*` modules are available on `wasm32-unknown-unknown`.
:::

## Summary Across 72 Node.js 22/24 Built-in Modules

| Classification | Count | `vjs` (V8) | `vjs-lite` (QuickJS Native) | `wasm32` | Scope |
| --- | --- | --- | --- | --- | --- |
| **Shipped (Initial Core)** | **11** | 11 | 11 (sync + async) | 0 | Core automation & npm ESM primitives (`node:fs/promises`, `child_process.execFile`, `crypto` async via `HostReactor` in `vjs-lite`) |
| **Shipped (Tier 1 — CLI & ESM Core)** | **14** | 14 | 14 (sync + async) | 0 | `assert`, `assert/strict`, `events`, `querystring`, `stream*`, `string_decoder`, `timers*` (`TimerQueue` in `vjs-lite`), `util*`, `zlib` (sync + async/stream) |
| **Shipped (Tier 2 — Networking & Diagnostics)** | **14** | 14 | 5 (metadata / sync) | 0 | `async_hooks`, `console`, `diagnostics_channel`, `dns*`, `http`, `https`, `module`, `net`, `perf_hooks`, `readline*`, `tls`, `tty` |
| **Not Planned (Public)** | **19** | 0 | 0 | 0 | Out of scope or replaced by `vael:*` / Rust embedding |
| **Not Planned (Internal `node:_*`)** | **14** | 0 | 0 | 0 | Private Node internals coupled to `libuv` / OpenSSL / `http_parser` |
| **Total (`module.builtinModules`)** | **72** | **39 shipped** | **30 shipped** | **0** | Plus 2 post-Node-24 experimental modules (`node:quic`, `node:ffi`) out of scope |

## Architectural Invariants

1. **Canonical `node:` specifiers only:** Bare specifiers like `"fs"` or `"path"` never alias `node:*` unless explicitly mapped in `vael.jsonc`. `node:*` modules are omitted from `Vael.getBuiltInModulesList()` and `Vael.getBuiltInModule("node:*")` returns `undefined`.
2. **Zero ambient Node or Web globals:** `globalThis` exposes only `Vael` and `console`. `globalThis.process`, `globalThis.Buffer`, `globalThis.URL`, and `require` remain `undefined`.
3. **User scripts stay strict ESM. `npm:` CommonJS is confined (`v0.0.0-alpha.12`):** Entry scripts, project files, and `.cjs` / `.cts` entrypoints stay ESM-only and fail closed. CommonJS package files inside a resolved `npm:` graph load through one shared wrapper on `vjs` and `vjs-lite`. `--no-npm-cjs` keeps `npm:` ESM and rejects those files. `createRequire()` from a normal user script throws `ERR_UNSUPPORTED`. N-API `.node` addons stay excluded. `globalThis.Buffer`, `globalThis.process`, and `require` stay `undefined` in user code.
4. **Engine isolation & zero-`unsafe` core:** `vaeljs-node-core` carries `#![forbid(unsafe_code)]` with zero JS-engine or Tokio dependencies; `vjs-lite` runs a pure microtask queue plus the zero-Tokio `HostReactor` and `TimerQueue` (for `vael:*` and `node:timers*`/`node:fs/promises`/async `zlib`/`crypto`/`child_process.execFile`) without Tokio, Hyper, or TCP server listeners.
5. **Opt-outable & native-only:** Enabled by default via the `node-compat` Cargo feature on native targets (disable at build time with `--no-default-features` or per invocation with `--no-node-compat`), and omitted on `wasm32-unknown-unknown`. Live exports are verified 1:1 against `vaeljs-dts` by `dts_drift`.

---

## Top-100 npm Compatibility Scorecard (`v0.0.0-alpha.12`)

The manual Top-100 harness (`workflow_dispatch` only, never a push or release gate) smoke-tests 100 curated npm packages on both binaries. The capture dated `2026-12-09T23:52:23.918Z` is **`64/100` (`64%`) on `vjs`** and **`63/100` (`63%`) on `vjs-lite`**, up from the prior **`37%` / `36%`** baseline. Combined: **127 passed / 73 failed** out of 200 runs (`63.5%`). Four runs timed out.

| Failure class | Count | Share of the 73 failures |
| --- | --- | --- |
| `missing-api` | 34 | 46.6% |
| `runtime-error` | 15 | 20.5% |
| `missing-node-builtin` | 10 | 13.7% |
| `npm-resolve-error` | 8 | 11.0% |
| `timeout` | 4 | 5.5% |
| `cjs-unsupported` | 2 | 2.7% |

`cjs-unsupported` is no longer the dominant miss. The remaining gaps are mostly APIs the package called and this runtime does not ship (`node:v8`, `node:http2`, and ambient `Buffer` / `process` on `globalThis` among them). Confined CommonJS does not install those globals.

## Live Node.js & WPT Conformance Scorecard

Conformance is verified against pinned upstream test corpora recorded in `tests/node_compat/UPSTREAM.lock` and `tests/node_compat/node-compat-tests.jsonc`:

| Dimension | Pinned Value |
| --- | --- |
| **Upstream Node.js** | `v22.14.0` (`5d2feb257bcee090e57900eb51720171a6aa92f3`) |
| **Upstream WPT** | `f420e4b755c5545f8751dbde5e8b70985e4b09f5` |
| **SHA-256 Lock-Verified Files** | `39` (`37` `node/parallel/*.mjs` + `2` `wpt/url/*.json`) |
| **`vjs` Scorecard (`linux`, live capture)** | **`16` passed**, **`23` categorized skips**, **`0` unexpected failures** (out of `39` entries) |
| **`vjs-lite` Manifest Targets** | **`15` pass**, **`24` categorized skips** (recorded in `node-compat-tests.jsonc`; `node:timers` shipped in `v0.0.0-alpha.7` via `TimerQueue`) |
| **WPT `url` (`wpt_url.test.js`, `vjs` & `vjs-lite`)** | **`3 / 3` test suites passing** (`915` `urltestdata.json` cases + `284` `setters_tests.json` cases + `MAX_URL_BYTES`/NUL/zero-globals check) |

### `vjs` Live Scorecard Breakdown by Module

| Module / Suite | Total | Passed | Skipped | Failed | Notes |
| --- | --- | --- | --- | --- | --- |
| [`node:buffer`](/modules/node-buffer/) | 5 | **4** | 1 | 0 | `compare`, `concat`, `equals`, `swap` pass; `indexof` skipped (`policy-divergence`: strict latin1 > U+00FF rejection) |
| [`node:path`](/modules/node-path/) | 9 | **3** | 6 | 0 | `dirname`, `extname`, `isabsolute` pass; `basename`/`resolve` (`policy-divergence`), `join`/`normalize`/`parse-format`/`relative` (`missing-api` win32 edge cases) |
| [`node:stream`](/modules/node-stream/) | 4 | **4** | 0 | 0 | `pipeline-queued-end-in-destroy`, `readable-ended`, `transform-callback-twice`, `writable-ended-state` all pass |
| [`node:string_decoder`](/modules/node-string-decoder/) | 1 | **1** | 0 | 0 | `test-string-decoder.mjs` passes |
| [`node:url`](/modules/node-url/) (`wpt_url` + Node) | 3 | **1** | 2 | 0 | `wpt_url.test.js` passes (`915` URL + `284` setter vectors); `test-url-format`/`parse-invalid-input` skipped (`node:test` / legacy `url.parse`) |
| [`node:zlib`](/modules/node-zlib/) | 2 | **2** | 0 | 0 | `test-zlib-const.mjs` & `test-zlib-crc32.mjs` pass |
| `policy` (`policy_divergences.test.js`) | 1 | **1** | 0 | 0 | Verifies `shell: true` rejection, SHA-2-only crypto, and fail-closed hex `Buffer.from` |
| [`node:assert`](/modules/node-assert/) | 1 | 0 | 1 | 0 | Skipped (`unsupported-module`: imports `node:test`) |
| [`node:crypto`](/modules/node-crypto/) | 2 | 0 | 2 | 0 | Skipped (`policy-divergence` MD5/SHA-1 rejected + `missing-api` `createSecretKey`) |
| [`node:events`](/modules/node-events/) | 1 | 0 | 1 | 0 | Skipped (`unsupported-module`: requires `--expose-internals`) |
| [`node:fs`](/modules/node-fs/) | 3 | 0 | 3 | 0 | Skipped (`unsupported-module`: `--expose-internals` / `node:worker_threads`; `missing-api`: callback `mkdtemp`) |
| [`node:os`](/modules/node-os/) | 1 | 0 | 1 | 0 | Skipped (`policy-divergence`: frozen module exports vs `Object.defineProperties(os, ...)`) |
| [`node:querystring`](/modules/node-querystring/) | 1 | 0 | 1 | 0 | Skipped (`unsupported-module`: imports `node:vm`) |
| [`node:timers/promises`](/modules/node-timers-promises/) | 1 | 0 | 1 | 0 | Skipped (`unsupported-module`: imports `node:test`) |
| [`node:util`](/modules/node-util/) & [`node:util/types`](/modules/node-util-types/) | 4 | 0 | 4 | 0 | Skipped (`unsupported-module`: `--expose-internals`/`node:vm`; `missing-api`: `util.inspect.defaultOptions` / `callbackify` metadata) |

### Why the 23 Skipped Upstream Tests Are Skipped

Every skipped upstream Node test in `node-compat-tests.jsonc` is explicitly categorized so regressions cannot hide:

- **`unsupported-module` (9 tests):** Upstream test files import Node internals (`--expose-internals`, `internal/util`, `internal/test/binding`, `internal/event_target`) or intentionally out-of-scope modules (`node:test`, `node:vm`, `node:worker_threads`).
- **`policy-divergence` (5 tests):** VaelJS intentionally diverges for security or immutability:
  - Rejects MD5, SHA-1, SHA-224, and RIPEMD in `node:crypto` (`test-crypto-hash.mjs`).
  - Rejects code points `> U+00FF` in `latin1` buffer indexing (`test-buffer-indexof.mjs`).
  - Freezes module namespace exports (`test-os-eol.mjs`).
  - Preserves full filename in `path.basename` when suffix equals basename (`test-path-basename.mjs`) and rejects relative Win32 drive bases without an absolute root in `path.win32.resolve` (`test-path-resolve.mjs`).
- **`missing-api` (9 tests):** The pinned `node-compat-tests.jsonc` still categorizes these as unimplemented, including callback `fs.mkdtemp` and legacy `url.parse`. Those two APIs shipped in `v0.0.0-alpha.12` and this harness file has not been reclassified. The pass/skip counts above are the recorded harness, not a fresh alpha.12 rerun. Other recorded misses remain `KeyObject` / `createSecretKey`, `util.inspect.defaultOptions`, and Win32 `path.win32` UNC/separator edge cases.
- **WPT `url` explicit divergences (`wpt_url.test.js`):** Out of `915` `urltestdata.json` vectors (`839` pass directly, `76` known divergences) and `284` `setters_tests.json` vectors (`183` pass directly, `101` known divergences), divergences are pinned per-vector to `MAX_URL_BYTES` (`64 KiB`), leading/embedded NUL byte rejection, strict `decodeURIComponent` query parsing, and `rust-url 2.5.9` WHATWG edge cases.

---

## Shipped `node:*` Modules in `v0.0.0-alpha.12` (39 `vjs` / 30 `vjs-lite`; 0 `wasm32`)

### Initial Core (11 `vjs` / 11 `vjs-lite`)

| Module | `vjs` (V8) | `vjs-lite` (QuickJS) | Shipped Scope & Notes |
| --- | --- | --- | --- |
| [`node:buffer`](/modules/node-buffer/) | Yes | Yes (parity) | `Buffer` (`extends Uint8Array`), callable `Buffer(...)` (`v0.0.0-alpha.12`), `from`, `alloc`, `allocUnsafe` (zero-filled), `concat`, `compare`, `equals`, `indexOf`, `swap16`/`32`/`64`, `isBuffer`, `isEncoding`, `byteLength`, `toString`, `toJSON`. Fails closed on invalid hex/base64 and invalid `latin1` > `U+00FF`. Not installed on `globalThis`. |
| [`node:child_process`](/modules/node-child-process/) | `spawn`, `spawnSync`, `execFileSync`, `execFile` | `spawn`, `spawnSync`, `execFileSync`, `execFile` | Direct shell-free execution (`shell: true` throws `ERR_UNSUPPORTED`), 4,096 args/env cap, 10 MiB default `maxBuffer`. Streaming `spawn` / `stdio` and `process.env` forwarding shipped in `v0.0.0-alpha.12`. Async `execFile` and `spawn` are backed by `HostReactor` on `vjs-lite`. |
| [`node:crypto`](/modules/node-crypto/) | Full | Full | `randomBytes`, `randomUUID`, `createHash`, `createHmac`, `createCipheriv`/`createDecipheriv`, `pbkdf2*`, `scrypt*`, `hkdf*`, `randomFill*`, `timingSafeEqual`, `webcrypto`. Async helpers backed by `HostReactor` on `vjs-lite`. SHA-2 only (MD5/SHA-1 rejected). |
| [`node:fs`](/modules/node-fs/) | Sync + callback + `.promises` | Sync + callback + `.promises` | Sync file, dir, stat, link, `accessSync`, `chmodSync`, `mkdtempSync`, `constants`, and `fs.promises` (`HostReactor` on `vjs-lite`). `v0.0.0-alpha.12` adds 15 callback APIs (`readFile`, `writeFile`, `appendFile`, `stat`, `lstat`, `mkdir`, `readdir`, `access`, `mkdtemp`, `rm`, `unlink`, `rename`, `copyFile`, `realpath`, `utimes`), `Buffer` paths, `utimes` / `utimesSync`, and bounded recursive `readdir`. |
| [`node:fs/promises`](/modules/node-fs-promises/) | Yes | Yes | Async filesystem promises (Tokio `spawn_blocking` on `vjs`, `HostReactor` on `vjs-lite`). |
| [`node:os`](/modules/node-os/) | Yes | Yes (parity) | `platform`, `arch`, `EOL`, `homedir`, `tmpdir`, `hostname`, `cpus`, `endianness`, `type`, `machine`, `release`, `availableParallelism`, `devNull`, `constants`, plus `userInfo` and `networkInterfaces` (`v0.0.0-alpha.12`; `uid`/`gid` are `i64`, `-1` when the platform has none). |
| [`node:path`](/modules/node-path/) | Yes | Yes (parity) | Host dialect (`win32` or `posix`), `join`, `resolve`, `normalize`, `relative`, `dirname`, `basename`, `extname`, `parse`, `format`, `isAbsolute`, `posix`, `win32` (64 KiB path bound, NUL rejected). |
| [`node:path/posix`](/modules/node-path-posix/) | Yes | Yes (parity) | Forced POSIX dialect (`sep = "/"`, `delimiter = ":"`). |
| [`node:path/win32`](/modules/node-path-win32/) | Yes | Yes (parity) | Forced Win32 dialect (`sep = "\\"`, `delimiter = ";"`), drive/UNC aware. |
| [`node:process`](/modules/node-process/) | Yes | Yes | `argv`, `cwd`, `chdir`, `env` (Proxy; forwarded to `child_process` children in `v0.0.0-alpha.12`), `exit`, `exitCode`, `platform`, `arch`, `pid`, `version`, `versions`, `hrtime` (+ `.bigint()`), `getBuiltinModule`. Not installed on `globalThis`. |
| [`node:url`](/modules/node-url/) | Yes | Yes (parity) | `URL` (`canParse`, `parse`), `URLSearchParams`, `fileURLToPath`, `pathToFileURL`, plus legacy `parse` / `format` / `resolve` / `Url` (`v0.0.0-alpha.12`). 64 KiB `MAX_URL_BYTES` cap, NUL rejected. |

### Tier 1 — CLI & npm ESM Core (14 `vjs` / 14 `vjs-lite`)

| Module | `vjs` (V8) | `vjs-lite` (QuickJS) | Shipped Scope |
| --- | --- | --- | --- |
| [`node:assert`](/modules/node-assert/) | Yes | Yes | Adapter over `vael:assert` (`strictEqual`, `deepStrictEqual`, `deepEqual`, `match`, `ifError`, `AssertionError`, etc.). |
| [`node:assert/strict`](/modules/node-assert-strict/) | Yes | Yes | Strict-mode alias of `node:assert`. |
| [`node:events`](/modules/node-events/) | Yes | Yes (pure JS) | `EventEmitter`, `once`, `on`, `getEventListeners`, `setMaxListeners`, `addAbortListener`. |
| [`node:querystring`](/modules/node-querystring/) | Yes | Yes | Pure-JS `parse`, `stringify`, `escape`, `unescape`, `encode`, `decode`. |
| [`node:stream`](/modules/node-stream/) | Yes | Yes (pure JS) | `Readable`, `Writable`, `Duplex`, `Transform`, `PassThrough`, `Stream`, `pipeline`, `finished`, `compose`, `addAbortSignal`. `v0.0.0-alpha.12` adds Node 26 empty-EOF `readable`-listener parity. |
| [`node:stream/consumers`](/modules/node-stream-consumers/) | Yes | Yes | `text`, `json`, `buffer`, `arrayBuffer`, `bytes`, `blob`. |
| [`node:stream/promises`](/modules/node-stream-promises/) | Yes | Yes | Promise-returning `pipeline` and `finished`. |
| [`node:stream/web`](/modules/node-stream-web/) | Yes | Yes | WHATWG `ReadableStream`, `WritableStream`, `TransformStream`, queuing strategies. |
| [`node:string_decoder`](/modules/node-string-decoder/) | Yes | Yes | Pure-JS `StringDecoder` for multi-byte UTF-8/UTF-16LE sequences across chunks. |
| [`node:timers`](/modules/node-timers/) | Yes (Tokio) | Yes (`TimerQueue`) | `setTimeout`, `setInterval`, `setImmediate`, `clear*` (native builds with `timers` on `vjs-lite`; unavailable on `wasm32`). |
| [`node:timers/promises`](/modules/node-timers-promises/) | Yes (Tokio) | Yes (`TimerQueue`) | Promise-based `setTimeout`, `setInterval`, `setImmediate`, `scheduler.wait` (native builds with `timers` on `vjs-lite`; unavailable on `wasm32`). |
| [`node:util`](/modules/node-util/) | Yes | Yes | `format`, `inspect`, `promisify`, `callbackify`, `deprecate`, `inherits`, `parseArgs`, `styleText`, `TextEncoder`, `TextDecoder`, `types`, plus linear ReDoS-free `debuglog` / `debug` (`v0.0.0-alpha.12`). |
| [`node:util/types`](/modules/node-util-types/) | Yes | Yes | Engine tag checks (`isUint8Array`, `isDate`, `isRegExp`, `isPromise`, `isNativeError`, `isProxy`, etc.). |
| [`node:zlib`](/modules/node-zlib/) | Sync + Async + Stream | Sync + Async + Stream | Sync, callback-async, and incremental streaming `gzip`/`gunzip`/`deflate`/`inflate`/`deflateRaw`/`inflateRaw`/`unzip` plus `flush` and `crc32` (`HostReactor` on `vjs-lite`). `v0.0.0-alpha.12` adds pure-Rust brotli `9.1.5` (`brotliCompress*` / `brotliDecompress*` / `createBrotliCompress` / `createBrotliDecompress`). No `zstd*`. |

### Tier 2 — Networking & Diagnostics (14 `vjs` / 5 `vjs-lite`)

| Module | `vjs` (V8) | `vjs-lite` (QuickJS) | Shipped Scope |
| --- | --- | --- | --- |
| [`node:async_hooks`](/modules/node-async-hooks/) | Yes (`AsyncLocalStorage`) | — | Context propagation (`AsyncLocalStorage`, `AsyncResource`) without legacy `createHook()`. `v0.0.0-alpha.12` propagates the store across `http`, `net`, and `scheduleMicrotask` on V8. |
| [`node:console`](/modules/node-console/) | Yes | Yes | Thin adapter over [`vael:console`](/modules/vael-console/) plus `Console` constructor. |
| [`node:diagnostics_channel`](/modules/node-diagnostics-channel/) | Yes | Yes | Lightweight pub-sub (`channel`, `hasSubscribers`, `subscribe`, `tracingChannel`). |
| [`node:dns`](/modules/node-dns/) | Yes (Tokio) | — | `lookup`, `resolve*`, `Resolver`, `getServers`. |
| [`node:dns/promises`](/modules/node-dns-promises/) | Yes (Tokio) | — | Promise variant of `node:dns`. |
| [`node:http`](/modules/node-http/) | Yes (`hyper`/Tokio) | — | HTTP/1.1 `request`, `get`, `createServer`, `Agent`, `Server`, `IncomingMessage`, `ServerResponse`, `STATUS_CODES`, `METHODS`. |
| [`node:https`](/modules/node-https/) | Yes (`rustls` + `http`) | — | HTTPS client/server wrapper over `node:http` + `node:tls`. |
| [`node:module`](/modules/node-module/) | Yes (metadata) | Yes (metadata) | `builtinModules`, `isBuiltin`, `findPackageJSON`. `createRequire` is the confined loader factory: a normal user script, a path outside an embedder `local_cjs_root`, `wasm32`, `--no-npm-cjs`, or missing `node-compat` throws `ERR_UNSUPPORTED`. |
| [`node:net`](/modules/node-net/) | Yes (Tokio TCP/Unix) | — | `Socket`, `Server`, `createServer`, `connect`, `createConnection`, `isIP*`, `BlockList`, `SocketAddress`. |
| [`node:perf_hooks`](/modules/node-perf-hooks/) | Full | Subset | `performance`, `PerformanceEntry`, `PerformanceMark`, `PerformanceMeasure`, `PerformanceObserver`, `constants`; `monitorEventLoopDelay` is V8-only. |
| [`node:readline`](/modules/node-readline/) | Yes | — | Line-oriented CLI input over `node:stream`, `node:tty`, and `node:events`. |
| [`node:readline/promises`](/modules/node-readline-promises/) | Yes | — | `createInterface` with async `question()` and `[Symbol.asyncIterator]`. |
| [`node:tls`](/modules/node-tls/) | Yes (`rustls`) | — | `TLSSocket`, `connect`, `createServer`, `rootCertificates` over `rustls` + `webpki-roots`. |
| [`node:tty`](/modules/node-tty/) | Full | `isatty` only | `isatty(fd)` via `std::io::IsTerminal`; `ReadStream`/`WriteStream` classes are V8-only. |

---

## Not Planned (Out of Scope + VaelJS Alternatives)

### Public Specifiers (19 + 2 Post-Node-24 Experimental)

| Node.js Specifier | Why Excluded | VaelJS Alternative |
| --- | --- | --- |
| `node:sqlite` | Redundant built-in database wrapper | [`vael:db`](/modules/vael-db/) (SQLite + opt-in network drivers, strict `@name`/`?` binding, redacted errors) |
| `node:test`, `node:test/reporters` | Redundant test runner | [`vael:test`](/modules/vael-test/) (`vjs test` / `vjs-lite test`) + [`vael:assert`](/modules/vael-assert/) |
| `node:http2` | `hyper` in `vjs` intentionally enables HTTP/1.1 only | Terminate HTTP/2 at reverse proxy / use [`vael:http`](/modules/vael-http/) |
| `node:sea` | Node Single Executable Application blob API | Rust embedding (`vaeljs-lite-core` / `include_bytes!`) |
| `node:wasi` | `.wasm` modules are rejected by `vaeljs-module-policy` | Native Rust crates or `vaeljs-lite-core` host ops |
| `node:v8`, `node:inspector`, `node:inspector/promises` | V8 heap/CDP internals break QuickJS portability and expand attack surface | Engine-neutral diagnostics ([`node:perf_hooks`](/modules/node-perf-hooks/), [`node:diagnostics_channel`](/modules/node-diagnostics-channel/)) |
| `node:vm`, `node:repl` | Arbitrary dynamic eval bypasses static module policy & QuickJS parity | Static ES modules (`vael.jsonc` + `npm:`) |
| `node:cluster`, `node:dgram` | Multi-process FD passing / raw UDP out of scope | OS process replication + [`vael:http`](/modules/vael-http/) |
| `node:domain`, `node:punycode`, `node:constants`, `node:sys` | Deprecated in Node.js (`Stability: 0` / `DEP0040`) | `try`/`catch`, [`node:url`](/modules/node-url/), `fs.constants`, [`node:util`](/modules/node-util/) |
| `node:trace_events` | V8/libuv trace writer | [`node:diagnostics_channel`](/modules/node-diagnostics-channel/) |
| `node:worker_threads` | High isolate/SAB lifecycle complexity; absent in single-threaded QuickJS | [`vael:crypto`](/modules/vael-crypto/) `*Async` worker pool or [`vael:exec`](/modules/vael-exec/) |
| `node:quic`, `node:ffi` (post-Node-24) | Experimental Node 25/26 APIs; raw C FFI conflicts with `#![forbid(unsafe_code)]` | [`vael:http`](/modules/vael-http/) and typed Rust host modules |

### Private Internal Modules (14)

All 14 private Node internal specifiers (`node:_http_agent`, `node:_http_client`, `node:_http_common`, `node:_http_incoming`, `node:_http_outgoing`, `node:_http_server`, `node:_stream_duplex`, `node:_stream_passthrough`, `node:_stream_readable`, `node:_stream_transform`, `node:_stream_wrap`, `node:_stream_writable`, `node:_tls_common`, `node:_tls_wrap`) are tied to `libuv`/OpenSSL/`http_parser` internals and are permanently out of scope.
