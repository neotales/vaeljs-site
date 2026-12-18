---
title: VaelJS v0.0.0-alpha.18 — 54 node:* modules on V8 and Lite, QUIC, zero-Tokio HTTP/2 & SQLite on Lite, FFI, REPL, SEA, and vael:fs renames
date: 2026-12-14
authors:
  - neotales
tags:
  - release
  - node-compat
  - quickjs
  - wasm
excerpt: "VaelJS v0.0.0-alpha.18 supersedes crates-only alpha.17 with the Lite node:http2 teardown fix, bringing both vjs and vjs-lite to 54 node:* modules (including node:quic, Lite zero-Tokio node:http2 and node:sqlite, node:ffi, node:sea, and node:repl), 18 workspace crates, native URL globals, WinterTC \"vael\" npm exports, and vael:fs method renames."
---

**VaelJS `v0.0.0-alpha.18` is live.** Both native engines expand to **54 `node:*` modules**: `vjs` now ships **123 default built-in modules** (**126 total**: 69 default + 3 opt-in `vael:*` messaging modules + **54 `node:*`**), and native `vjs-lite` jumps to **118 default built-in modules** (**64 `vael:*`** + **54 `node:*`**; 116 without `timers`, plus opt-in `vael:db`). The workspace expands to **18 crates** (adding `vaeljs-sqlite`, `vaeljs-ffi`, and `vaeljs-napi`), and the [Wasm playground](/playground/) is rebuilt from `vaeljs-playground-wasm` (`0.0.0-alpha.18`, powered by `vaeljs-rquickjs-core@0.0.0-alpha.0`) with **32 `vael:*` modules**.

:::note[Superseding Crates-Only `v0.0.0-alpha.17`]
`v0.0.0-alpha.18` supersedes [`v0.0.0-alpha.17`](https://github.com/vaelworks/vaeljs/blob/dev/CHANGELOG.md#000-alpha17---2026-12-14) — which published all 18 crates to crates.io without GitHub Release binaries after `macos-amd64` release smoke tests caught a `node:http2` Lite session teardown race. `v0.0.0-alpha.18` delivers the full `alpha.17` feature set and breaking changes together with the Lite HTTP/2 teardown fix (atomic `Driver::finish()` `close_ops` settlement, locked `submit()` state checks, parked waiter drain on `Release`, and guarded JS teardown paths).
:::

## Breaking Change Notice

Review these breaking changes before upgrading from `v0.0.0-alpha.16`:

- **`vael:fs` method and type renames:** [`vael:fs`](/modules/vael-fs/) renames `copy` / `copySync` -> **`cp` / `cpSync`**, `utime` / `utimeSync` -> **`utimes` / `utimesSync`** (including `FsFile.utimes` / `FsFile.utimesSync`), `isdir` / `isdirSync` -> **`isDir` / `isDirSync`**, and `isfile` / `isfileSync` -> **`isFile` / `isFileSync`**. The old method names are removed with no aliases. Parameter shapes are unchanged (`readTextFile` / `writeTextFile` aliases remain), and TypeScript option interfaces are renamed to `CpOptions` and `RmOptions` (with `CopyOptions` and `RemoveOptions` retained as compatibility type aliases).
- **`neotales-* 0.1.x` dependency upgrades:** All 24 `neotales-*` workspace dependencies graduated to `0.1.x` (`neotales-env 0.1.0`, `neotales-resilience 0.1.0`, `neotales-retry 0.1.0`, `neotales-keepass 0.1.0`, `neotales-exec-script 0.1.2`, `neotales-dbapi* 0.1.1`, and siblings):
  - [`vael:os/env`](/modules/vael-os-env/): `EnvDiff.render()` emits updated `unset -v` (POSIX), `set -eg` (Fish), and double-quoted/`hide-env --ignore-errors` (Nushell) syntax and is now fallible (`VAEL_ENV_INVALID_OPTION` on invalid recorded paths or Nushell keys).
  - [`vael:resilience`](/modules/vael-resilience/): `CircuitBreaker` state transitions (`breaker_open`, `breaker_half_open`, `breaker_closed`) and `Policy.hedge` launches emit `ResilienceEvent` with `kind: "transition"`. `retry` / `retrySync` enforce the `fits` gate and stop before scheduling a delay that would finish at or past `budgetMs`.
  - [`vael:keepass`](/modules/vael-keepass/): `verifyTotp()` and `verifyHotp()` throw `VAEL_KEEPASS_INVALID` when decoded secrets are under 16 bytes (128 bits) or window/lookahead parameters exceed bounds; `compatible` save preset uses GZip compression (`AES-KDF`, 600,000 rounds, GZip); tightened `standard` limits apply.
  - **Task runner (`neotales-exec-script 0.1.2`):** Supports `Block` AST (`for` / `while` / `continue`), `$#` argument-count expansion (suppressing trailing append), `$0` = `vrun`, empty-string expansion for unbound positional parameters, expanded `${VAR:=...}` assignments, and fail-closed `PositionalAssignment` for `${1:=...}`.
- **`deno_ast 0.54.0` TypeScript strip diagnostics:** Non-erasable syntax (`enum`, `namespace`, parameter properties, `import =`, `export =`, angle-bracket casts) now reports `[UnsupportedSyntax] Unsupported syntax` alongside the module specifier, and erased `import type` statements retain a trailing `;` on the blanked line.

## `node:*` Parity Across V8 and QuickJS (54 Modules)

- **Transport-only [`node:quic`](/modules/node-quic/) Phase 1 (`node-quic`):** Shared sans-I/O `quinn-proto 0.11.19` engine (`rustls` 0.23 `ring`, RFC 9000/9001/9221) across V8 (`tokio::net::UdpSocket`) and zero-Tokio Lite (`HostReactor` + per-endpoint receiver thread). Exposes `connect`, `listen`, `listEndpoints`, bidirectional/unidirectional streams, RFC 9221 datagrams, ALPN, SNI, fail-closed `rejectUnauthorized`, `reno`/`cubic`/`bbr`, and bounded buffers/caps (`HTTP/3`, QPACK, qlog, and `0-RTT` throw `ERR_NOT_IMPLEMENTED`; omitted on `wasm32`).
- **Real zero-Tokio [`node:http2`](/modules/node-http2/) on `vjs-lite` + V8 parity (`node-http2`):** `vjs-lite` gains a full client and server wire transport powered by zero-Tokio `simoom-h2 0.2.0` (`h2c`, TLS ALPN, `allowHTTP1` fallback, RFC 8441 extended CONNECT, 1xx responses, trailers, custom 8-byte PING payloads, GOAWAY/RST_STREAM, and Rapid Reset defenses), alongside completed V8 parity (`respondWithFile`/`respondWithFD`, extended CONNECT, `additionalHeaders`, `writeContinue`/`writeEarlyHints`, live `.state` snapshots).
- **Complete synchronous [`node:sqlite`](/modules/node-sqlite/) on both engines (`vaeljs-sqlite`, `node-sqlite`):** Moved to the engine-neutral `vaeljs-sqlite` crate (`rusqlite 0.43.0`, zero Tokio), bringing `DatabaseSync`, `StatementSync`, `SQLTagStore`, `backup`, authorizer/defensive controls, UDFs, aggregates, `serialize`/`deserialize`, limits, and all 45 constants to both `vjs` and native `vjs-lite` (extension loading remains disabled).
- **Native C ABI [`node:ffi`](/modules/node-ffi/) (`vaeljs-ffi`, `node-ffi`):** Shared `libloading 0.8.9` + `libffi 5.3.0` backend (`DynamicLibrary`, `dlopen`/`dlclose`/`dlsym`, primitive pointer reads/writes, zero-copy `export*` / `to*`, libffi callbacks) across both native engines, bounded at 64 open libraries, 256 callbacks, and 64 MiB byte transfers (`RuntimeOptions::with_allow_ffi(false)` exposes `ERR_ACCESS_DENIED`; excluded on `wasm32`).
- **[`node:sea`](/modules/node-sea/) and [`node:repl`](/modules/node-repl/):** Added prefix-only `node:sea` (`isSea()`, `getAsset`, `getRawAsset`, `getAssetAsBlob`, `getAssetKeys`, populated via `RuntimeOptions::with_sea_assets`; also available on `wasm32` when `node-compat` is compiled) and `node:repl` (`start`, `REPLServer`, dot commands, `PassThrough` streams, multiline recovery; excluded on `wasm32` alongside `node:vm`).

## Native Addons, Platform URLs & WinterTC `"vael"` Resolution

- **Opt-in V8 `vaeljs-napi` native addons (`--features native-addons`, `vjs --allow-native`):** Experimental V8-only Node-API bridge (`Node-API 1` + selected later APIs) for trusted local `.node` files via `process.dlopen` or confined CommonJS `require('./addon.node')`. Off by default (`vjs-lite` rejects `--allow-native` fail-closed and keeps zero `vaeljs-napi` dependencies). Never enable for untrusted scripts.
- **Native global `URL` and `URLSearchParams` (`web-url`):** Moved WHATWG `URL` and `URLSearchParams` out of `node-compat` into the standalone native Web platform layer so they work under `--no-node-compat`, `--no-default-features`, workers, and `wasm32`, while `node:url` re-exports the exact same realm-local constructors.
- **WinterTC `"vael"` npm conditional `exports` / `imports`:** `package.json` `"exports"` and `#imports` now match `"vael"` ahead of `"node"` / `"import"` / `"default"` (`ACTIVE_CONDITIONS = ["vael", "import", "default"]`, `NODE_IMPORT_CONDITIONS = ["vael", "node", "import", "default"]`, `REQUIRE_CONDITIONS = ["vael", "node", "require", "default"]`), with nested condition recursion and fail-closed `"vael": null`.

## Release Artifacts

The [GitHub Release](https://github.com/vaelworks/vaeljs/releases/tag/v0.0.0-alpha.18) ships **24 assets and four attestations** (SLSA build provenance, SPDX, and two CycloneDX SBOM attestations). All **18 workspace crates** are published at `0.0.0-alpha.18` on [crates.io](https://crates.io/crates/vaeljs-lite-core). Hosted [`latest.txt`](/latest.txt) names **`v0.0.0-alpha.18`**.

See [Installation](/getting-started/installation/), [vjs vs vjs-lite](/getting-started/vjs-vs-vjs-lite/), and the [Node.js Compatibility Matrix](/architecture/node-compat-matrix/) for complete feature, flag, and embedding details. Public Rust and JavaScript APIs remain unstable.
