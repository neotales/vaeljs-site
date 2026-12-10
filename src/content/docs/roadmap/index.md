---
title: Public Roadmap
description: Transparent release status for VaelJS v0.0.0-alpha.13, the latest published full release, earlier alpha milestones, and gated future work.
---

VaelJS is developed openly with an explicit contract: ship verified features cleanly, document limits honestly, and avoid promising unbuilt integrations before their foundations exist.

:::note[Open Source & Support Policy]
VaelJS is **MIT-licensed and open source**. No paid support tiers are offered right now; community sponsorships and Bitcoin funding options will be considered after a few releases.
:::

## Shipped in `v0.0.0-alpha.13`

`v0.0.0-alpha.13` is the latest published full release (`2026-12-10`) on [GitHub Releases](https://github.com/neotales/vaeljs/releases/tag/v0.0.0-alpha.13) across all 6 prebuilt binary targets (`linux`/`macos`/`windows` × `amd64`/`arm64`) with **24 release assets**, CycloneDX/SPDX SBOMs, SLSA build provenance, and all **15/15** workspace crates (`0.0.0-alpha.13`) on [crates.io](https://crates.io/crates/vaeljs-lite-core). Hosted `latest.txt` names this tag.

| Area | What Shipped in `v0.0.0-alpha.13` |
| --- | --- |
| **Opt-in `--node-globals`** | 39 Node globals (`process`, `Buffer`, `URL`, `crypto`, WHATWG streams, `structuredClone`, …) installed only on request; `VAELJS_NODE_GLOBALS`, `--no-node-globals`, and `RuntimeOptions::with_node_globals`. Default off. |
| **ES2025 import attributes** | `import ... with { type: "json" | "text" | "bytes" }` for local, `npm:`, remote/locked, and `virtual-fs` modules on V8 and QuickJS, 16 MiB cap, fail-closed validation. |
| **CJS / ESM interop** | Confined synchronous `require(esm)`, outer-closure CJS wrapper, callable builtin `require` shapes, `NODE_IMPORT_CONDITIONS`, `npm://` `fileURLToPath` / `createRequire`, and a QuickJS `Error.prepareStackTrace` / `CallSite` shim. |
| **`node:*` API growth** | `node:constants`, `node:v8`, Zstd in `node:zlib`, `crypto.KeyObject` / `create*Key`, exported `fs.Dirent` + `rmdir`, V8 `async_hooks.createHook`. Module counts: **41 `vjs` / 32 `vjs-lite`**. |
| **Resolver & cache** | Abbreviated packuments, pre-download `optionalDependencies` platform filtering, path/tar normalization, native and nested `node_modules/` skips, `npm:` alias dependencies, and batched CAS durability. |
| **Scorecards** | Top-100 **`91/100` `vjs` / `83/100` `vjs-lite`** with `--node-globals` (from `64/63`). Top-500 **`425/500`** (`94.7%` strict-applicable) / **`403/500`** (`89.8%`). Zero timeouts across 2,400 runs. |
| **CLI UX** | `vael.json` discovery, strict `--config` allow-list, `package.json` `"scripts"` task fallback, and bare `npm:` names in `vjs add`. |
| **Module counts** | `vjs` **113** (110 default: 69 `vael:*` + 41 `node:*`, plus 3 opt-in messaging). `vjs-lite` **95 default** (63 `vael:*` + 32 `node:*`). `wasm32` stays at **32** `vael:*`. |

## Shipped in `v0.0.0-alpha.12`

`v0.0.0-alpha.12` shipped on [GitHub Releases](https://github.com/neotales/vaeljs/releases/tag/v0.0.0-alpha.12) across all 6 prebuilt binary targets (`linux`/`macos`/`windows` × `amd64`/`arm64`) with **24 release assets**, CycloneDX/SPDX SBOMs, SLSA build provenance, and all **15/15** workspace crates (`0.0.0-alpha.12`) on [crates.io](https://crates.io/crates/vaeljs-lite-core). Module counts are unchanged from `v0.0.0-alpha.11`. Hosted `latest.txt` names this tag.

| Area | What Shipped in `v0.0.0-alpha.12` |
| --- | --- |
| **Confined `npm:` CommonJS** | On by default inside a resolved `npm:` package on `vjs` and `vjs-lite`. User scripts stay strict ESM. `--no-npm-cjs` keeps `npm:` ESM and rejects CommonJS package files. |
| **Top-100 npm scorecard** | Manual harness: **`64/100` (`64%`) on `vjs`**, **`63/100` (`63%`) on `vjs-lite`**, up from **`37%` / `36%`**. Not a push or release gate. |
| **`node:*` Phases 1–3C** | Same 39 / 30 specifiers. Adds `child_process.spawn`, callback `fs`, streaming `zlib` plus brotli `9.1.5`, legacy `url`, `util.debuglog`, callable `Buffer`, `os.userInfo` / `networkInterfaces`, and V8 `AsyncLocalStorage` propagation. |
| **`vjs add` / `vjs install`** | `npm:`, `jsr:` `moduleGraph2`, and gated `github:` / `gh:` packages. `vael.lock` v2. One lockfile per `vael.jsonc` workspace. Zero `node_modules`. Zero lifecycle scripts. |
| **Tasks and CLI** | `vael.jsonc` `"tasks"`, `vjs tasks`, top-level shorthand via `neotales-exec-script 0.0.0-alpha.6`, `-e` / `--eval`, inline `KEY=VALUE`, concise `--help`. |
| **Installers** | `install.sh` (Linux, macOS, Windows Git Bash / MSYS2 / Cygwin) and `install.ps1` (Windows PowerShell 5.1 / 7+, Linux / macOS `pwsh` 7+). |
| **Dependencies** | `neotales-dbapi*` / `neotales-migration*` `0.0.0-alpha.4`. `neotales-exec` / `neotales-exec-script` `0.0.0-alpha.6`. Tag-driven `@neotales/types-vaeljs` npm workflow removed until npm setup exists. |
| **Module counts** | `vjs` **111** (108 default). `vjs-lite` **93 default**. `wasm32` stays at **32** `vael:*`. |

## Shipped in `v0.0.0-alpha.11`

`v0.0.0-alpha.11` shipped on [GitHub Releases](https://github.com/neotales/vaeljs/releases/tag/v0.0.0-alpha.11) across all 6 prebuilt binary targets (`linux`/`macos`/`windows` × `amd64`/`arm64`) with **24 release assets**, CycloneDX/SPDX SBOMs, SLSA build provenance, and all **15/15 workspace crates** (`0.0.0-alpha.11`) on [crates.io](https://crates.io/crates/vaeljs-lite-core). It supersedes the partial `v0.0.0-alpha.10` crates.io publish (crates 1–11 published; crate #12 `vaeljs-lite-core` failed tarball verification on a cross-crate `include_str!`; the GitHub Release was cancelled). There are no public API changes from that cancelled tag. The tag-triggered `@neotales/types-vaeljs` npm workflow was later removed.

| Area | What Shipped in `v0.0.0-alpha.11` (Superseding Partial `v0.0.0-alpha.10`) |
| --- | --- |
| **Packaging** | Shared `vael:keepass` JS facade moved into `vaeljs-std` so `vaeljs-lite-core` packages standalone. `eng/package-preflight.py` rejects cross-crate `include_str!` / `include_bytes!` escapes. |
| **`vael:keepass`** | Native KDBX 3/4 vaults on `vjs` and `vjs-lite` (`neotales-keepass 0.0.0-alpha.6`). New databases write KDBX 4.1 / Argon2id / AES-256-CBC / GZip. Secrets stay behind explicit `reveal*`. File writes are symlink-safe and `0o600`. Absent on `wasm32`. |
| **Post-Quantum `vael:age` & `vael:ssh`** | Breaking default: `generateIdentity()` returns ML-KEM-768+X25519 (`age1pq1...`); `{ algorithm: "x25519" }` restores the legacy pair. `inspect()` plus 147/147 C2SP/CCTV vectors (17 PQ hybrid). `vael:ssh` pins OpenSSH 10.6 composite ML-DSA host keys by wire blob (`neotales-ssh 0.0.0-alpha.5`, `neotales-x509 0.0.0-alpha.6`). |
| **`.vjs` / `.vts`** | First-class ESM extensions across `vjs`, `vjs-lite`, `vjs lsp`, `vael.jsonc`, `npm:`, and Wasm. `.d.vts` is rejected. |
| **Dependency stack** | `neotales-dbapi*` / `neotales-migration*` `0.0.0-alpha.3`; `neotales-resilience` / `neotales-retry` `0.0.0-alpha.2`. |
| **Playground docs viewer** | In-browser API viewer on [`/playground/`](/playground/) over the 32 Wasm `vael:*` modules. `vael:keepass` stays native-only. |
| **Module counts** | `vjs` **111** (108 default: 69 `vael:*` + 39 `node:*`, plus 3 opt-in messaging). `vjs-lite` **93 default** (63 `vael:*` + 30 `node:*`). `wasm32` stays at **32** `vael:*`. |

## Shipped in `v0.0.0-alpha.9`

`v0.0.0-alpha.9` shipped on [GitHub Releases](https://github.com/neotales/vaeljs/releases/tag/v0.0.0-alpha.9) across all 6 prebuilt binary targets (`linux`/`macos`/`windows` × `amd64`/`arm64`) with **24 release assets**, CycloneDX/SPDX SBOMs, SLSA build provenance + SPDX + both CycloneDX attestations, all **15/15 workspace crates** (`0.0.0-alpha.9`) on [crates.io](https://crates.io/crates/vaeljs-lite-core), and the **`@neotales/types-vaeljs`** ESM npm types package. It supersedes `v0.0.0-alpha.8` — which published all 15/15 workspace crates (`0.0.0-alpha.8`) to `crates.io` before `actions/attest@v4.2.2` rejected `cargo-cyclonedx` CycloneDX JSON missing `serialNumber` under `SOURCE_DATE_EPOCH` — adding deterministic RFC 4122 UUIDv5 `serialNumber` injection and strict CycloneDX/SPDX schema assertions alongside **+30 `vael:*` modules** across both `vjs` (**110 modules**: `68` default + `3` opt-in `vael:*` + `39` `node:*`) and `vjs-lite` (**92 default modules**: `62` `vael:*` + `30` `node:*`), expanding the Wasm Playground (`wasm32-unknown-unknown`) to **32 `vael:*` modules** across **8 curated presets**, adding complete `@throws` + `VAEL_*` JSDoc error coverage and 4 new parser fuzz harnesses, and achieving `0` open CodeQL/Dependabot alerts (`serde_json 1.0.157`):

| Area | What Shipped in `v0.0.0-alpha.9` (Superseding `v0.0.0-alpha.8` Crates-Only Release) |
| --- | --- |
| **Release Pipeline (CycloneDX `serialNumber` Attestation Fix)** | Adds deterministic RFC 4122 UUIDv5 `serialNumber` injection (fixing `actions/attest@v4.2.2` rejecting `cargo-cyclonedx` JSON missing `serialNumber` under `SOURCE_DATE_EPOCH`) and strict CycloneDX/SPDX schema assertions so all **24 release assets**, SLSA provenance + SPDX + both CycloneDX attestations, and **15/15** `crates.io` crates match at `0.0.0-alpha.9`. |
| **`vael:env` & `vael:dotenv`** | Pure-Rust [`vael:env`](/modules/vael-env/) (`neotales-env`) and [`vael:dotenv`](/modules/vael-dotenv/) (`neotales-dotenv`) across `vjs`, `vjs-lite`, and `wasm32` (`MemoryEnvStore` with `$(cmd)` rejected fail-closed in Wasm). |
| **Pure-Constant `vael:os` & Uniform Native `vael:os/*`** | Breaking alpha cleanup redefining [`vael:os`](/modules/vael-os/) as 12 pure compile-time constants (`platform`, `arch`, `WINDOWS`, `LINUX`, `DARWIN`, `FREEBSD`, `UNIX`, `EOL`, `PATH_SEP`, `DIR_SEP`, `DEV_NULL`, `EXE_EXT`; 100% `wasm32`-safe) and moving `release()` to [`vael:os/release`](/modules/vael-os-release/), alongside [`vael:os/user`](/modules/vael-os-user/), [`vael:os/signals`](/modules/vael-os-signals/), [`vael:os/sysinfo`](/modules/vael-os-sysinfo/), [`vael:os/proc`](/modules/vael-os-proc/), and cross-platform facades [`vael:os/service`](/modules/vael-os-service/) and [`vael:os/keyring`](/modules/vael-os-keyring/). |
| **20 OS-Native Platform Modules** | Importable cross-platform with `isAvailable()` & `VAEL_UNSUPPORTED_PLATFORM`: `vael:win32/{accounts,cred,env,pe,registry,scheduler,service,shortcut}` (8), `vael:unix/{rlimit,signals,user}` (3), `vael:linux/{keyring,libsecret,mounts,systemd}` (4; lazy `dlopen("libsecret-1.so.0")`, kernel `keyctl`, pure-Rust `sd_notify`), `vael:darwin/{keychain,plist,launchd}` (3), and `vael:freebsd/{jails,rc}` (2). Pure-Rust [`vael:win32/pe`](/modules/vael-win32-pe/) (`parseVersionInfo`) and [`vael:darwin/plist`](/modules/vael-darwin-plist/) (XML + `bplist00`) work cross-OS and on `wasm32`. |
| **`vael:html` (HTML5 DOM Parser)** | Synchronous pure-Rust `dom_query` [`vael:html`](/modules/vael-html/) across `vjs`, `vjs-lite`, and `wasm32` with CSS selector queries, DOM mutations, `resolveUrl()`, `ownText`, and `Symbol.dispose`. |
| **`@neotales/types-vaeljs`, Error Docs, Fuzzing & Security** | Published `@neotales/types-vaeljs` ESM npm types package (ambient, conflict-free `./vael/modules`, per-module `.d.ts`), complete `@throws` + `VAEL_*` JSDoc error-code coverage rendered in Exceptions blocks, 4 new deterministic parser fuzz harnesses (`fuzz_win32_pe`, `fuzz_darwin_plist`, `fuzz_linux_mounts`, `fuzz_html`), `0` open CodeQL/Dependabot alerts (`serde_json 1.0.157`), and CI/release Waves A–C speedups. |

## Earlier Alpha Releases (`v0.0.0-alpha.0`–`v0.0.0-alpha.7`)

### Shipped in `v0.0.0-alpha.7`

`v0.0.0-alpha.7` shipped on [GitHub Releases](https://github.com/neotales/vaeljs/releases/tag/v0.0.0-alpha.7) across all 6 prebuilt binary targets (`linux`/`macos`/`windows` × `amd64`/`arm64`) with **24 release assets**, CycloneDX/SPDX SBOMs, SLSA build provenance, and all **15/15 workspace crates** (`0.0.0-alpha.7`) on [crates.io](https://crates.io/crates/vaeljs-lite-core). It supersedes `v0.0.0-alpha.6` — which published all 15/15 workspace crates (`0.0.0-alpha.6`) to `crates.io` before hitting an isolated Lite CycloneDX SBOM bug in `.github/workflows/release.yml` — delivering the workflow fix alongside the shared Embedder Host Plugin API, unified zero-Tokio `HostReactor` async parity on `vjs-lite`, opt-in `tokio-reactor` / `vael-db*` on `vaeljs-lite-core` / `vjs-lite`, 100% JSDoc `@example` coverage, and explicit `wasm32` compatibility matrices:

| Area | What Shipped in `v0.0.0-alpha.7` (Superseding `v0.0.0-alpha.6` Crates-Only Release) |
| --- | --- |
| **Release Pipeline (`.github/workflows/release.yml` SBOM Fix)** | Fixes the isolated `vjs-lite` CycloneDX SBOM generation bug that blocked GitHub Release asset publication on `v0.0.0-alpha.6`, shipping full **24 release assets** (20 binary archives, 3 SBOMs, `SHA256SUMS.txt`), SLSA build provenance, SPDX SBOM attestations, and **15/15** `crates.io` packages at `0.0.0-alpha.7`. |
| **Shared Embedder Host Plugin API** | Engine-neutral `HostModule`, `HostValue`, `HostBigInt`, `HostError`, `HostCallContext`, `HostMarshalLimits`, and `JsFunctionHandle` (`vaeljs_module_policy::host`) implemented identically in `vaeljs-core` (V8) and `vaeljs-lite-core` (QuickJS), with isolated `"vael-host-native:<specifier>"` bridges, `allow_override_builtin(true)`, multi-turn sessions (`load_file`/`load_source`/`call_function`/`call_export`/`release_function`), unified `Arc<Mutex<W>>` `with_stdout`/`with_stderr`/`with_force_tty`, non-aborting `with_memory_limit`, and standalone `examples/embed-v8/` & `examples/embed-lite-tokio/`. |
| **VaelJS Lite Async Parity (`62` Default Modules)** | Unified zero-Tokio `HostReactor` + `WorkerPool` + `TimerQueue` expands default `vjs-lite` to **62 modules (`32 vael:*` + `30 node:*`)** — adding async parity across `vael:fetch`, `vael:ssh`, `vael:archive`, `vael:crypto`, `vael:exec` + `ChildProcess`, `vael:test { timeout }`, `node:timers`, `node:timers/promises`, `node:fs/promises`, async `node:zlib`, async `node:crypto`, and `node:child_process.execFile`. |
| **Opt-In `tokio-reactor` & `vael:db*` on `vaeljs-lite-core`** | Off-by-default Cargo features (`tokio-reactor`, `RuntimeOptions::with_tokio_handle`, `vael-db`..`vael-db-all`) unlock `vael:db` & `vael:db/migrate` on `vaeljs-lite-core` / source-built `vjs-lite` while keeping default `vjs-lite` zero-Tokio and compiling out cleanly on `wasm32`. |
| **100% JSDoc `@example` & Wasm Matrix** | Added TypeScript `@example` blocks across every exported function, method, constructor, and namespace callable in `vaeljs-dts`, plus explicit `wasm32-unknown-unknown` compatibility matrices across [`EMBEDDING.md`](https://github.com/neotales/vaeljs/blob/dev/EMBEDDING.md) and the [Embedding Guide](/guides/embedding-vaeljs-lite/). |

## Earlier Alpha Milestones (`v0.0.0-alpha.0`–`v0.0.0-alpha.5`)

### Shipped in `v0.0.0-alpha.5`

`v0.0.0-alpha.5` shipped on [GitHub Releases](https://github.com/neotales/vaeljs/releases/tag/v0.0.0-alpha.5) across all 6 prebuilt binary targets (`linux`/`macos`/`windows` × `amd64`/`arm64`) with **24 release assets** (20 archives including `.tar.zst`, 3 SBOMs, and `SHA256SUMS.txt`), SLSA build provenance, SPDX SBOM attestations, and **15/15 workspace crates published on [crates.io](https://crates.io/crates/vaeljs-lite-core)** at `0.0.0-alpha.5` via automated GitHub OIDC Trusted Publishing.

| Area | What Shipped in `v0.0.0-alpha.5` |
| --- | --- |
| **Five Shared Resilience & Concurrency Modules** | [`vael:error`](/modules/vael-error/) (15 exports), [`vael:results`](/modules/vael-results/) (23 exports), [`vael:concurrency`](/modules/vael-concurrency/) (19 exports), [`vael:resilience`](/modules/vael-resilience/) (12 exports), and [`vael:resilience/http`](/modules/vael-resilience-http/) (3 exports) — enabled by default in both `vaeljs-core`, `vaeljs-lite-core`, and `vaeljs-playground-wasm` (27 `vael:*` modules in Playground). |
| **Zero-Tokio Native Timers in `vjs-lite`** | `TimerQueue` (`timers` feature, default on native `vaeljs-lite-core`) enabled `sleep`, `timeout`, and `CancellationSignal.timeout` on native `vjs-lite` (`hasTimers === true`) without pulling Tokio (`wasm32` / `--no-default-features` report `hasTimers === false` and reject with `VAEL_CONCURRENCY_NO_TIMER`). |
| **crates.io Trusted Publishing (15/15 Crates)** | All **15/15** workspace crates published on `crates.io` at `0.0.0-alpha.5` via automated GitHub OIDC Trusted Publishing (`vaeljs-core`, `vaeljs-lite-core`, `vaeljs-std`, `vaeljs-dts`, `vaeljs-manifest`, `vaeljs-npm`, and sibling workspace crates). |
| **Full `vael:*` & `node:*` Surface + Tooling** | **80 modules** in `vjs` (41 `vael:*` + 39 `node:*`) and **59 modules** in `vjs-lite` (32 `vael:*` + 27 sync/pure-JS `node:*`), `.ts`/`.mts` stripping via `deno_ast`, `vael.jsonc` workspaces, `vjs types`, `vjs lsp`, and `vjs db migrate`. |

### Shipped in `v0.0.0-alpha.0`–`v0.0.0-alpha.4` (Including M1–M9)

`v0.0.0-alpha.4` shipped async-first [`vael:ssh`](/modules/vael-ssh/) on `vjs` with `*Sync` parity on `vjs-lite` (`VAEL_SSH_BUSY`, `ShutdownHandle`, `FinalizationRegistry` cleanup), consolidation of 9 stdlib crates into `vaeljs-std` (`23 -> 15` workspace crates), stock `deno_core 0.413.0` (dropping `vendor/deno_core`), `rsa 0.10.0` (eliminating `RUSTSEC-2023-0071`), isolated `vjs-lite` CycloneDX SBOM generation, and initial 15-crate `crates.io` publication & OIDC Trusted Publishing setup. Earlier `v0.0.0-alpha.1` shipped `vjs-lite` `npm:`/`remote` parity via blocking `ureq` + `rustls` and normalized `vael:os` target names, and `v0.0.0-alpha.3` delivered the `.tar.zst` / 24-asset release matrix and M1–M9 stdlib, Node.js compatibility, multi-driver SQL, messaging, and LSP deliverables:

| Milestone | Status | Delivered |
| --- | --- | --- |
| **M1 — Hardening & Size** | **Shipped** | Release stripping, LTO, symbol-visibility pruning, `cargo-deny` / `gitleaks` / security gates, and fuzz harnesses (`eng/size`, `fuzz/`). |
| **M2 — OS, Formatting & Crypto v2** | **Shipped** | [`vael:os`](/modules/vael-os/) (`release()`), [`vael:os/dirs`](/modules/vael-os-dirs/), [`vael:ansi`](/modules/vael-ansi/), [`vael:fmt`](/modules/vael-fmt/) (+ 5 subpaths), and [`vael:crypto`](/modules/vael-crypto/) BLAKE2/BLAKE3. |
| **M3 — Archives, Fetch, Exec, ACL & SSH v2** | **Shipped** | [`vael:archive`](/modules/vael-archive/), [`vael:fetch`](/modules/vael-fetch/), [`vael:exec`](/modules/vael-exec/) (`Command`, `PathFinder`, `addLogger`, `lockFile*`), [`vael:fs/acl`](/modules/vael-fs-acl/), and [`vael:ssh`](/modules/vael-ssh/) v2 (native SFTP, `agentSocket`, and Windows named pipe in `v0.0.0-alpha.3`; upgraded to async-first on `vjs` + `*Sync` parity on `vjs` & `vjs-lite` in `v0.0.0-alpha.4`). |
| **M4 — Node.js Tier 1 (14 Modules)** | **Shipped** | [`node:assert`](/modules/node-assert/), [`node:assert/strict`](/modules/node-assert-strict/), [`node:events`](/modules/node-events/), [`node:querystring`](/modules/node-querystring/), [`node:stream`](/modules/node-stream/) (+ `consumers`, `promises`, `web`), [`node:string_decoder`](/modules/node-string-decoder/), [`node:timers`](/modules/node-timers/), [`node:timers/promises`](/modules/node-timers-promises/), [`node:util`](/modules/node-util/), [`node:util/types`](/modules/node-util-types/), [`node:zlib`](/modules/node-zlib/). |
| **M5 — Node.js Tier 2 (14 Modules) & Conformance** | **Shipped** | [`node:async_hooks`](/modules/node-async-hooks/), [`node:console`](/modules/node-console/), [`node:diagnostics_channel`](/modules/node-diagnostics-channel/), [`node:dns`](/modules/node-dns/), [`node:dns/promises`](/modules/node-dns-promises/), [`node:http`](/modules/node-http/), [`node:https`](/modules/node-https/), [`node:module`](/modules/node-module/), [`node:net`](/modules/node-net/), [`node:perf_hooks`](/modules/node-perf-hooks/), [`node:readline`](/modules/node-readline/), [`node:readline/promises`](/modules/node-readline-promises/), [`node:tls`](/modules/node-tls/), [`node:tty`](/modules/node-tty/) + Node `v22.14.0` / WPT conformance suite. |
| **M6 — Multi-Driver `vael:db` & Migrations** | **Shipped** | Opt-in Cargo driver features `vael-db-postgres`, `vael-db-mysql`, `vael-db-mariadb`, `vael-db-mssql`, `vael-db-all`, zero-ORM fluent query builder, `sql` tagged templates, savepoints, rich types in [`vael:db`](/modules/vael-db/), [`vael:db/migrate`](/modules/vael-db-migrate/), and `vjs db migrate`. |
| **M7 — Opt-In Messaging Clients** | **Shipped** | Feature-gated Tokio clients [`vael:redis`](/modules/vael-redis/), [`vael:nats`](/modules/vael-nats/), and [`vael:amqp`](/modules/vael-amqp/) (`vael-messaging`). |
| **M8 — Language Server (`vjs lsp`)** | **Shipped** | Pure-Rust `vaeljs-lsp` with subprocess `--parse-worker` crash isolation, `vael.jsonc`/`vael.lock` resolution, and embedded `vaeljs-dts` diagnostics ([CLI Docs](/cli/commands/#language-server-lsp)). |
| **M9 — Expanded `vaeljs-dts` & Drift Gates** | **Shipped** | Profile-complete `Profile::V8` and `Profile::Lite` declarations verified 1:1 against runtime exports (expanded to 80 / 59 modules in `v0.0.0-alpha.5`). |

## Launched (M10)

- **M10 — `vaeljs.com` Docs Sync & Interactive Playground (`/playground/`):**
  - **Docs & Scorecard Sync (Done):** Complete 113-module API reference (with `@throws` + `VAEL_*` Exceptions blocks), live Node.js `v22.14.0` + WPT conformance scorecard, and practical How-To guides.
  - **Interactive Wasm Playground (Live at [`/playground/`](/playground/)):** In-browser TypeScript & `vael:*` sandbox powered by `vaeljs-lite-core` compiled to `wasm32` (**32 `vael:*` modules** across **8 curated presets**, plus an in-page docs viewer whose index is regenerated from `v0.0.0-alpha.13` declarations) against a virtual in-memory filesystem at **$0/mo** on Cloudflare Static Assets. The Wasm artifact itself is unchanged from `v0.0.0-alpha.11`. `.vjs` / `.vts` run; `vael:keepass` does not. See the [Interactive Playground Design](/architecture/playground/).

## Deferred & Gated Future Milestones

- **Deno-Style Runtime Permissions (`--allow-read` / `--allow-net` / `--allow-run`):** Deliberately deferred until after the core module surface and crate boundaries stabilize.
- **Vaelhoard Private & Self-Hosted Registry (`vaelhoard.com`):** Support for `vael:@`, `jsr:@`, `npm:`, OCI artifacts, and signed binaries remains **explicitly gated** until **[Vaelspire](https://vaelspire.com)** (OIDC/OAuth2/RBAC/workload identity) and **[Vaelguard](https://vaelguard.com)** (secrets custody and envelope encryption) ship the underlying identity and key-custody primitives.
- **Community Sponsorships:** Open-source sponsorships and Bitcoin funding options will be considered after upcoming alpha releases stabilize.

## Verification & Architecture Docs

- **[Module Reference Overview](/modules/overview/):** Complete index of all 113 `vael:*` and `node:*` modules.
- **[Node.js Compatibility Matrix](/architecture/node-compat-matrix/):** Live Node `v22.14.0` & WPT URL conformance scorecard across all 41 `vjs` / 32 `vjs-lite` modules, plus the Top-100 / Top-500 npm scorecards.
- **[Validation, QA & Security Gates](/architecture/validation-and-security/):** 3-tier QA gates, Known Answer Test (KAT) targets, 13 `cargo-fuzz` parser harnesses, SBOM/SLSA provenance, and release signing architecture.
