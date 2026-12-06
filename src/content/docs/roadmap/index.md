---
title: Public Roadmap
description: Transparent release status for VaelJS v0.0.0-alpha.5 (latest tagged release), crates.io publication, M1–M10 shipped deliverables, and gated future milestones.
---

VaelJS is developed openly with an explicit contract: ship verified features cleanly, document limits honestly, and avoid promising unbuilt integrations before their foundations exist.

:::note[Open Source & Support Policy]
VaelJS is **MIT-licensed and open source**. No paid support tiers are offered right now; community sponsorships and Bitcoin funding options will be considered after a few releases.
:::

## Shipped in `v0.0.0-alpha.5` (Latest Tagged Release)

`v0.0.0-alpha.5` is live on [GitHub Releases](https://github.com/neotales/vaeljs/releases/tag/v0.0.0-alpha.5) across all 6 prebuilt binary targets (`linux`/`macos`/`windows` × `amd64`/`arm64`) with **24 release assets** (20 archives including `.tar.zst`, 3 SBOMs, and `SHA256SUMS.txt`), SLSA build provenance, SPDX SBOM attestations, and **15/15 workspace crates published on [crates.io](https://crates.io/crates/vaeljs-lite-core)** at `0.0.0-alpha.5` via automated GitHub OIDC Trusted Publishing.

| Area | What Shipped in `v0.0.0-alpha.5` |
| --- | --- |
| **Five Shared Resilience & Concurrency Modules** | [`vael:error`](/modules/vael-error/) (15 exports), [`vael:results`](/modules/vael-results/) (23 exports), [`vael:concurrency`](/modules/vael-concurrency/) (19 exports), [`vael:resilience`](/modules/vael-resilience/) (12 exports), and [`vael:resilience/http`](/modules/vael-resilience-http/) (3 exports) — enabled by default in both `vaeljs-core`, `vaeljs-lite-core`, and `vaeljs-playground-wasm` (27 `vael:*` modules in Playground). |
| **Zero-Tokio Native Timers in `vjs-lite`** | `TimerQueue` (`timers` feature, default on native `vaeljs-lite-core`) enables `sleep`, `timeout`, and `CancellationSignal.timeout` on native `vjs-lite` (`hasTimers === true`) without pulling Tokio (`wasm32` / `--no-default-features` report `hasTimers === false` and reject with `VAEL_CONCURRENCY_NO_TIMER`). |
| **crates.io Trusted Publishing (15/15 Crates)** | All **15/15** workspace crates published on `crates.io` at `0.0.0-alpha.5` via automated GitHub OIDC Trusted Publishing (`vaeljs-core`, `vaeljs-lite-core`, `vaeljs-std`, `vaeljs-dts`, `vaeljs-manifest`, `vaeljs-npm`, and sibling workspace crates). |
| **Full `vael:*` & `node:*` Surface + Tooling** | **80 modules** in `vjs` (41 `vael:*` + 39 `node:*`) and **59 modules** in `vjs-lite` (32 `vael:*` + 27 sync/pure-JS `node:*`), `.ts`/`.mts` stripping via `deno_ast`, `vael.jsonc` workspaces, `vjs types`, `vjs lsp`, and `vjs db migrate`. |

## Earlier Alpha Releases (`v0.0.0-alpha.4` & M1–M9 in `v0.0.0-alpha.3`)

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
  - **Docs & Scorecard Sync (Done):** Complete 80-module API reference, live Node.js `v22.14.0` + WPT conformance scorecard, and practical How-To guides.
  - **Interactive Wasm Playground (Live at [`/playground/`](/playground/)):** In-browser TypeScript & `vael:*` sandbox powered by `vaeljs-lite-core` compiled to `wasm32` (27 `vael:*` modules) against a virtual in-memory filesystem at **$0/mo** on Cloudflare Static Assets. See the [Interactive Playground Design](/architecture/playground/).

## Deferred & Gated Future Milestones

- **Deno-Style Runtime Permissions (`--allow-read` / `--allow-net` / `--allow-run`):** Deliberately deferred until after the core module surface and crate boundaries stabilize.
- **Vaelhoard Private & Self-Hosted Registry (`vaelhoard.com`):** Support for `vael:@`, `jsr:@`, `npm:`, OCI artifacts, and signed binaries remains **explicitly gated** until **[Vaelspire](https://vaelspire.com)** (OIDC/OAuth2/RBAC/workload identity) and **[Vaelguard](https://vaelguard.com)** (secrets custody and envelope encryption) ship the underlying identity and key-custody primitives.
- **Community Sponsorships:** Open-source sponsorships and Bitcoin funding options will be considered after upcoming alpha releases stabilize.

## Verification & Architecture Docs

- **[Module Reference Overview](/modules/overview/):** Complete index of all 80 `vael:*` and `node:*` modules.
- **[Node.js Compatibility Matrix](/architecture/node-compat-matrix/):** Live Node `v22.14.0` & WPT URL conformance scorecard across all 39 `vjs` / 27 `vjs-lite` modules.
- **[Validation, QA & Security Gates](/architecture/validation-and-security/):** 3-tier QA gates, Known Answer Test (KAT) targets, `cargo-fuzz` parser harnesses, SBOM/SLSA provenance, and release signing architecture.
