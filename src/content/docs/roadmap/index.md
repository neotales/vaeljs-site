---
title: Public Roadmap
description: Transparent release status for VaelJS v0.0.0-alpha.4 (latest tagged release), M1–M9 shipped deliverables, M10 Playground launch, and gated future milestones.
---

VaelJS is developed openly with an explicit contract: ship verified features cleanly, document limits honestly, and avoid promising unbuilt integrations before their foundations exist.

:::note[Open Source & Support Policy]
VaelJS is **MIT-licensed and open source**. No paid support tiers are offered right now; community sponsorships and Bitcoin funding options will be considered after a few releases.
:::

## Shipped in `v0.0.0-alpha.4` (Latest Tagged Release)

`v0.0.0-alpha.4` is live on [GitHub Releases](https://github.com/neotales/vaeljs/releases/tag/v0.0.0-alpha.4) across all 6 prebuilt binary targets (`linux`/`macos`/`windows` × `amd64`/`arm64`) with **24 release assets** (20 archives including `.tar.zst`, 3 SBOMs, and `SHA256SUMS.txt`) plus SLSA build provenance and SPDX SBOM attestations.

| Area | What Shipped in `v0.0.0-alpha.4` |
| --- | --- |
| **Dual Runtimes** | `vjs` (V8 via `deno_core 0.413.0`) and `vjs-lite` (QuickJS-NG via `rquickjs 0.15.0`), prebuilt across 6 targets (`.tar.gz` / `.tar.zst` / `.zip`) with 3 SBOMs, `SHA256SUMS.txt`, SLSA provenance/SPDX attestations, and profile-matched `types/`. |
| **`vjs-lite` Remote & `npm:` Parity** | Full `npm:`, `jsr:`, `gh:`/`github:`, `https:`, `vael.lock` v1, `.npmrc`, URL entrypoints, and ancestor `vael.jsonc` bare import maps in `vjs-lite` and `vaeljs-lite-core` with zero Tokio or hyper via blocking `ureq` + `rustls` (opt-outable via `remote` and `npm` Cargo features). |
| **Normalized `vael:os` Targets** | `vael:os` uses standard cross-platform OS names (`"darwin"`, `"linux"`, `"windows"`) and OCI/Go-style short `arch` names (`"amd64"`, `"arm64"`, `"386"`, `"arm"`, `"riscv64"`, `"ppc64le"`, `"ppc64"`, `"s390x"`, `"loong64"`). |
| **Full `vael:*` & `node:*` Surface + Tooling** | 75 modules in `vjs` (36 `vael:*` + 39 `node:*`) and 54 modules in `vjs-lite` (27 sync `vael:*` + 27 sync/pure-JS `node:*`), `.ts`/`.mts` stripping via `deno_ast`, `vael.jsonc` workspaces, `vjs types`, `vjs lsp`, and `vjs db migrate`. |

## Shipped Milestones (M1–M9 in `v0.0.0-alpha.3`)

All M1–M9 standard-library, Node.js compatibility, multi-driver SQL, messaging, and LSP deliverables are live in `v0.0.0-alpha.3`:

| Milestone | Status | Delivered |
| --- | --- | --- |
| **M1 — Hardening & Size** | **Shipped** | Release stripping, LTO, symbol-visibility pruning, `cargo-deny` / `gitleaks` / security gates, and fuzz harnesses (`eng/size`, `fuzz/`). |
| **M2 — OS, Formatting & Crypto v2** | **Shipped** | [`vael:os`](/modules/vael-os/) (`release()`), [`vael:os/dirs`](/modules/vael-os-dirs/), [`vael:ansi`](/modules/vael-ansi/), [`vael:fmt`](/modules/vael-fmt/) (+ 5 subpaths), and [`vael:crypto`](/modules/vael-crypto/) BLAKE2/BLAKE3. |
| **M3 — Archives, Fetch, Exec, ACL & SSH v2** | **Shipped** | [`vael:archive`](/modules/vael-archive/), [`vael:fetch`](/modules/vael-fetch/), [`vael:exec`](/modules/vael-exec/) (`Command`, `PathFinder`, `addLogger`, `lockFile*`), [`vael:fs/acl`](/modules/vael-fs-acl/), and [`vael:ssh`](/modules/vael-ssh/) async-first (`vjs`) + `*Sync` (`vjs` & `vjs-lite`), native SFTP, `agentSocket`, and Windows named pipe. |
| **M4 — Node.js Tier 1 (14 Modules)** | **Shipped** | [`node:assert`](/modules/node-assert/), [`node:assert/strict`](/modules/node-assert-strict/), [`node:events`](/modules/node-events/), [`node:querystring`](/modules/node-querystring/), [`node:stream`](/modules/node-stream/) (+ `consumers`, `promises`, `web`), [`node:string_decoder`](/modules/node-string-decoder/), [`node:timers`](/modules/node-timers/), [`node:timers/promises`](/modules/node-timers-promises/), [`node:util`](/modules/node-util/), [`node:util/types`](/modules/node-util-types/), [`node:zlib`](/modules/node-zlib/). |
| **M5 — Node.js Tier 2 (14 Modules) & Conformance** | **Shipped** | [`node:async_hooks`](/modules/node-async-hooks/), [`node:console`](/modules/node-console/), [`node:diagnostics_channel`](/modules/node-diagnostics-channel/), [`node:dns`](/modules/node-dns/), [`node:dns/promises`](/modules/node-dns-promises/), [`node:http`](/modules/node-http/), [`node:https`](/modules/node-https/), [`node:module`](/modules/node-module/), [`node:net`](/modules/node-net/), [`node:perf_hooks`](/modules/node-perf-hooks/), [`node:readline`](/modules/node-readline/), [`node:readline/promises`](/modules/node-readline-promises/), [`node:tls`](/modules/node-tls/), [`node:tty`](/modules/node-tty/) + Node `v22.14.0` / WPT conformance suite. |
| **M6 — Multi-Driver `vael:db` & Migrations** | **Shipped** | Opt-in Cargo driver features `vael-db-postgres`, `vael-db-mysql`, `vael-db-mariadb`, `vael-db-mssql`, `vael-db-all`, zero-ORM fluent query builder, `sql` tagged templates, savepoints, rich types in [`vael:db`](/modules/vael-db/), [`vael:db/migrate`](/modules/vael-db-migrate/), and `vjs db migrate`. |
| **M7 — Opt-In Messaging Clients** | **Shipped** | Feature-gated Tokio clients [`vael:redis`](/modules/vael-redis/), [`vael:nats`](/modules/vael-nats/), and [`vael:amqp`](/modules/vael-amqp/) (`vael-messaging`). |
| **M8 — Language Server (`vjs lsp`)** | **Shipped** | Pure-Rust `vaeljs-lsp` with subprocess `--parse-worker` crash isolation, `vael.jsonc`/`vael.lock` resolution, and embedded `vaeljs-dts` diagnostics ([CLI Docs](/cli/commands/#language-server-lsp)). |
| **M9 — Expanded `vaeljs-dts` & Drift Gates** | **Shipped** | Full 75-module `Profile::V8` and 54-module `Profile::Lite` declarations verified 1:1 against runtime exports. |

## Launched (M10)

- **M10 — `vaeljs.com` Docs Sync & Interactive Playground (`/playground/`):**
  - **Docs & Scorecard Sync (Done):** Complete 75-module API reference, live Node.js `v22.14.0` + WPT conformance scorecard, and practical How-To guides.
  - **Interactive Wasm Playground (Live at [`/playground/`](/playground/)):** In-browser TypeScript & `vael:*` sandbox powered by `vaeljs-lite-core` compiled to `wasm32` against a virtual in-memory filesystem at **$0/mo** on Cloudflare Static Assets. See the [Interactive Playground Design](/architecture/playground/).

## Deferred & Gated Future Milestones

- **crates.io Publishing:** Crate publication for `vaeljs-core`, `vaeljs-lite-core`, `vaeljs-std`, `vaeljs-dts`, `vaeljs-manifest`, `vaeljs-npm`, and sibling workspace crates is planned after M1–M10 stabilization and tag cutting.
- **Deno-Style Runtime Permissions (`--allow-read` / `--allow-net` / `--allow-run`):** Deliberately deferred until after the core module surface and crate boundaries stabilize.
- **Vaelhoard Private & Self-Hosted Registry (`vaelhoard.com`):** Support for `vael:@`, `jsr:@`, `npm:`, OCI artifacts, and signed binaries remains **explicitly gated** until **[Vaelspire](https://vaelspire.com)** (OIDC/OAuth2/RBAC/workload identity) and **[Vaelguard](https://vaelguard.com)** (secrets custody and envelope encryption) ship the underlying identity and key-custody primitives.
- **Community Sponsorships:** Open-source sponsorships and Bitcoin funding options will be considered after upcoming alpha releases stabilize.

## Verification & Architecture Docs

- **[Module Reference Overview](/modules/overview/):** Complete index of all 75 `vael:*` and `node:*` modules.
- **[Node.js Compatibility Matrix](/architecture/node-compat-matrix/):** Live Node `v22.14.0` & WPT URL conformance scorecard across all 39 `vjs` / 27 `vjs-lite` modules.
- **[Validation, QA & Security Gates](/architecture/validation-and-security/):** 3-tier QA gates, Known Answer Test (KAT) targets, `cargo-fuzz` parser harnesses, SBOM/SLSA provenance, and release signing architecture.
