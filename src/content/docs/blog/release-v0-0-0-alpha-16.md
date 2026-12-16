---
title: VaelJS v0.0.0-alpha.16 — 50 V8 / 49 Lite node:* modules, HTTP/2 servers, Lite zero-Tokio networking, and QuickJS TLA fixes
date: 2026-12-12
authors:
  - neotales
tags:
  - release
  - node-compat
  - quickjs
  - wasm
excerpt: "VaelJS v0.0.0-alpha.16 expands node:* parity to 50 V8 and 49 Lite modules, adds V8 node:http2 servers and Lite zero-Tokio networking, ships confined node:vm, node:dgram, node:test, and V8 node:sqlite, switches Lite to vaeljs-rquickjs-core@0.0.0-alpha.0, and rebuilds the Wasm playground."
---

**VaelJS `v0.0.0-alpha.16` is live.** Native `vjs` now ships **119 default built-in modules** (**122 total**: 69 default + 3 opt-in `vael:*` messaging modules + **50 `node:*`** modules), and native `vjs-lite` jumps to **113 default built-in modules** (**64 `vael:*`** + **49 `node:*`**; 111 without `timers`, plus opt-in `vael:db`). The [Wasm playground](/playground/) has also been rebuilt from `vaeljs-playground-wasm` (`0.0.0-alpha.16`, powered by `vaeljs-rquickjs-core@0.0.0-alpha.0`) with **32 `vael:*` modules**.

## Breaking and Behavior Changes

- **Rust source-compatibility (`vaeljs-core`, `vaeljs-lite-core`):** Publicly re-exported `TestReport` gained `pub skipped: u32` (counting skipped, filtered, or todo managed [`node:test`](/modules/node-test/) cases). Exhaustive struct literals and pattern matches on `TestReport` must initialize `skipped: 0` (or use `..Default::default()`) and match with `..`.
- **`--no-node-compat` keeps native Web globals:** Disabling Node compatibility no longer suppresses native `TextEncoder`, `TextDecoder`, or the WebCrypto subset (`crypto`, `Crypto`, `SubtleCrypto`, `CryptoKey` — random values, UUIDs, SHA-2 digests, and raw HMAC import, sign, and verify). QuickJS requires `vael-crypto` or `node-compat` for WebCrypto. Scripts that polyfill these globals when absent should guard polyfills with feature checks.
- **Default Lite enables `vael:stdio` and zero-Tokio Node networking:** Default `vjs-lite` and `vaeljs-lite-core` builds now enable [`vael:stdio`](/modules/vael-stdio/) (`vael-stdio`) and native `node:net`, `node:tls`, `node:dns`, `node:dns/promises`, `node:http`, `node:https`, and `node:dgram` (plus exports-only `node:http2`). Use `--no-default-features` or `virtual-fs` when embedding minimal surfaces.
- **Literal trailing CLI arguments & `tasks run` alias:** Arguments after a script path or task name are forwarded literally (`process.argv` / `vael:os/proc` for scripts; appended to the final task command) instead of being parsed as CLI flags, and `vjs tasks run <task>` / `vjs-lite tasks run <task>` acts as an optional alias when no file or task named `run` exists.
- **Separate SSH stderr capture (`vael:ssh`):** `SshConnection.exec()` and `execSync()` now capture remote stderr into `result.stderr` (up to `MAX_OUTPUT_BYTES` = 8 MiB per stream, failing and closing the connection if either stream exceeds the cap) rather than discarding stderr, alongside new `.text()` and `.stderrText()` helpers.
- **Project compatibility precedence (`vael.jsonc` / `vael.json`):** Per-manifest and workspace-member `compat` (`nodeCompat`, `nodeGlobals`, `npmCjs`) defaults are overridden by `VAELJS_NODE_GLOBALS` and CLI flags (`--node-globals`, `--no-node-globals`, `--no-node-compat`, `--no-npm-cjs`); `--no-config` skips manifest discovery.

## `node:*` Parity Expansion (50 V8 / 49 Lite)

- **V8 `node:http2` server (`vaeljs-core`, `node-http2`):** [`node:http2`](/modules/node-http2/) now supports HTTP/2 servers over TCP and TLS with ALPN negotiation, `allowHTTP1` fallback to the HTTPS parser, bounded HTTP/1 buffering, framing checks, and stream backpressure/close handling.
- **Lite zero-Tokio Node networking (`vaeljs-lite-core`, `node-compat`):** Native [`node:net`](/modules/node-net/), [`node:tls`](/modules/node-tls/) (`rustls`), [`node:dns`](/modules/node-dns/), [`node:dns/promises`](/modules/node-dns-promises/), [`node:http`](/modules/node-http/), and [`node:https`](/modules/node-https/) now run on `vjs-lite` over `HostReactor` with zero Tokio. `node:http2` exposes settings and module exports on Lite without wire transport (transport entry points fail with `ERR_NOT_IMPLEMENTED`).
- **UDP sockets ([`node:dgram`](/modules/node-dgram/)):** IPv4/IPv6 UDP sockets across V8 (cancellable Tokio readiness) and zero-Tokio Lite (`HostReactor`).
- **Confined [`node:vm`](/modules/node-vm/):** Main-realm `Script`, `runInThisContext`, and `compileFunction` on V8 and QuickJS, plus bounded QuickJS guest realms (`createContext`, `runInContext`, `runInNewContext`, `DONT_CONTEXTIFY`; up to 32 contexts per runtime, 4,096 bridged keys). V8 guest realms remain unsupported (`ERR_NOT_IMPLEMENTED`); neither engine exposes `node:vm` as a hostile-code security boundary.
- **Test runner, introspection, serialization, and SQLite:** Added [`node:test`](/modules/node-test/) and [`node:test/reporters`](/modules/node-test-reporters/) (TAP/JUnit integrated into CLI `test` runs), [`node:sys`](/modules/node-sys/), [`node:punycode`](/modules/node-punycode/), expanded [`node:v8`](/modules/node-v8/) serialization (`serialize`/`deserialize` and native V8 heap/clone bindings), and V8-only [`node:sqlite`](/modules/node-sqlite/) (behind `vael-db` + `node-compat`, with safe PRAGMA allowlists and bounded statement/row slots).
- **Asymmetric WebCrypto & `node:crypto` parity:** Added asymmetric WebCrypto (`ECDSA`, `Ed25519`, `RSA-PSS`, `RSASSA-PKCS1-v1_5`, `ECDH`, `X25519`) and expanded `KeyObject`, `generateKeyPair`, `sign`, and `verify` across both engines. `vael:crypto`, `node:crypto`, and raw WebCrypto HMAC also accept SHA-1 for RFC 4226/6238 HOTP/TOTP interoperability.
- **`node:fs` descriptor callbacks and runtime parity:** Added `node:fs` `read`, `write`, `close`, `fstat`, `fsync`, `ftruncate`, `truncate`, `symlink`, `readlink`, `chmod`, and `cp` callbacks on both engines (`util.promisify` preserves byte count and original input for `read` and `write`), `node:http` `upgrade` event and socket ownership transfer, `node:tty` `getColorDepth`/`hasColors` plus Lite `tty.WriteStream`, `node:process` branding, and worker heap guard enforcement.

## QuickJS Fork, Standard Library & Tooling

- **QuickJS TLA & RegExp `/v` fixes (`vaeljs-rquickjs-core@0.0.0-alpha.0`):** Switched Lite and the rebuilt [Wasm playground](/playground/) from upstream `rquickjs` to the published `vaeljs-rquickjs-core` (`0.0.0-alpha.0`) and `vaeljs-quickjs-sys` (`0.0.0-alpha.0`) crates to fix top-level await settlement/rejection ordering across module graphs and RegExp `/v` parsing and matching. Streaming `utf-16le` and `utf-16be` `TextDecoder` decoding also avoids emitting lone surrogates across chunk boundaries.
- **Cross-engine [`vael:stdio`](/modules/vael-stdio/):** Synchronous `stdin`, `stdout`, and `stderr` byte streams (plus `RuntimeOptions::with_stdin`) are now enabled by default across both V8 and QuickJS without Tokio, Node, or npm dependencies (absent on `wasm32`).
- **Confined `--local-cjs-root <dir>`:** Opt-in confined `createRequire()` root for local ESM scripts (`vjs`, `vjs-lite`, `RuntimeOptions::with_local_cjs_root`; requires Node compatibility; not inherited by workers or `node:vm`).
- **`vael:ssh` in-memory SFTP:** Added bounded in-memory `conn.sftp.readFile`/`readFileSync`, `readTextFile`/`readTextFileSync`, `writeFile`/`writeFileSync`, and `writeTextFile`/`writeTextFileSync` (default/max 64 MiB, `VAEL_SSH_INVALID_UTF8`) alongside separate `stderr` capture.
- **`Vael.getBuiltInModule("node:*")` & JSR publishing guide:** Added `Vael.getBuiltInModule("node:*")` lookup on both native engines when Node compatibility is enabled, documented in the new [Publishing JSR Packages for VaelJS](/guides/jsr-publishing/) guide.
- **Read-only npm VFS, JSON roots, 128 MiB cold registry budget, and npm lifecycle policy:** Mounted verified `npm:` package contents read-only in `node:fs`, added ESM facade support for CJS-package JSON root entrypoints, gave cold registry fetches a separate 128 MiB body budget, and added `--deny-lifecycle-scripts`, `--allow-scripts`, and `--script-key` Ed25519 verification against detached `vael.scripts.lock` plans (script execution remains disabled and returns unsupported).

## Top-1000 npm Compatibility Scorecard (`v0.0.0-alpha.16`)

Release-binary measurements with `--node-globals`:

| Suite | `vjs` (`--node-globals`) | `vjs-lite` (`--node-globals`) |
| --- | ---: | ---: |
| **Top 100** | **100/100** | **97/100** |
| **Top 500** | **444/500** | **444/500** |
| **Top 1000** | **851/1000** | **849/1000** |

## Release Artifacts

The [GitHub Release](https://github.com/vaelworks/vaeljs/releases/tag/v0.0.0-alpha.16) ships **24 assets and four attestations** (SLSA build provenance, SPDX, and two CycloneDX SBOM attestations). All **15 workspace crates** are published at `0.0.0-alpha.16` on [crates.io](https://crates.io/crates/vaeljs-lite-core). Hosted [`latest.txt`](/latest.txt) names **`v0.0.0-alpha.16`**.

See [Installation](/getting-started/installation/), [vjs vs vjs-lite](/getting-started/vjs-vs-vjs-lite/), and the [Node.js Compatibility Matrix](/architecture/node-compat-matrix/) for complete feature, flag, and embedding details. Public Rust and JavaScript APIs remain unstable.
