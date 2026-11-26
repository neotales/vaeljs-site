---
title: Public Roadmap
description: Transparent release status for VaelJS v0.0.0-alpha.0, upcoming alpha.1–alpha.3 milestones, Vaelhoard registry gating, and the planned Playground.
---

VaelJS is developed openly with an explicit contract: ship verified features cleanly, document limits honestly, and avoid promising unbuilt integrations before their foundations exist.

:::note[Open Source & Support Policy]
VaelJS is **MIT-licensed and open source**. No paid support tiers are offered right now; community sponsorships and Bitcoin funding options will be considered after a few releases.
:::

## Shipped in `v0.0.0-alpha.0`

| Area | What Shipped |
| --- | --- |
| **Dual Runtimes** | `vjs` (V8 via `deno_core 0.413.0`) and `vjs-lite` (QuickJS-NG via `rquickjs 0.14.0`), prebuilt across 6 targets (`linux-amd64`, `linux-arm64`, `macos-arm64`, `macos-amd64`, `windows-amd64`, `windows-arm64`) with `SHA256SUMS.txt`. |
| **Erasable TypeScript** | `.ts` and `.mts` type-stripping via `deno_ast` plus `vjs types` / `vjs-lite types` profile-matched `.d.ts` emission (`vaeljs-dts`). |
| **`vael:*` Standard Library** | 20 `vael:*` modules in `vjs` and 15 sync `vael:*` modules in `vjs-lite` (`vael:http`, `vael:db` SQLite, `vael:template`, `vael:fs`, `vael:ssh`, `vael:crypto`, `vael:age`, `vael:os`, `vael:path`, `vael:chars`, `vael:strings`, `vael:slices`, `vael:test`, `vael:assert`, `vael:cron`, `vael:stdio`, `vael:console`, `vael:uuid`). |
| **`node:*` Compatibility** | Opt-outable (`--no-node-compat`) automation subset: 11 modules in `vjs`, 10 sync modules in `vjs-lite`. |
| **Zero-`node_modules` `npm:` & Remote** | Strict ESM `npm:` resolution in `vjs` backed by a read-only SHA-256/512 CAS cache, `vael.lock` v1, `.npmrc` scoped auth, and opt-in `--allow-remote` (`jsr:`, `gh:`, `https:`). (`vjs-lite` support landed on `dev` for `0.0.0-alpha.1`.) |
| **Manifests & Embedding** | Strict `vael.jsonc` parser and workspace resolver (`vaeljs-manifest`), plus embeddable `vaeljs-lite-core` with granular `--no-default-features`. |

## Upcoming Milestones (`alpha.1`–`alpha.3` & Beyond)

Release timing is quality-driven rather than calendar-locked. Planned milestones focus on footprint, OS/filesystem ergonomics, cryptography, tooling, and multi-driver database support:

### `v0.0.0-alpha.1` — Footprint, `vjs-lite` Parity & OS Ergonomics

- **`vjs-lite` `npm:` & Remote Support (landed on `dev`):** Full `npm:`, `jsr:`, `gh:`/`github:`, `https:`, `vael.lock`, `.npmrc`, URL entrypoints, and ancestor `vael.jsonc` bare import maps in `vjs-lite` and `vaeljs-lite-core` with zero Tokio/hyper via blocking `ureq` + `rustls` (opt-outable via `remote` and `npm` Cargo features).

- **Binary Size Optimization Tiers:** Dedicated stripping, thin/fat LTO, symbol-visibility pruning, and custom V8 GN flags across both `vjs` and `vjs-lite` release profiles (`eng/size`).
- **`vael:os/dirs`:** Cross-platform standard user/system directories with first-class XDG Base Directory support on Linux/macOS and `.NET Special Folders` parity on Windows.
- **`vael:crypto` BLAKE2 & BLAKE3:** Add `blake2b`, `blake2s`, and `blake3` hashing (sync + `*Async` worker-pool variants in `vjs`).

### `v0.0.0-alpha.2` — Archives, Windows ACLs & Editor Tooling

- **`vael:archive`:** Traversal-safe, bounded `tar` and `zip` reading/writing (rejecting symlinks/hardlinks escaping destination roots, path traversal, and decompression bombs).
- **`vael:fs/acl`:** Explicit Windows ACL inspection and management alongside POSIX mode helpers.
- **`vjs lsp`:** Built-in Language Server Protocol support powered by `vael.jsonc`, `vael.lock`, and embedded `vaeljs-dts` declarations.

### `v0.0.0-alpha.3` — Multi-Driver `vael:db`

- **Network SQL Drivers in `vael:db`:** Link real PostgreSQL, MySQL/MariaDB, and Microsoft SQL Server providers behind the existing strict `NetworkDbConfig` parser and `@name` / `?` lexical binding compiler (currently returning `DRIVER_UNAVAILABLE` in `alpha.0`). See the [Database API Architecture Spec](/architecture/db-api/).

### Ecosystem & Interactive Milestones (Gated / Planned)

- **Vaelhoard Private & Self-Hosted Registry (`vaelhoard.com`):**
  Support for `vael:@`, `jsr:@`, `npm:`, OCI artifacts, and signed binary release artifacts. **Explicitly gated:** Vaelhoard integration will remain gated until **[Vaelspire](https://vaelspire.com)** (OIDC/OAuth2/RBAC/workload identity) and **[Vaelguard](https://vaelguard.com)** (secrets custody and envelope encryption) are far enough along to back registry authentication and key management cleanly.
- **Interactive Playground (`vaeljs.com/playground`):**
  In-browser interactive TypeScript & `vael:*` sandbox running `vaeljs-lite-core` compiled to `wasm32` against a virtual in-memory filesystem at **$0/mo** on Cloudflare Static Assets, with optional Cloudflare Sandbox/Containers as a future upgrade path if full server-side `vjs` (`vael:http` / `vael:db`) execution is added. See the [Interactive Playground Design](/architecture/playground/).
