---
title: "Module Contracts & Roadmap Status"
description: Live shipping status for vael:* modules and Rust embedding in v0.0.0-alpha.7 (Shared HostModule Plugin API, Lite async parity, opt-in vael-db* on QuickJS, resilience/concurrency/results/error, and gated Vaelhoard contracts).
---

This page tracks the status of VaelJS `vael:*` standard-library contracts and ecosystem tooling. Modules marked **Shipped (`v0.0.0-alpha.7`)** are implemented in `vaeljs-core` / `vaeljs-lite-core`, verified against `vaeljs-dts`, and live in **`v0.0.0-alpha.7`** (with historical `v0.0.0-alpha.0`–`v0.0.0-alpha.5` rollout milestones and the `v0.0.0-alpha.6` crates-only release preserved on the [Public Roadmap](/roadmap/)). Links below point directly to the live generated API reference for each module.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>Roadmap Status Key</code></span>
    <div class="vael-api-pills">
      <span class="vael-pill vael-pill-both">Shipped (v0.0.0-alpha.7)</span>
      <span class="vael-pill vael-pill-since">Opt-in Cargo feature</span>
      <span class="vael-pill vael-pill-kind">Gated / Deferred</span>
    </div>
  </div>
  <div class="vael-api-feature">Every heavier module remains compile-time opt-outable via Cargo features so minimal <code>vjs</code> and <code>vjs-lite</code> embeddings stay lean.</div>
</div>

## Shipped in `v0.0.0-alpha.7` — Host Plugin API & Lite Async / DB Parity

| Module / Tool | Profile Support | Cargo Feature | Reference & Guides |
| --- | --- | --- | --- |
| **Shared `HostModule` Embedder Plugin API** | `vaeljs-core` (V8), `vaeljs-lite-core` (QuickJS), & `wasm32` (sync/ready) | Built into `vaeljs-module-policy`, `vaeljs-core`, `vaeljs-lite-core` | [Embedding Guide](/guides/embedding-vaeljs-lite/) |
| **Lite `HostReactor` Async Parity (`vael:{fetch,ssh,archive,crypto,exec}`, `node:{timers*,fs/promises,zlib,crypto,child_process}`)** | `vjs` & native `vjs-lite` | Default in `vaeljs-core` and `vaeljs-lite-core` (zero-Tokio `HostReactor` + `TimerQueue`) | [vjs vs vjs-lite](/getting-started/vjs-vs-vjs-lite/) · [Node Matrix](/architecture/node-compat-matrix/) |
| **Opt-In `tokio-reactor` & `vael:db*` on QuickJS** | `vjs` (default) · `vjs-lite` / `vaeljs-lite-core` (opt-in) | `tokio-reactor`, `vael-db`..`vael-db-all` (off by default on Lite; compiled out on `wasm32`) | [Embedding Guide](/guides/embedding-vaeljs-lite/) · [Database Guide](/guides/databases/) |

## Shipped (`v0.0.0-alpha.5`+, Live in `v0.0.0-alpha.7`) — Errors, Results, Structured Concurrency & Resilience

| Module / Tool | Profile Support | Cargo Feature | Reference & Guides |
| --- | --- | --- | --- |
| **`vael:error`** | `vjs` & `vjs-lite` & `wasm32` | `vael-error` (default) | [`vael:error` API](/modules/vael-error/) |
| **`vael:results`** | `vjs` & `vjs-lite` & `wasm32` | `vael-results` (default; requires `vael-error`) | [`vael:results` API](/modules/vael-results/) |
| **`vael:concurrency`** | `vjs` & `vjs-lite` & `wasm32` | `vael-concurrency` (default; requires `vael-error`, `vael-results`; native timers via `timers`) | [`vael:concurrency` API](/modules/vael-concurrency/) |
| **`vael:resilience`** | `vjs` & `vjs-lite` & `wasm32` | `vael-resilience` (default; requires `vael-error`, `vael-results`, `vael-concurrency`) | [`vael:resilience` API](/modules/vael-resilience/) |
| **`vael:resilience/http`** | `vjs` & `vjs-lite` & `wasm32` | `vael-resilience` (default) | [`vael:resilience/http` API](/modules/vael-resilience-http/) |

## Shipped (Live in `v0.0.0-alpha.7`) — OS, Terminal, Formatting & Filesystem

| Module / Tool | Profile Support | Cargo Feature | Reference & Guides |
| --- | --- | --- | --- |
| **`vael:os` (`release()`)** | `vjs` & `vjs-lite` & `wasm32` | Always in `vjs`; `vael-os` in Lite | [`vael:os` API](/modules/vael-os/) |
| **`vael:os/dirs`** | `vjs` & `vjs-lite` & `wasm32` | Always in `vjs`; `vael-os` in Lite | [`vael:os/dirs` API](/modules/vael-os-dirs/) |
| **`vael:ansi`** | `vjs` & `vjs-lite` & `wasm32` | `vael-ansi` (default) | [`vael:ansi` API](/modules/vael-ansi/) · [Guide](/guides/ansi-and-terminal/) |
| **`vael:fmt` (+ 5 subpaths)** | `vjs` & `vjs-lite` & `wasm32` | `vael-fmt` (default) | [`vael:fmt` API](/modules/vael-fmt/) · [Guide](/guides/ansi-and-terminal/) |
| **`vael:fs/acl`** | `vjs` & native `vjs-lite` | Always in `vjs`; `vael-fs` in Lite | [`vael:fs/acl` API](/modules/vael-fs-acl/) |

## Shipped (Live in `v0.0.0-alpha.7`) — Networking, Subprocesses, Archives, SSH & Crypto

| Module / Tool | Profile Support | Cargo Feature | Reference & Guides |
| --- | --- | --- | --- |
| **`vael:fetch`** | `vjs` (sync + async) · native `vjs-lite` (sync + async) | `vael-fetch` (default) | [`vael:fetch` API](/modules/vael-fetch/) · [Guide](/guides/fetch-and-downloads/) |
| **`vael:exec`** | `vjs` (sync + async + `spawn`) · native `vjs-lite` (sync + async + `spawn`) | `vael-exec` (default) | [`vael:exec` API](/modules/vael-exec/) · [Guide](/guides/exec-and-processes/) |
| **`vael:archive`** | `vjs` (sync + async) · native `vjs-lite` (sync + async) | `vael-archive` (default) | [`vael:archive` API](/modules/vael-archive/) |
| **`vael:ssh` v2 (Async + `*Sync`, SFTP + `agentSocket`)** | `vjs` (async + `*Sync`) · native `vjs-lite` (async + `*Sync`) | Always in `vjs`; `vael-ssh` in Lite (`vaeljs-std/ssh`) | [`vael:ssh` API](/modules/vael-ssh/) · [Guide](/guides/ssh-automation/) |
| **`vael:crypto` v2 (BLAKE2/BLAKE3)** | `vjs` (sync + `*Async`) · `vjs-lite` (sync + `*Async`) · `wasm32` (sync + inline `*Async`) | Always in `vjs`; `vael-crypto` in Lite | [`vael:crypto` API](/modules/vael-crypto/) |

## Shipped (Live in `v0.0.0-alpha.7`) — Multi-Driver SQL, Messaging & LSP

| Module / Tool | Profile Support | Cargo Feature | Reference & Guides |
| --- | --- | --- | --- |
| **`vael:db` (SQLite + Network SQL)** | `vjs` (default) · `vjs-lite` / `vaeljs-lite-core` (opt-in `vael-db*`) | `vael-db` (default SQLite in `vjs`, opt-in in Lite) + `vael-db-postgres`, `vael-db-mysql`, `vael-db-mariadb`, `vael-db-mssql`, `vael-db-all` | [`vael:db` API](/modules/vael-db/) · [Guide](/guides/databases/) |
| **`vael:db/migrate` & `vjs db migrate`** | `vjs` (default + CLI) · `vjs-lite` / `vaeljs-lite-core` (opt-in `vael-db*`) | `vael-db` + opt-in `vael-db-*` | [`vael:db/migrate` API](/modules/vael-db-migrate/) · [Guide](/guides/databases/) · [CLI Docs](/cli/commands/#database-migrations-db-migrate) |
| **`vael:redis`** | `vjs` only | `vael-redis` / `vael-messaging` (opt-in) | [`vael:redis` API](/modules/vael-redis/) |
| **`vael:nats`** | `vjs` only | `vael-nats` / `vael-messaging` (opt-in) | [`vael:nats` API](/modules/vael-nats/) |
| **`vael:amqp`** | `vjs` only | `vael-amqp` / `vael-messaging` (opt-in) | [`vael:amqp` API](/modules/vael-amqp/) |
| **`vjs lsp`** | `vjs` CLI (`--profile v8 \| lite`) | Built into `vaeljs` (`vaeljs-lsp`) | [CLI Reference](/cli/commands/#language-server-lsp) · [Setup Guide](/guides/project-setup/) |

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
