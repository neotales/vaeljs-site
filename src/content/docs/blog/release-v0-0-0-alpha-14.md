---
title: VaelJS v0.0.0-alpha.14 — default Web globals, HTTP/2 clients, and worker threads
date: 2026-12-11
authors:
  - neotales
tags:
  - release
  - node-compat
  - npm
  - cli
excerpt: "VaelJS v0.0.0-alpha.14 enables Web/WinterCG globals by default, adds node:http2 clients on vjs and real worker threads on both engines, and expands QuickJS parity. Measured npm compatibility reaches 100/100, 441/500, and 846/1000 on vjs --node-globals."
---

Today we are releasing **VaelJS `v0.0.0-alpha.14`**. `vjs` has **115 total modules**, **112 default** (69 `vael:*` + 43 `node:*`, plus 3 opt-in messaging modules). `vjs-lite` has **99 default modules** (63 `vael:*` + 36 `node:*`; 97 without `timers`, plus opt-in database modules). The browser Wasm playground stays at **32 `vael:*` modules**; its runtime artifact has not been rebuilt.

The [GitHub Release](https://github.com/vaelworks/vaeljs/releases/tag/v0.0.0-alpha.14) is live: **24 assets**, SLSA build provenance, SPDX / CycloneDX attestations, and all **15 crates** published at `0.0.0-alpha.14` on [crates.io](https://crates.io/crates/vaeljs-lite-core). Hosted [`latest.txt`](https://vaeljs.com/latest.txt) names **`v0.0.0-alpha.14`**.

## Web globals are now the default

Both native engines now provide streaming WHATWG `fetch` / `Headers` / `Request` / `Response`, WebCrypto (`crypto`, `Crypto`, `SubtleCrypto`, `CryptoKey`), Web Streams, text encoders, `atob` / `btoa`, URLs, `Blob` / `File` / `FormData`, events, abort signals, `DOMException`, `structuredClone`, channel messaging, `queueMicrotask`, timers, and performance APIs without `--node-globals`.

**Global `fetch()` permits private and loopback endpoints.** It follows WHATWG semantics, not the SSRF-hardened defaults of [`vael:fetch`](/modules/vael-fetch/). Keep using `vael:fetch` when those defaults or atomic download/progress methods are required.

Only five Node-specific globals remain opt-in: `global`, `process`, `Buffer`, `setImmediate`, and `clearImmediate`.

```sh
vjs --node-globals app.vts
vjs-lite --node-globals app.vts
VAELJS_NODE_GLOBALS=1 vjs app.vts
```

`--no-node-globals` overrides the environment but leaves Web globals enabled. `--no-node-compat` suppresses both layers and the `node:*` modules. Lite timers require the `timers` feature. See [Globals](/modules/globals/) and [Commands & Flags](/cli/commands/).

## HTTP/2, workers, and QuickJS parity

- [`node:http2`](/modules/node-http2/) adds an HTTP/2 **client** on `vjs`, behind the default-on `node-http2` feature. HTTP/2 servers (`createServer` / `createSecureServer`) are not implemented.
- [`node:worker_threads`](/modules/node-worker-threads/) runs real OS-thread workers on **both engines**, including `Worker`, `MessageChannel`, `MessagePort`, `BroadcastChannel`, `parentPort`, `workerData`, environment data, `receiveMessageOnPort`, and port transfers. Queues and transfer sizes are bounded. `Worker` stays module-only.
- QuickJS gains `Intl.Segmenter` (`intl-segmenter` feature), `WeakRef`, `FinalizationRegistry`, WebCrypto `CryptoKey` / `SubtleCrypto`, and Top-Level Await.
- Lite's declaration profile now includes `node:async_hooks`, `node:readline`, `node:readline/promises`, and `node:worker_threads`, bringing it to **36 `node:*` modules**.

## Expanded APIs and resolver hardening

`node:url` adds pure-Rust `idna` conversion and `urlToHttpOptions`; `node:util` adds `aborted(signal, resource)` and linear `parseEnv`; `node:process` adds warnings and source-map state APIs; `node:buffer` adds `SlowBuffer`. `node:module` exports `Module` with inert `_extensions` / `require.extensions` / `_findPath`, not arbitrary loader hooks. Shell-based `child_process.exec` / `execSync` fail closed with `ERR_UNSUPPORTED`; the constants prototype is frozen.

The npm resolver now breaks source-SCC cycles before Kahn topological peer resolution, retries transitive `npm:` alias peers, memoizes diamonds within a budget, probes `../..` roots, and falls back to single-version metadata for oversized packuments. CJS export discovery and JS/TS structural preflight are bounded; the wrapper uses engine-native zero-argument default parameters.

## Measured startup and compatibility

Lazy module factories and `OnceLock` source caches reduce measured `vjs` cold startup to **27.28 ms**, **3.44× faster** than the earlier **93.91 ms** baseline recorded in the Wave-2 comparison. `vjs-lite` measures **19.88 ms**. These are Linux medians from the tracked [benchmark suite and results](https://github.com/vaelworks/vaeljs/tree/v0.0.0-alpha.14/eng/bench), not cross-machine guarantees. The full run used 20 startup samples, 7 measured samples after 3 warmups, and recorded 40 successful / 8 unsupported workloads with no errors. HTTP/1.1 response framing/coalescing, `TCP_NODELAY`, 32 MiB filesystem preallocation, and `EventEmitter` own-property initialization also changed.

The Wave-2 sweep used Linux `--release` binaries at source commit `1a32552`, before the release tag. Top-100 uses curated behavioural smokes; objective Top-500/1000 use import-and-use checks. These manual scorecards do not gate push or release CI.

| Suite                 | Mode                             |                `vjs` |           `vjs-lite` |
|-----------------------|----------------------------------|---------------------:|---------------------:|
| Top 100               | Default Web globals              |               89/100 |               79/100 |
| Top 100               | `--node-globals`                 | **100/100 (100.0%)** |   **90/100 (90.0%)** |
| Top 500               | Default Web globals              |              414/500 |              398/500 |
| Top 500               | `--node-globals`                 |  **441/500 (88.2%)** |  **425/500 (85.0%)** |
| Top 1000              | Default Web globals              |             811/1000 |             783/1000 |
| Top 1000              | `--node-globals`                 | **846/1000 (84.6%)** | **820/1000 (82.0%)** |
| 27-package peer probe | `--node-globals`, peers declared |                22/27 |                22/27 |

All 154 non-passing Top-1000 entries on `vjs --node-globals` were classified as harness boundaries, unsupported native/engine features, upstream packaging, or deliberate policy limits: **zero actionable runtime or resolver bugs remained in that measured set**. This is not a claim that every npm package or API works. Lite has 26 additional misses: 23 networking-profile boundaries, one TTY probe, and two engine-intrinsic probes. The [compatibility matrix](/architecture/node-compat-matrix/) gives the full taxonomy.

The upstream Node adapter (`eng/node-compat/adapt.mjs`, `tests/node_compat/`) records **32/32 passing, zero stale skips on both engines**.

Install or update using [Installation](/getting-started/installation/), compare [vjs and vjs-lite](/getting-started/vjs-vs-vjs-lite/), or read the [release changelog](https://github.com/vaelworks/vaeljs/blob/v0.0.0-alpha.14/CHANGELOG.md). Public Rust and JavaScript APIs remain unstable.
