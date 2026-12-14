---
title: "Module Contracts & Roadmap Status"
description: Module shipping status through VaelJS v0.0.0-alpha.18, including 54 node:* modules across both V8 and Lite, QUIC, zero-Tokio Lite HTTP/2 & SQLite, FFI, REPL, SEA, and Wasm support.
---

This page tracks VaelJS standard-library contracts and ecosystem tooling through **`v0.0.0-alpha.18`**. Earlier rollout milestones stay on the [Public Roadmap](/roadmap/). Links below point to the current generated API reference.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>Roadmap Status Key</code></span>
    <div class="vael-api-pills">
      <span class="vael-pill vael-pill-both">Shipped as of v0.0.0-alpha.18</span>
      <span class="vael-pill vael-pill-since">Opt-in Cargo feature</span>
      <span class="vael-pill vael-pill-kind">Gated / Deferred</span>
    </div>
  </div>
  <div class="vael-api-feature">Every heavier module remains compile-time opt-outable via Cargo features so minimal <code>vjs</code> and <code>vjs-lite</code> embeddings stay lean.</div>
</div>

## Shipped (`v0.0.0-alpha.18`) — 54 `node:*` Parity, QUIC, Lite HTTP/2 & SQLite, FFI & Native Addons

- **54 `node:*` modules across both `vjs` and native `vjs-lite` (`52` without `timers`):** Adds transport-only [`node:quic`](/modules/node-quic/) Phase 1 (`quinn-proto`), zero-Tokio [`node:http2`](/modules/node-http2/) wire transport on Lite (`simoom-h2 0.2.0`) + V8 parity, cross-engine synchronous [`node:sqlite`](/modules/node-sqlite/) (`vaeljs-sqlite`), [`node:ffi`](/modules/node-ffi/) (`vaeljs-ffi`), [`node:sea`](/modules/node-sea/), and [`node:repl`](/modules/node-repl/).
- **18 workspace crates & platform upgrades:** Adds opt-in V8 `vaeljs-napi` native addons (`--allow-native`), standalone native `URL`/`URLSearchParams` (`web-url`), WinterTC `"vael"` npm conditional exports, `neotales-* 0.1.x` + `deno_ast 0.54.0`, and [`vael:fs`](/modules/vael-fs/) `cp`/`utimes`/`isDir`/`isFile` renames. Supersedes crates-only `alpha.17` with the Lite `node:http2` teardown fix. See the [alpha.18 release notes](/blog/release-v0-0-0-alpha-18/).

## Shipped (`v0.0.0-alpha.16`, Historical) — Expanded `node:*`, Lite Networking, `vael:stdio` & Tooling

- **50 V8 / 49 Lite `node:*` modules:** V8 [`node:http2`](/modules/node-http2/) server (`allowHTTP1`), Lite zero-Tokio [`node:net`](/modules/node-net/)/[`tls`](/modules/node-tls/)/[`dns`](/modules/node-dns/)/[`http`](/modules/node-http/)/[`https`](/modules/node-https/)/[`dgram`](/modules/node-dgram/), confined [`node:vm`](/modules/node-vm/), [`node:test`](/modules/node-test/) + [`reporters`](/modules/node-test-reporters/), [`node:sys`](/modules/node-sys/), [`node:punycode`](/modules/node-punycode/), V8 [`node:sqlite`](/modules/node-sqlite/), [`node:v8`](/modules/node-v8/) serialization, asymmetric WebCrypto, and `node:fs` descriptor callbacks.
- **Cross-engine [`vael:stdio`](/modules/vael-stdio/), `vael:ssh` in-memory SFTP & `stderr`, `--local-cjs-root`, and JSR guide:** Default `vael:stdio` on `vjs-lite`, `Vael.getBuiltInModule("node:*")` + [Publishing JSR Packages](/guides/jsr-publishing/), `vael.jsonc` `compat`, and `vaeljs-rquickjs-core@0.0.0-alpha.0` TLA & RegExp `/v` fixes. See the [alpha.16 release notes](/blog/release-v0-0-0-alpha-16/).

## Shipped (`v0.0.0-alpha.15`, Historical) — Async-First Filesystem

[`vael:fs`](/modules/vael-fs/) now offers async I/O with explicit `*Sync` variants on both native engines and in the Wasm playground with `virtual-fs`. See the [migration guide](/blog/release-v0-0-0-alpha-15/#breaking-changes-and-migration-guide) for removed APIs and replacements.

## Shipped (`v0.0.0-alpha.14`, Historical) — Web Defaults, HTTP/2 Clients, Workers & QuickJS Parity

| Module / Tool                | Profile support                                                                  | Reference                                              |
|------------------------------|----------------------------------------------------------------------------------|--------------------------------------------------------|
| Default Web/WinterCG globals | Both native engines; only five Node-specific globals remain opt-in               | [Globals](/modules/globals/)                           |
| `node:http2` clients         | V8, default-on `node-http2`; servers unimplemented                               | [HTTP/2](/modules/node-http2/)                         |
| `node:worker_threads`        | Both native engines; bounded queues and port transfers                           | [Workers](/modules/node-worker-threads/)               |
| QuickJS parity               | `Intl.Segmenter`, `WeakRef`, `FinalizationRegistry`, WebCrypto, Top-Level Await  | [Engine comparison](/getting-started/vjs-vs-vjs-lite/) |
| npm resolver / CJS hardening | Both engines; measured Top-1000 846/1000 V8, 820/1000 Lite with `--node-globals` | [Compatibility](/architecture/node-compat-matrix/)     |

## Shipped (`v0.0.0-alpha.13`, Historical) — Opt-In Node Globals, Import Attributes, and CJS/ESM Interop

The following table records alpha.13's original scope. Alpha.14 changes Web globals from opt-in to default and raises the module counts to 43 V8 / 36 Lite.

| Module / Tool                                                                        | Profile Support                            | Cargo Feature                        | Reference & Guides                                                                                |
|--------------------------------------------------------------------------------------|--------------------------------------------|--------------------------------------|---------------------------------------------------------------------------------------------------|
| **Opt-in `--node-globals`**                                                          | `vjs` and native `vjs-lite` (not `wasm32`) | `node-compat` (default)              | [Node Matrix](/architecture/node-compat-matrix/#opt-in-node-globals) · [Commands](/cli/commands/) |
| **ES2025 import attributes**                                                         | `vjs`, native `vjs-lite`, and `virtual-fs` | `vaeljs-module-policy`               | [Commands](/cli/commands/) · [ESM & npm](/architecture/esm-and-npm/)                              |
| **Confined `require(esm)` + `npm://` URLs**                                          | `vjs` and native `vjs-lite`                | `npm` + `node-compat` (default)      | [npm & Remote](/cli/npm-and-remote/)                                                              |
| **`node:constants`, `node:v8`, Zstd, `KeyObject`, `Dirent` / `rmdir`, `createHook`** | Same 41 `vjs` / 32 `vjs-lite` specifiers   | `node-compat` (default, native only) | [Node Matrix](/architecture/node-compat-matrix/)                                                  |

## Shipped (`v0.0.0-alpha.12`) — Confined `npm:` CommonJS, Tasks, and `vael.lock` v2

| Module / Tool                                  | Profile Support                                               | Cargo Feature                                | Reference & Guides                                                                         |
|------------------------------------------------|---------------------------------------------------------------|----------------------------------------------|--------------------------------------------------------------------------------------------|
| **Confined `npm:` CommonJS**                   | `vjs` and native `vjs-lite` (not `wasm32`)                    | `npm` (default). Opt out with `--no-npm-cjs` | [ESM & npm](/architecture/esm-and-npm/) · [npm & Remote](/cli/npm-and-remote/)             |
| **`vjs add` / `vjs install` + `vael.lock` v2** | `vjs` and `vjs-lite`                                          | `npm` (default)                              | [Commands](/cli/commands/) · [vael.jsonc](/cli/vael-jsonc/)                                |
| **`vael.jsonc` tasks**                         | `vjs` and `vjs-lite`                                          | `manifest`                                   | [Commands](/cli/commands/#tasks-tasks) · [vael.jsonc](/cli/vael-jsonc/#tasks-v000-alpha12) |
| **`node:*` Phases 1–3C**                       | 39 `vjs` / 30 `vjs-lite` specifiers at alpha.12 (now 43 / 36) | `node-compat` (default, native only)         | [Node Matrix](/architecture/node-compat-matrix/)                                           |

## Shipped (`v0.0.0-alpha.11`) — KeePass, Post-Quantum age/ssh, and `.vjs` / `.vts`

| Module / Tool                                | Profile Support                                              | Cargo Feature                                                                                     | Reference & Guides                                                                                       |
|----------------------------------------------|--------------------------------------------------------------|---------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------|
| **`vael:keepass`**                           | Native `vjs` & native `vjs-lite` (absent on `wasm32`)        | `vael-keepass` (default; `vaeljs-std/keepass`, `neotales-keepass 0.0.0-alpha.6`)                  | [`vael:keepass`](/modules/vael-keepass/)                                                                 |
| **Post-quantum `vael:age`**                  | `vjs` only                                                   | Always in `vaeljs-core` (`neotales-age 0.0.0-alpha.6`)                                            | [`vael:age`](/modules/vael-age/)                                                                         |
| **Post-quantum `vael:ssh` host-key pinning** | `vjs` & native `vjs-lite`                                    | Always in `vjs`; `vael-ssh` in Lite (`neotales-ssh 0.0.0-alpha.5`, `neotales-x509 0.0.0-alpha.6`) | [`vael:ssh`](/modules/vael-ssh/)                                                                         |
| **`.vjs` / `.vts` extensions**               | `vjs`, `vjs-lite`, `vjs lsp`, `vael.jsonc`, `npm:`, and Wasm | `vaeljs-module-policy` (`.vts` needs `typescript`)                                                | [vjs vs vjs-lite](/getting-started/vjs-vs-vjs-lite/) · [vael.jsonc spec](/architecture/vael-jsonc-spec/) |
| **Playground docs viewer**                   | Browser Wasm (`32` `vael:*` modules; no `vael:keepass`)      | `vaeljs-playground-wasm`                                                                          | [Playground](/playground/) · [Design](/architecture/playground/)                                         |

## Shipped (`v0.0.0-alpha.8`/`alpha.9`) — Env, HTML5 DOM, Uniform OS Probes & Native Namespaces

| Module / Tool                                                                                              | Profile Support                                                                              | Cargo Feature                                                  | Reference & Guides                                                                                                                                                                                                                                                                                                                                                                                                                      |
|------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------|----------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **`vael:env` & `vael:dotenv`**                                                                             | `vjs`, `vjs-lite`, & `wasm32` (`MemoryEnvStore`, no `$(cmd)`)                                | `vael-env`, `vael-dotenv` (default; `vaeljs-std/{env,dotenv}`) | [`vael:env`](/modules/vael-env/) · [`vael:dotenv`](/modules/vael-dotenv/)                                                                                                                                                                                                                                                                                                                                                               |
| **`vael:html`**                                                                                            | `vjs`, `vjs-lite`, & `wasm32`                                                                | `vael-html` (default; `vaeljs-std/html`)                       | [`vael:html`](/modules/vael-html/)                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Pure-Constant `vael:os` & Uniform Native `vael:os/*` (`release`, `user`, `signals`, `sysinfo`, `proc`)** | `vael:os` on `vjs`, `vjs-lite`, & `wasm32`; `vael:os/*` native-only on `vjs` & `vjs-lite`    | `vael-os` (default)                                            | [`vael:os`](/modules/vael-os/) · [`vael:os/release`](/modules/vael-os-release/) · [`vael:os/user`](/modules/vael-os-user/) · [`vael:os/signals`](/modules/vael-os-signals/) · [`vael:os/sysinfo`](/modules/vael-os-sysinfo/) · [`vael:os/proc`](/modules/vael-os-proc/)                                                                                                                                                                 |
| **Cross-Platform OS Facades (`vael:os/service`, `vael:os/keyring`)**                                       | `vjs` & native `vjs-lite`                                                                    | `vael-os-facades` (default; `vaeljs-std/platform-facades`)     | [`vael:os/service`](/modules/vael-os-service/) · [`vael:os/keyring`](/modules/vael-os-keyring/)                                                                                                                                                                                                                                                                                                                                         |
| **`vael:win32/*` (`accounts`, `cred`, `env`, `pe`, `registry`, `scheduler`, `service`, `shortcut`)**       | `vjs` & native `vjs-lite` (`vael:win32/pe` `parseVersionInfo` also on all OSes & `wasm32`)   | `vael-win32`, `vael-win32-pe` (default)                        | [`vael:win32/pe`](/modules/vael-win32-pe/) · [`vael:win32/registry`](/modules/vael-win32-registry/) · [`vael:win32/cred`](/modules/vael-win32-cred/) · [`vael:win32/service`](/modules/vael-win32-service/) · [`vael:win32/scheduler`](/modules/vael-win32-scheduler/) · [`vael:win32/accounts`](/modules/vael-win32-accounts/) · [`vael:win32/env`](/modules/vael-win32-env/) · [`vael:win32/shortcut`](/modules/vael-win32-shortcut/) |
| **`vael:unix/*` (`rlimit`, `signals`, `user`)**                                                            | `vjs` & native `vjs-lite`                                                                    | `vael-unix` (default)                                          | [`vael:unix/rlimit`](/modules/vael-unix-rlimit/) · [`vael:unix/signals`](/modules/vael-unix-signals/) · [`vael:unix/user`](/modules/vael-unix-user/)                                                                                                                                                                                                                                                                                    |
| **`vael:linux/*` (`keyring`, `libsecret`, `mounts`, `systemd`)**                                           | `vjs` & native `vjs-lite`                                                                    | `vael-linux` (default)                                         | [`vael:linux/keyring`](/modules/vael-linux-keyring/) · [`vael:linux/libsecret`](/modules/vael-linux-libsecret/) · [`vael:linux/mounts`](/modules/vael-linux-mounts/) · [`vael:linux/systemd`](/modules/vael-linux-systemd/)                                                                                                                                                                                                             |
| **`vael:darwin/*` (`keychain`, `plist`, `launchd`)**                                                       | `vjs` & native `vjs-lite` (`vael:darwin/plist` XML + `bplist00` also on all OSes & `wasm32`) | `vael-darwin`, `vael-darwin-plist` (default)                   | [`vael:darwin/keychain`](/modules/vael-darwin-keychain/) · [`vael:darwin/plist`](/modules/vael-darwin-plist/) · [`vael:darwin/launchd`](/modules/vael-darwin-launchd/)                                                                                                                                                                                                                                                                  |
| **`vael:freebsd/*` (`jails`, `rc`)**                                                                       | `vjs` & native `vjs-lite`                                                                    | `vael-freebsd` (default)                                       | [`vael:freebsd/jails`](/modules/vael-freebsd-jails/) · [`vael:freebsd/rc`](/modules/vael-freebsd-rc/)                                                                                                                                                                                                                                                                                                                                   |
| **`@neotales/types-vaeljs` & Complete `@throws` / `VAEL_*` Docs**                                          | npm ESM types (`v8` / `lite` / `./vael/modules`) + generated Exceptions blocks               | `vaeljs-dts` / `eng/build-npm-types.py`                        | [Project Setup](/guides/project-setup/) · [Modules Overview](/modules/overview/)                                                                                                                                                                                                                                                                                                                                                        |

## Shipped (`v0.0.0-alpha.6`/`alpha.7`, Live in `v0.0.0-alpha.12`) — Host Plugin API & Lite Async / DB Parity

| Module / Tool                                                                                                                        | Profile Support                                                           | Cargo Feature                                                                                | Reference & Guides                                                                                      |
|--------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------|----------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------|
| **Shared `HostModule` Embedder Plugin API**                                                                                          | `vaeljs-core` (V8), `vaeljs-lite-core` (QuickJS), & `wasm32` (sync/ready) | Built into `vaeljs-module-policy`, `vaeljs-core`, `vaeljs-lite-core`                         | [Embedding Guide](/guides/embedding-vaeljs-lite/)                                                       |
| **Lite `HostReactor` Async Parity (`vael:{fetch,ssh,archive,crypto,exec}`, `node:{timers*,fs/promises,zlib,crypto,child_process}`)** | `vjs` & native `vjs-lite`                                                 | Default in `vaeljs-core` and `vaeljs-lite-core` (zero-Tokio `HostReactor` + `TimerQueue`)    | [vjs vs vjs-lite](/getting-started/vjs-vs-vjs-lite/) · [Node Matrix](/architecture/node-compat-matrix/) |
| **Opt-In `tokio-reactor` & `vael:db*` on QuickJS**                                                                                   | `vjs` (default) · `vjs-lite` / `vaeljs-lite-core` (opt-in)                | `tokio-reactor`, `vael-db`..`vael-db-all` (off by default on Lite; compiled out on `wasm32`) | [Embedding Guide](/guides/embedding-vaeljs-lite/) · [Database Guide](/guides/databases/)                |

## Shipped (`v0.0.0-alpha.5`+, Live in `v0.0.0-alpha.12`) — Errors, Results, Structured Concurrency & Resilience

| Module / Tool              | Profile Support               | Cargo Feature                                                                                   | Reference & Guides                                           |
|----------------------------|-------------------------------|-------------------------------------------------------------------------------------------------|--------------------------------------------------------------|
| **`vael:error`**           | `vjs` & `vjs-lite` & `wasm32` | `vael-error` (default)                                                                          | [`vael:error` API](/modules/vael-error/)                     |
| **`vael:results`**         | `vjs` & `vjs-lite` & `wasm32` | `vael-results` (default; requires `vael-error`)                                                 | [`vael:results` API](/modules/vael-results/)                 |
| **`vael:concurrency`**     | `vjs` & `vjs-lite` & `wasm32` | `vael-concurrency` (default; requires `vael-error`, `vael-results`; native timers via `timers`) | [`vael:concurrency` API](/modules/vael-concurrency/)         |
| **`vael:resilience`**      | `vjs` & `vjs-lite` & `wasm32` | `vael-resilience` (default; requires `vael-error`, `vael-results`, `vael-concurrency`)          | [`vael:resilience` API](/modules/vael-resilience/)           |
| **`vael:resilience/http`** | `vjs` & `vjs-lite` & `wasm32` | `vael-resilience` (default)                                                                     | [`vael:resilience/http` API](/modules/vael-resilience-http/) |

## Shipped (Live in `v0.0.0-alpha.12`) — OS Constants, Terminal, Formatting & Filesystem

| Module / Tool                             | Profile Support               | Cargo Feature                      | Reference & Guides                                                           |
|-------------------------------------------|-------------------------------|------------------------------------|------------------------------------------------------------------------------|
| **`vael:os` (12 compile-time constants)** | `vjs` & `vjs-lite` & `wasm32` | `vael-os` (default)                | [`vael:os` API](/modules/vael-os/)                                           |
| **`vael:os/dirs`**                        | `vjs` & `vjs-lite` & `wasm32` | Always in `vjs`; `vael-os` in Lite | [`vael:os/dirs` API](/modules/vael-os-dirs/)                                 |
| **`vael:ansi`**                           | `vjs` & `vjs-lite` & `wasm32` | `vael-ansi` (default)              | [`vael:ansi` API](/modules/vael-ansi/) · [Guide](/guides/ansi-and-terminal/) |
| **`vael:fmt` (+ 5 subpaths)**             | `vjs` & `vjs-lite` & `wasm32` | `vael-fmt` (default)               | [`vael:fmt` API](/modules/vael-fmt/) · [Guide](/guides/ansi-and-terminal/)   |
| **`vael:fs/acl`**                         | `vjs` & native `vjs-lite`     | Always in `vjs`; `vael-fs` in Lite | [`vael:fs/acl` API](/modules/vael-fs-acl/)                                   |

## Shipped (Live in `v0.0.0-alpha.12`) — Networking, Subprocesses, Archives, SSH & Crypto

| Module / Tool                                             | Profile Support                                                                            | Cargo Feature                                          | Reference & Guides                                                               |
|-----------------------------------------------------------|--------------------------------------------------------------------------------------------|--------------------------------------------------------|----------------------------------------------------------------------------------|
| **`vael:fetch`**                                          | `vjs` (sync + async) · native `vjs-lite` (sync + async)                                    | `vael-fetch` (default)                                 | [`vael:fetch` API](/modules/vael-fetch/) · [Guide](/guides/fetch-and-downloads/) |
| **`vael:exec`**                                           | `vjs` (sync + async + `spawn`) · native `vjs-lite` (sync + async + `spawn`)                | `vael-exec` (default)                                  | [`vael:exec` API](/modules/vael-exec/) · [Guide](/guides/exec-and-processes/)    |
| **`vael:archive`**                                        | `vjs` (sync + async) · native `vjs-lite` (sync + async)                                    | `vael-archive` (default)                               | [`vael:archive` API](/modules/vael-archive/)                                     |
| **`vael:ssh` v2 (Async + `*Sync`, SFTP + `agentSocket`)** | `vjs` (async + `*Sync`) · native `vjs-lite` (async + `*Sync`)                              | Always in `vjs`; `vael-ssh` in Lite (`vaeljs-std/ssh`) | [`vael:ssh` API](/modules/vael-ssh/) · [Guide](/guides/ssh-automation/)          |
| **`vael:crypto` v2 (BLAKE2/BLAKE3)**                      | `vjs` (sync + `*Async`) · `vjs-lite` (sync + `*Async`) · `wasm32` (sync + inline `*Async`) | Always in `vjs`; `vael-crypto` in Lite                 | [`vael:crypto` API](/modules/vael-crypto/)                                       |

## Shipped (Live in `v0.0.0-alpha.12`) — Multi-Driver SQL, Messaging & LSP

| Module / Tool                            | Profile Support                                                             | Cargo Feature                                                                                                                                | Reference & Guides                                                                                                                           |
|------------------------------------------|-----------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------|
| **`vael:db` (SQLite + Network SQL)**     | `vjs` (default) · `vjs-lite` / `vaeljs-lite-core` (opt-in `vael-db*`)       | `vael-db` (default SQLite in `vjs`, opt-in in Lite) + `vael-db-postgres`, `vael-db-mysql`, `vael-db-mariadb`, `vael-db-mssql`, `vael-db-all` | [`vael:db` API](/modules/vael-db/) · [Guide](/guides/databases/)                                                                             |
| **`vael:db/migrate` & `vjs db migrate`** | `vjs` (default + CLI) · `vjs-lite` / `vaeljs-lite-core` (opt-in `vael-db*`) | `vael-db` + opt-in `vael-db-*`                                                                                                               | [`vael:db/migrate` API](/modules/vael-db-migrate/) · [Guide](/guides/databases/) · [CLI Docs](/cli/commands/#database-migrations-db-migrate) |
| **`vael:redis`**                         | `vjs` only                                                                  | `vael-redis` / `vael-messaging` (opt-in)                                                                                                     | [`vael:redis` API](/modules/vael-redis/)                                                                                                     |
| **`vael:nats`**                          | `vjs` only                                                                  | `vael-nats` / `vael-messaging` (opt-in)                                                                                                      | [`vael:nats` API](/modules/vael-nats/)                                                                                                       |
| **`vael:amqp`**                          | `vjs` only                                                                  | `vael-amqp` / `vael-messaging` (opt-in)                                                                                                      | [`vael:amqp` API](/modules/vael-amqp/)                                                                                                       |
| **`vjs lsp`**                            | `vjs` CLI (`--profile v8 \| lite`)                                          | Built into `vaeljs` (`vaeljs-lsp`)                                                                                                           | [CLI Reference](/cli/commands/#language-server-lsp) · [Setup Guide](/guides/project-setup/)                                                  |

## Gated / Deferred Future Contracts

### `Vaelhoard` (`vaelhoard.com` Private & Self-Hosted Registry)

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-kind">Gated on Vaelspire + Vaelguard</span>
</div>

Clean-room JSR-wire-compatible + OCI/binary artifact registry (`vael:@scope/pkg`, `jsr:@scope/pkg`, `npm:`, OCI images, signed binaries) designed for both single-binary SQLite deployments and Cloudflare R2 + D1 edge hosting. Integration into `vaeljs` remains **explicitly gated** until **[Vaelspire](https://vaelspire.com)** (OIDC/OAuth2/RBAC/workload identity) and **[Vaelguard](https://vaelguard.com)** (secrets custody and envelope encryption) ship the underlying identity and key-custody primitives:

```ts
// Future vael.jsonc registry routing & scoped package form (gated)
// import { helper } from "vael:@my-org/ops-utils@^1.0.0";
export interface VaelhoardRegistryConfig {
  vaelRegistry?: string; // HTTPS-only registry origin, e.g. "https://vaelhoard.internal"
  jsrRegistry?: string;  // Optional private JSR-compatible mirror
}
```

### Runtime Permissions (`--allow-read` / `--allow-net` / `--allow-run`)

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-kind">Deferred post-modules</span>
</div>

Deno-style capability flags for restricting filesystem, network, and subprocess access at runtime are intentionally deferred until after the core module surface and crate boundaries stabilize.
