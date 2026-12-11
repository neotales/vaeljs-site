---
title: "Node.js Compatibility Matrix"
description: VaelJS alpha.14 ships 43 node:* modules on vjs and 36 on native vjs-lite, default Web globals, opt-in Node globals, and measured Top-100/500/1000 npm scorecards.
---

VaelJS provides an **opt-outable automation and npm interoperability layer**, not a drop-in Node.js clone. This reference describes **`v0.0.0-alpha.14`**. All `node:*` modules are native-only; none ship in the browser Wasm playground.

## Opt-In Node Globals

**Web/WinterCG globals are enabled by default on both native engines.** `--node-globals`, `VAELJS_NODE_GLOBALS=1`, or `RuntimeOptions::with_node_globals(true)` adds only **`global`, `process`, `Buffer`, `setImmediate`, and `clearImmediate`**. Those five are off by default. `--no-node-globals` overrides the environment without removing Web globals. `--no-node-compat` suppresses both layers and all `node:*` modules; combining it with `--node-globals` is a startup error.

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

The existing Wasm playground artifact stays at **32 `vael:*` modules**, with no `node:*` modules. Its global surface is not expanded by this native release.

`globalThis.Deno` and `globalThis.__bootstrap` remain hidden on V8; private engine ops are not public APIs.

## Summary Across 72 Node.js 22/24 Built-in Modules

The audit universe is the 72 Node.js 22/24 built-in specifiers used by the project, including 14 private `node:_*` modules. Post-Node-24 experimental `node:quic` / `node:ffi` are outside this universe.

| Classification                 | Count |      `vjs` | Native `vjs-lite` | `wasm32` |
|--------------------------------|------:|-----------:|------------------:|---------:|
| Shipped                        |    43 |         43 |                36 |        0 |
| Not planned, public            |    15 |          0 |                 0 |        0 |
| Not planned, private internals |    14 |          0 |                 0 |        0 |
| Total audited                  |    72 | 43 shipped |        36 shipped |        0 |

## Architectural Invariants

1. **Canonical specifiers:** User ESM imports use exact `node:*` specifiers unless explicitly mapped. Confined npm CommonJS has its own builtin resolution. `node:*` modules are not part of `Vael.getBuiltInModulesList()`.
2. **Web defaults, Node opt-in:** Web globals are default; only the five Node-specific globals above need `--node-globals`. It never installs global `require`.
3. **Strict user ESM, confined npm CommonJS:** Entry scripts stay ESM-only. CommonJS inside resolved `npm:` graphs is enabled by default; `--no-npm-cjs` rejects it. `createRequire()` is confined to the package graph or an embedder-authorized local root, not arbitrary filesystem loading. Synchronous `require(esm)` cannot synchronously execute an asynchronous module graph.
4. **Native addons and loader hooks are excluded:** `.node`, `node:vm`, and arbitrary `module.register()` hooks are not supported.
5. **Lite profile boundaries remain:** Default QuickJS uses a zero-Tokio `HostReactor`, worker pool, and timer queue. It does not ship the V8 networking modules; worker threads are real OS threads on both engines.
6. **Opt-outable compatibility:** `node-compat` is default-on on native builds; `--no-node-compat` disables it per invocation. HTTP/2 additionally uses the default-on `node-http2` feature on `vjs`.

## Top-100 npm Compatibility Scorecard (`v0.0.0-alpha.14`)

The Wave-2 sweep ran on Linux with `--release` binaries at source commit `1a32552` before the release tag. The curated Top-100 suite uses behavioural smokes. The objective Top-500/1000 suites use import-and-use checks. These are manual measurements, **not push or release gates**, and do not imply complete application compatibility.

| Mode                |                `vjs` |         `vjs-lite` |
|---------------------|---------------------:|-------------------:|
| Default Web globals |       89/100 (89.0%) |     79/100 (79.0%) |
| `--node-globals`    | **100/100 (100.0%)** | **90/100 (90.0%)** |

## Top-500 npm Compatibility Scorecard (`v0.0.0-alpha.14`)

| Mode                                                    |               `vjs` |          `vjs-lite` |
|---------------------------------------------------------|--------------------:|--------------------:|
| Default Web globals                                     |     414/500 (82.8%) |     398/500 (79.6%) |
| `--node-globals`                                        | **441/500 (88.2%)** | **425/500 (85.0%)** |
| 27-package peer probe, peers declared, `--node-globals` |               22/27 |               22/27 |

The five remaining peer-probe misses are three graphs exceeding the 64 MiB remote graph budget, one native addon, and one TypeScript-preview API mismatch (passing with TypeScript pinned to `^5.7.0`).

## Top-1000 npm Compatibility Scorecard (`v0.0.0-alpha.14`)

| Mode                |                `vjs` |           `vjs-lite` |
|---------------------|---------------------:|---------------------:|
| Default Web globals |     811/1000 (81.1%) |     783/1000 (78.3%) |
| `--node-globals`    | **846/1000 (84.6%)** | **820/1000 (82.0%)** |

All **154** non-passing entries on `vjs --node-globals` were classified:

| Boundary / policy / packaging category                                           |   Count |
|----------------------------------------------------------------------------------|--------:|
| Undeclared peers in the single-package workspace                                 |      92 |
| Types-only, no root export, empty exports, or intentional root throw             |      27 |
| Native `.node` addons                                                            |      13 |
| Wrong-libc (`musl`) binaries on the glibc host                                   |       5 |
| Confined virtual `npm://` filesystem joins (`__dirname` / `import.meta.dirname`) |       5 |
| `node:vm` / `module.register()` (not planned)                                    |       4 |
| Upstream undeclared dependencies                                                 |       3 |
| MD5 / SHA-1 security policy                                                      |       2 |
| 16 MiB tarball cap                                                               |       2 |
| Root JSON requiring `with { type: "json" }`                                      |       1 |
| **Total non-passing**                                                            | **154** |
| **Actionable runtime / resolver bugs in this measured set**                      |   **0** |

Excluding those 154 entries gives **846/846 applicable packages passing**, but **846/1000 (84.6%) raw** is the comparable headline. This classification is not a claim of bug-free runtime behaviour beyond the sweep.

Lite has **26** additional misses: **23** depend on V8-only networking, **1** probes TTY/stdout differently, and **2** probe `WebAssembly` / engine intrinsics. No package in this sweep passed on Lite and failed on V8.

## Live Node.js & WPT Conformance Scorecard

The upstream Node adapter (`eng/node-compat/adapt.mjs`, `tests/node_compat/`) records **32/32 passing and zero stale skips on both engines** after the Wave-2 promotions. This replaces the older 16-pass/23-skip snapshot; it is a selected upstream corpus, not the entire Node test suite. Pinned sources and policy divergences live in [`tests/node_compat/`](https://github.com/neotales/vaeljs/tree/v0.0.0-alpha.14/tests/node_compat).

## Shipped `node:*` Modules in `v0.0.0-alpha.14` (43 `vjs` / 36 `vjs-lite`; 0 `wasm32`)

| Module                                                           | `vjs`  | Native `vjs-lite` | Scope / limits                                                                |
|------------------------------------------------------------------|--------|-------------------|-------------------------------------------------------------------------------|
| [`node:assert`](/modules/node-assert/)                           | Yes    | Yes               | Assertions                                                                    |
| [`node:assert/strict`](/modules/node-assert-strict/)             | Yes    | Yes               | Strict assertions                                                             |
| [`node:async_hooks`](/modules/node-async-hooks/)                 | Yes    | Yes               | Async context; hook callbacks are validated no-ops                            |
| [`node:buffer`](/modules/node-buffer/)                           | Yes    | Yes               | `Buffer`, `SlowBuffer`; global `Buffer` opt-in                                |
| [`node:child_process`](/modules/node-child-process/)             | Yes    | Yes               | Argv-only process APIs; `exec` / `execSync` throw `ERR_UNSUPPORTED`           |
| [`node:console`](/modules/node-console/)                         | Yes    | Yes               | Console adapter                                                               |
| [`node:constants`](/modules/node-constants/)                     | Yes    | Yes               | Merged constants; frozen prototype                                            |
| [`node:crypto`](/modules/node-crypto/)                           | Yes    | Yes               | Sync, callback async, WebCrypto; weak hashes rejected                         |
| [`node:diagnostics_channel`](/modules/node-diagnostics-channel/) | Yes    | Yes               | Diagnostics pub/sub                                                           |
| [`node:dns`](/modules/node-dns/)                                 | Yes    | No                | DNS                                                                           |
| [`node:dns/promises`](/modules/node-dns-promises/)               | Yes    | No                | Promise DNS                                                                   |
| [`node:events`](/modules/node-events/)                           | Yes    | Yes               | EventEmitter                                                                  |
| [`node:fs`](/modules/node-fs/)                                   | Yes    | Yes               | Sync, callback, promises; frozen constants prototype                          |
| [`node:fs/promises`](/modules/node-fs-promises/)                 | Yes    | Yes               | Promise filesystem                                                            |
| [`node:http`](/modules/node-http/)                               | Yes    | No                | HTTP/1.1 client/server                                                        |
| [`node:http2`](/modules/node-http2/)                             | Client | No                | Default-on `node-http2`; no HTTP/2 server                                     |
| [`node:https`](/modules/node-https/)                             | Yes    | No                | HTTPS client/server                                                           |
| [`node:module`](/modules/node-module/)                           | Yes    | Yes               | `Module`, confined `createRequire`; inert extensions/find-path compatibility  |
| [`node:net`](/modules/node-net/)                                 | Yes    | No                | TCP / Unix sockets                                                            |
| [`node:os`](/modules/node-os/)                                   | Yes    | Yes               | OS probes                                                                     |
| [`node:path`](/modules/node-path/)                               | Yes    | Yes               | Host path dialect                                                             |
| [`node:path/posix`](/modules/node-path-posix/)                   | Yes    | Yes               | POSIX paths                                                                   |
| [`node:path/win32`](/modules/node-path-win32/)                   | Yes    | Yes               | Win32 paths                                                                   |
| [`node:perf_hooks`](/modules/node-perf-hooks/)                   | Yes    | Subset            | Event-loop-delay monitoring V8-only                                           |
| [`node:process`](/modules/node-process/)                         | Yes    | Yes               | Warnings, source-map state; global `process` opt-in                           |
| [`node:querystring`](/modules/node-querystring/)                 | Yes    | Yes               | Query strings                                                                 |
| [`node:readline`](/modules/node-readline/)                       | Yes    | Yes               | Line input                                                                    |
| [`node:readline/promises`](/modules/node-readline-promises/)     | Yes    | Yes               | Promise line input                                                            |
| [`node:stream`](/modules/node-stream/)                           | Yes    | Yes               | Node streams                                                                  |
| [`node:stream/consumers`](/modules/node-stream-consumers/)       | Yes    | Yes               | Body consumers                                                                |
| [`node:stream/promises`](/modules/node-stream-promises/)         | Yes    | Yes               | Promise streams                                                               |
| [`node:stream/web`](/modules/node-stream-web/)                   | Yes    | Yes               | WHATWG streams                                                                |
| [`node:string_decoder`](/modules/node-string-decoder/)           | Yes    | Yes               | String decoding                                                               |
| [`node:timers`](/modules/node-timers/)                           | Yes    | Yes               | Lite requires `timers`                                                        |
| [`node:timers/promises`](/modules/node-timers-promises/)         | Yes    | Yes               | Lite requires `timers`                                                        |
| [`node:tls`](/modules/node-tls/)                                 | Yes    | No                | TLS sockets                                                                   |
| [`node:tty`](/modules/node-tty/)                                 | Yes    | `isatty`          | Stream classes V8-only                                                        |
| [`node:url`](/modules/node-url/)                                 | Yes    | Yes               | URLs, Rust `idna` domain conversion, `urlToHttpOptions`                       |
| [`node:util`](/modules/node-util/)                               | Yes    | Yes               | `aborted(signal, resource)`, linear `parseEnv`, formatting and helpers        |
| [`node:util/types`](/modules/node-util-types/)                   | Yes    | Yes               | Type predicates                                                               |
| [`node:v8`](/modules/node-v8/)                                   | Subset | Subset            | Runtime heap counters; serialization `writeValue` / `readValue` unimplemented |
| [`node:worker_threads`](/modules/node-worker-threads/)           | Yes    | Yes               | OS-thread workers, bounded queues, messaging and port transfer                |
| [`node:zlib`](/modules/node-zlib/)                               | Yes    | Yes               | Sync, async, streams; gzip/Brotli/Zstd                                        |

Module presence does not mean every Node API is implemented. Follow each reference for supported signatures and errors.

## Not Planned (Out of Scope + VaelJS Alternatives)

Public exclusions are `node:sqlite`, `node:test`, `node:test/reporters`, `node:sea`, `node:wasi`, `node:inspector`, `node:inspector/promises`, `node:vm`, `node:repl`, `node:cluster`, `node:dgram`, `node:domain`, `node:punycode`, `node:sys`, and `node:trace_events`. Use [`vael:db`](/modules/vael-db/), [`vael:test`](/modules/vael-test/), static modules, Rust embedding, or diagnostics modules as appropriate.

The 14 private `node:_*` modules remain excluded. Experimental post-Node-24 `node:quic` / `node:ffi` are not planned. **`node:http2` clients and `node:worker_threads` are shipped**, not future work.
