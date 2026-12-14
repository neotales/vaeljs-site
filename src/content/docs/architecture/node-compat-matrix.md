---
title: "Node.js Compatibility Matrix"
description: VaelJS alpha.18 ships 54 node:* modules across both vjs and native vjs-lite, default Web globals, opt-in Node globals, WinterTC "vael" conditions, and measured Top-100/500/1000 npm scorecards.
---

VaelJS provides an **opt-outable automation and npm interoperability layer**, not a drop-in Node.js clone. This reference describes **`v0.0.0-alpha.18`**. Built-in `node:*` networking, QUIC, SQLite, FFI, and REPL modules are native-only; the browser Wasm playground disables `node-compat` and stays at 32 `vael:*` modules.

## Opt-In Node Globals

**Web/WinterCG globals are enabled by default on both native engines.** `--node-globals`, `VAELJS_NODE_GLOBALS=1`, or `RuntimeOptions::with_node_globals(true)` adds only **`global`, `process`, `Buffer`, `setImmediate`, and `clearImmediate`**. Those five are off by default. `--no-node-globals` overrides the environment without removing Web globals. `--no-node-compat` disables `node:*` modules, Node globals, npm CommonJS, and the additional WinterCG globals while keeping native `TextEncoder`, `TextDecoder`, WHATWG `URL` / `URLSearchParams` (`web-url`), and the WebCrypto subset (random values, UUIDs, SHA-2 digests, and raw HMAC import, sign, and verify; QuickJS requires `vael-crypto` or `node-compat` for WebCrypto). Combining `--no-node-compat` with `--node-globals` is a startup error.

| Default Web group           | Names                                                                                                         |
|-----------------------------|---------------------------------------------------------------------------------------------------------------|
| Fetch                       | Streaming WHATWG `fetch`, `Headers`, `Request`, `Response`                                                    |
| Crypto                      | `crypto`, `Crypto`, `SubtleCrypto`, `CryptoKey`                                                               |
| Text & URL                  | `TextEncoder`, `TextDecoder`, `atob`, `btoa`, `URL`, `URLSearchParams`                                        |
| Binary & forms              | `Blob`, `File`, `FormData`                                                                                    |
| Streams                     | WHATWG readable, writable, transform streams and associated classes                                           |
| Events                      | `Event`, `CustomEvent`, `EventTarget`, `AbortController`, `AbortSignal`, `DOMException`                       |
| Structured data & messaging | `structuredClone`, `MessageChannel`, `MessagePort`, `BroadcastChannel` (`Worker` stays module-only)           |
| Scheduling & performance    | `queueMicrotask`, `setTimeout`, `clearTimeout`, `setInterval`, `clearInterval`, `performance`, `Performance*` |

Lite timers require the `timers` feature. **Global `fetch` permits loopback/private endpoints** and follows WHATWG semantics. It does not inherit [`vael:fetch`](/modules/vael-fetch/)'s SSRF-hardened defaults or extended atomic download/progress APIs. See [Globals](/modules/globals/) and [Commands & Flags](/cli/commands/).

## `wasm32` and engine internals

The Wasm playground artifact (rebuilt at `v0.0.0-alpha.18` with `vaeljs-rquickjs-core@0.0.0-alpha.0`) stays at **32 `vael:*` modules**, with no `node:*` modules or Web global expansion (while `vaeljs-lite-core` `wasm32` builds with `node-compat` enabled include `node:sea` and standalone native `URL` / `URLSearchParams`).

`globalThis.Deno` and `globalThis.__bootstrap` remain hidden on V8; private engine ops are not public APIs.

## Summary Across 74 Audited Built-in Specifiers

The audit universe covers the 72 Node.js 22/24 built-in specifiers (including 14 private `node:_*` modules) plus Node's `node:quic` and `node:ffi` modules (74 total).

| Classification                 | Count |      `vjs` | Native `vjs-lite` | `wasm32` playground |
|--------------------------------|------:|-----------:|------------------:|--------------------:|
| Shipped                        |    54 |         54 |                54 |                   0 |
| Not planned, public            |     6 |          0 |                 0 |                   0 |
| Not planned, private internals |    14 |          0 |                 0 |                   0 |
| Total audited                  |    74 | 54 shipped |        54 shipped |                   0 |

## Architectural Invariants

1. **Canonical specifiers:** User ESM imports use exact `node:*` specifiers unless explicitly mapped. Confined npm CommonJS has its own builtin resolution. When Node compatibility is enabled, `Vael.getBuiltInModulesList()` includes registered `node:*` specifiers and `Vael.getBuiltInModule("node:*")` returns the module object on both native engines.
2. **Web defaults, Node opt-in:** Web globals (including standalone `URL` and `URLSearchParams`) are default; only the five Node-specific globals above need `--node-globals`. It never installs global `require`.
3. **Strict user ESM, confined npm CommonJS:** Entry scripts stay ESM-only. CommonJS inside resolved `npm:` graphs is enabled by default; `--no-npm-cjs` rejects it. `createRequire()` is confined to the package graph or an opt-in `--local-cjs-root <dir>` (`RuntimeOptions::with_local_cjs_root`), not arbitrary filesystem loading. Synchronous `require(esm)` cannot synchronously execute an asynchronous module graph.
4. **Native addons & loader hooks:** Arbitrary `module.register()` hooks are not supported. Trusted local `.node` native addons are **off by default** and require opting in on V8 with `--features native-addons` plus `vjs --allow-native` (`vaeljs-napi`); `vjs-lite` rejects `--allow-native` fail-closed. `node:vm` provides main-realm compilation on both engines and bounded QuickJS guest realms, and is explicitly **not** a hostile-code security boundary.
5. **Lite profile boundaries remain:** Default QuickJS uses a zero-Tokio `HostReactor`, worker pool, and timer queue—now powering zero-Tokio `node:net`, `node:tls`, `node:dns`, `node:dns/promises`, `node:http`, `node:https`, `node:http2` (`simoom-h2 0.2.0` client + server), `node:quic` (`quinn-proto`), `node:dgram`, `node:sqlite` (`vaeljs-sqlite`), `node:ffi` (`vaeljs-ffi`), `node:repl`, and `node:sea` (`54` modules; `52` without `timers`). Worker threads are real OS threads on both engines.
6. **Opt-outable compatibility:** `node-compat` is default-on on native builds; `--no-node-compat` disables `node:*` modules, Node globals, npm CJS, and extra WinterCG globals while keeping native `TextEncoder`, `TextDecoder`, `URL` / `URLSearchParams`, and the WebCrypto subset. HTTP/2 wire transport (`node-http2`), QUIC (`node-quic`), SQLite (`node-sqlite`), and FFI (`node-ffi`) sit behind default-on features that can be omitted with `--no-default-features`.

## Top-1000 npm Compatibility Scorecard (`v0.0.0-alpha.16` Baseline)

Last measured release-binary sweep with `--node-globals` (`v0.0.0-alpha.16`, manual sweep, **not a push or release gate**, and not a claim of complete application compatibility beyond the tested entrypoints):

| Suite | `vjs` (`--node-globals`) | `vjs-lite` (`--node-globals`) |
| --- | ---: | ---: |
| **Top 100** | **100/100 (100.0%)** | **97/100 (97.0%)** |
| **Top 500** | **444/500 (88.8%)** | **444/500 (88.8%)** |
| **Top 1000** | **851/1000 (85.1%)** | **849/1000 (84.9%)** |

Compared with `v0.0.0-alpha.14` (`100/100` / `90/100`, `441/500` / `425/500`, `846/1000` / `820/1000`), adding zero-Tokio Node networking, `node:dgram`, `node:vm`, `node:test`, `node:v8` serialization, asymmetric WebCrypto, and descriptor `node:fs` callbacks brought `vjs-lite` to **97/100**, **444/500**, and **849/1000** (`v0.0.0-alpha.18` further adds WinterTC `"vael"` exports matching, Lite `node:http2`, `node:sqlite`, `node:quic`, `node:ffi`, `node:sea`, and `node:repl`).

## Live Node.js & WPT Conformance Scorecard

The upstream Node adapter (`eng/node-compat/adapt.mjs`, `tests/node_compat/`) records passing checks across both engines; it is a selected upstream corpus, not the entire Node test suite. Pinned sources and policy divergences live in [`tests/node_compat/`](https://github.com/neotales/vaeljs/tree/v0.0.0-alpha.18/tests/node_compat).

## Shipped `node:*` Modules in `v0.0.0-alpha.18` (54 `vjs` / 54 `vjs-lite`; 0 `wasm32` playground)

| Module                                                           | `vjs`           | Native `vjs-lite` | Scope / limits                                                                |
|------------------------------------------------------------------|-----------------|-------------------|-------------------------------------------------------------------------------|
| [`node:assert`](/modules/node-assert/)                           | Yes             | Yes               | Assertions                                                                    |
| [`node:assert/strict`](/modules/node-assert-strict/)             | Yes             | Yes               | Strict assertions                                                             |
| [`node:async_hooks`](/modules/node-async-hooks/)                 | Yes             | Yes               | Async context; hook callbacks are validated no-ops                            |
| [`node:buffer`](/modules/node-buffer/)                           | Yes             | Yes               | `Buffer`, `SlowBuffer`; global `Buffer` opt-in                                |
| [`node:child_process`](/modules/node-child-process/)             | Yes             | Yes               | Argv-only process APIs; `exec` / `execSync` throw `ERR_UNSUPPORTED`           |
| [`node:console`](/modules/node-console/)                         | Yes             | Yes               | Console adapter                                                               |
| [`node:constants`](/modules/node-constants/)                     | Yes             | Yes               | Merged constants; frozen prototype                                            |
| [`node:crypto`](/modules/node-crypto/)                           | Yes             | Yes               | Sync, asymmetric WebCrypto, `KeyObject`, callback async, HMAC-SHA1 HOTP/TOTP  |
| [`node:dgram`](/modules/node-dgram/)                             | Yes             | Yes               | IPv4/IPv6 UDP sockets (Tokio on `vjs`, `HostReactor` on `vjs-lite`)           |
| [`node:diagnostics_channel`](/modules/node-diagnostics-channel/) | Yes             | Yes               | Diagnostics pub/sub                                                           |
| [`node:dns`](/modules/node-dns/)                                 | Yes             | Yes               | Async DNS (Tokio on `vjs`, `HostReactor` on `vjs-lite`)                       |
| [`node:dns/promises`](/modules/node-dns-promises/)               | Yes             | Yes               | Promise DNS (Tokio on `vjs`, `HostReactor` on `vjs-lite`)                     |
| [`node:events`](/modules/node-events/)                           | Yes             | Yes               | EventEmitter                                                                  |
| [`node:ffi`](/modules/node-ffi/)                                 | Yes             | Yes               | Native C ABI (`libloading` + `libffi` via `vaeljs-ffi`; `node-ffi`)           |
| [`node:fs`](/modules/node-fs/)                                   | Yes             | Yes               | Sync, descriptor/file callbacks, promises, read-only `npm:` VFS               |
| [`node:fs/promises`](/modules/node-fs-promises/)                 | Yes             | Yes               | Promise filesystem                                                            |
| [`node:http`](/modules/node-http/)                               | Yes             | Yes               | HTTP/1.1 client/server including `upgrade`                                    |
| [`node:http2`](/modules/node-http2/)                             | Client + Server | Client + Server (`simoom-h2`) | Default-on `node-http2` on `vjs` (`h2`) and zero-Tokio Lite (`simoom-h2`)     |
| [`node:https`](/modules/node-https/)                             | Yes             | Yes               | HTTPS client/server (`rustls`)                                                |
| [`node:module`](/modules/node-module/)                           | Yes             | Yes               | `Module`, confined `createRequire` (`npm://` or `--local-cjs-root`)           |
| [`node:net`](/modules/node-net/)                                 | Yes             | Yes               | TCP / Unix sockets (Tokio on `vjs`, `HostReactor` on `vjs-lite`)              |
| [`node:os`](/modules/node-os/)                                   | Yes             | Yes               | OS probes                                                                     |
| [`node:path`](/modules/node-path/)                               | Yes             | Yes               | Host path dialect                                                             |
| [`node:path/posix`](/modules/node-path-posix/)                   | Yes             | Yes               | POSIX paths                                                                   |
| [`node:path/win32`](/modules/node-path-win32/)                   | Yes             | Yes               | Win32 paths                                                                   |
| [`node:perf_hooks`](/modules/node-perf-hooks/)                   | Yes             | Subset            | Event-loop-delay monitoring V8-only                                           |
| [`node:process`](/modules/node-process/)                         | Yes             | Yes               | Warnings, source-map state, branding; global `process` opt-in                 |
| [`node:punycode`](/modules/node-punycode/)                       | Yes             | Yes               | RFC 3492 Punycode conversion (4,096 UTF-16 code-unit cap)                     |
| [`node:querystring`](/modules/node-querystring/)                 | Yes             | Yes               | Query strings                                                                 |
| [`node:quic`](/modules/node-quic/)                               | Yes             | Yes               | Transport-only Phase 1 QUIC (`quinn-proto` sans-I/O; Tokio on `vjs`, `HostReactor` on `vjs-lite`) |
| [`node:readline`](/modules/node-readline/)                       | Yes             | Yes               | Line input                                                                    |
| [`node:readline/promises`](/modules/node-readline-promises/)     | Yes             | Yes               | Promise line input                                                            |
| [`node:repl`](/modules/node-repl/)                               | Yes             | Yes               | Interactive & programmatic `REPLServer`, dot commands (excluded on `wasm32`)  |
| [`node:sea`](/modules/node-sea/)                                 | Yes             | Yes               | Prefix-only SEA assets (`isSea()`, `getAsset*`; also built on `wasm32`)       |
| [`node:sqlite`](/modules/node-sqlite/)                           | Yes             | Yes               | Synchronous SQLite (`DatabaseSync`, `StatementSync`) via zero-Tokio `vaeljs-sqlite` |
| [`node:stream`](/modules/node-stream/)                           | Yes             | Yes               | Node streams                                                                  |
| [`node:stream/consumers`](/modules/node-stream-consumers/)       | Yes             | Yes               | Body consumers                                                                |
| [`node:stream/promises`](/modules/node-stream-promises/)         | Yes             | Yes               | Promise streams                                                               |
| [`node:stream/web`](/modules/node-stream-web/)                   | Yes             | Yes               | WHATWG streams                                                                |
| [`node:string_decoder`](/modules/node-string-decoder/)           | Yes             | Yes               | String decoding                                                               |
| [`node:sys`](/modules/node-sys/)                                 | Yes             | Yes               | Deprecated alias for `node:util`                                              |
| [`node:test`](/modules/node-test/)                               | Yes             | Yes               | Test registration, hooks, subtests, and mocking (integrated into CLI `test`)  |
| [`node:test/reporters`](/modules/node-test-reporters/)           | Yes             | Yes               | Async-generator `tap`, `spec`, `dot`, `junit`, `lcov` reporters               |
| [`node:timers`](/modules/node-timers/)                           | Yes             | Yes               | Lite requires `timers`                                                        |
| [`node:timers/promises`](/modules/node-timers-promises/)         | Yes             | Yes               | Lite requires `timers`                                                        |
| [`node:tls`](/modules/node-tls/)                                 | Yes             | Yes               | TLS sockets (`rustls` on both native engines)                                 |
| [`node:tty`](/modules/node-tty/)                                 | Yes             | `isatty` + `WriteStream` | `ReadStream` V8-only                                                   |
| [`node:url`](/modules/node-url/)                                 | Yes             | Yes               | URLs, Rust `idna` domain conversion, `urlToHttpOptions`                       |
| [`node:util`](/modules/node-util/)                               | Yes             | Yes               | `aborted(signal, resource)`, linear `parseEnv`, formatting and helpers        |
| [`node:util/types`](/modules/node-util-types/)                   | Yes             | Yes               | Type predicates                                                               |
| [`node:v8`](/modules/node-v8/)                                   | Yes             | Yes               | `serialize`/`deserialize`, `Serializer`/`Deserializer`, heap statistics       |
| [`node:vm`](/modules/node-vm/)                                   | Main-realm      | Main + Guest      | Bounded QuickJS guest realms (32 max); V8 guest realms throw `ERR_NOT_IMPLEMENTED` |
| [`node:worker_threads`](/modules/node-worker-threads/)           | Yes             | Yes               | OS-thread workers, bounded queues, heap guards, messaging and Lite port transfer |
| [`node:zlib`](/modules/node-zlib/)                               | Yes             | Yes               | Sync, async, streams; gzip/Brotli/Zstd                                        |

Module presence does not mean every Node API is implemented. Follow each reference for supported signatures and errors.

## Not Planned (Out of Scope + VaelJS Alternatives)

Remaining public exclusions are `node:wasi`, `node:inspector`, `node:inspector/promises`, `node:cluster`, `node:domain`, and `node:trace_events`. Use Rust embedding or static diagnostics modules as appropriate.

The 14 private `node:_*` modules remain excluded.
