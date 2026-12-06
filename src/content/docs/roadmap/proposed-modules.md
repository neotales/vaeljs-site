---
title: "Module Contracts & Roadmap Status"
description: Live shipping status for vael:* modules in v0.0.0-alpha.5 (vael:error, vael:results, vael:concurrency, vael:resilience, vael:resilience/http, vael:os v2, vael:ansi, vael:fmt, vael:ssh v2, vael:fs/acl, vael:exec, vael:archive, vael:fetch, vael:crypto v2, vael:db multi-driver, messaging clients, vjs lsp) and gated Vaelhoard contracts.
---

This page tracks the status of VaelJS `vael:*` standard-library contracts and ecosystem tooling. Modules marked **Shipped (`v0.0.0-alpha.5`)** are implemented in `vaeljs-core` / `vaeljs-lite-core`, verified against `vaeljs-dts`, and live in the **`v0.0.0-alpha.5`** GitHub Release (and published on `crates.io` at `0.0.0-alpha.5`). Links below point directly to the live generated API reference for each module.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>Roadmap Status Key</code></span>
    <div class="vael-api-pills">
      <span class="vael-pill vael-pill-both">Shipped (v0.0.0-alpha.5)</span>
      <span class="vael-pill vael-pill-since">Opt-in Cargo feature</span>
      <span class="vael-pill vael-pill-kind">Gated / Deferred</span>
    </div>
  </div>
  <div class="vael-api-feature">Every heavier module remains compile-time opt-outable via Cargo features so minimal <code>vjs</code> and <code>vjs-lite</code> embeddings stay lean.</div>
</div>

## Shipped in `v0.0.0-alpha.5` — Errors, Results, Structured Concurrency & Resilience

| Module / Tool | Profile Support | Cargo Feature | Reference & Guides |
| --- | --- | --- | --- |
| **`vael:error`** | `vjs` & `vjs-lite` & `wasm32` | `vael-error` (default) | [`vael:error` API](/modules/vael-error/) |
| **`vael:results`** | `vjs` & `vjs-lite` & `wasm32` | `vael-results` (default; requires `vael-error`) | [`vael:results` API](/modules/vael-results/) |
| **`vael:concurrency`** | `vjs` & `vjs-lite` & `wasm32` | `vael-concurrency` (default; requires `vael-error`, `vael-results`; native timers via `timers`) | [`vael:concurrency` API](/modules/vael-concurrency/) |
| **`vael:resilience`** | `vjs` & `vjs-lite` & `wasm32` | `vael-resilience` (default; requires `vael-error`, `vael-results`, `vael-concurrency`) | [`vael:resilience` API](/modules/vael-resilience/) |
| **`vael:resilience/http`** | `vjs` & `vjs-lite` & `wasm32` | `vael-resilience` (default) | [`vael:resilience/http` API](/modules/vael-resilience-http/) |

## Shipped (Live in `v0.0.0-alpha.5`) — OS, Terminal, Formatting & Filesystem

| Module / Tool | Profile Support | Cargo Feature | Reference & Guides |
| --- | --- | --- | --- |
| **`vael:os` (`release()`)** | `vjs` & `vjs-lite` | Always in `vjs`; `vael-os` in Lite | [`vael:os` API](/modules/vael-os/) |
| **`vael:os/dirs`** | `vjs` & `vjs-lite` | Always in `vjs`; `vael-os` in Lite | [`vael:os/dirs` API](/modules/vael-os-dirs/) |
| **`vael:ansi`** | `vjs` & `vjs-lite` | `vael-ansi` (default) | [`vael:ansi` API](/modules/vael-ansi/) · [Guide](/guides/ansi-and-terminal/) |
| **`vael:fmt` (+ 5 subpaths)** | `vjs` & `vjs-lite` | `vael-fmt` (default) | [`vael:fmt` API](/modules/vael-fmt/) · [Guide](/guides/ansi-and-terminal/) |
| **`vael:fs/acl`** | `vjs` & `vjs-lite` | Always in `vjs`; `vael-fs` in Lite | [`vael:fs/acl` API](/modules/vael-fs-acl/) |

## Shipped (Live in `v0.0.0-alpha.5`) — Networking, Subprocesses, Archives, SSH & Crypto

| Module / Tool | Profile Support | Cargo Feature | Reference & Guides |
| --- | --- | --- | --- |
| **`vael:fetch`** | `vjs` (sync + async) · `vjs-lite` (sync) | `vael-fetch` (default) | [`vael:fetch` API](/modules/vael-fetch/) · [Guide](/guides/fetch-and-downloads/) |
| **`vael:exec`** | `vjs` (sync + async + `spawn`) · `vjs-lite` (sync) | `vael-exec` (default) | [`vael:exec` API](/modules/vael-exec/) · [Guide](/guides/exec-and-processes/) |
| **`vael:archive`** | `vjs` (sync + async) · `vjs-lite` (sync) | `vael-archive` (default) | [`vael:archive` API](/modules/vael-archive/) |
| **`vael:ssh` v2 (Async + `*Sync`, SFTP + `agentSocket`)** | `vjs` (async + `*Sync`) · `vjs-lite` (`*Sync`) | Always in `vjs`; `vael-ssh` in Lite (`vaeljs-std/ssh`) | [`vael:ssh` API](/modules/vael-ssh/) · [Guide](/guides/ssh-automation/) |
| **`vael:crypto` v2 (BLAKE2/BLAKE3)** | `vjs` (sync + `*Async`) · `vjs-lite` (sync) | Always in `vjs`; `vael-crypto` in Lite | [`vael:crypto` API](/modules/vael-crypto/) |

## Shipped (Live in `v0.0.0-alpha.5`) — Multi-Driver SQL, Messaging & LSP

| Module / Tool | Profile Support | Cargo Feature | Reference & Guides |
| --- | --- | --- | --- |
| **`vael:db` (SQLite + Network SQL)** | `vjs` only | `vael-db` (default SQLite) + opt-in `vael-db-postgres`, `vael-db-mysql`, `vael-db-mariadb`, `vael-db-mssql`, `vael-db-all` | [`vael:db` API](/modules/vael-db/) · [Guide](/guides/databases/) |
| **`vael:db/migrate` & `vjs db migrate`** | `vjs` only | `vael-db` (default SQLite) + opt-in `vael-db-*` | [`vael:db/migrate` API](/modules/vael-db-migrate/) · [Guide](/guides/databases/) · [CLI Docs](/cli/commands/#database-migrations-db-migrate) |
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
