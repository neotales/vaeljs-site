---
title: Public Roadmap
description: Transparent release status for VaelJS v0.0.0-alpha.1, upcoming alpha.2–alpha.3 milestones, proposed stdlib contracts, Node.js compatibility, and QA/security gates.
---

VaelJS is developed openly with an explicit contract: ship verified features cleanly, document limits honestly, and avoid promising unbuilt integrations before their foundations exist.

:::note[Open Source & Support Policy]
VaelJS is **MIT-licensed and open source**. No paid support tiers are offered right now; community sponsorships and Bitcoin funding options will be considered after a few releases.
:::

## Shipped in `v0.0.0-alpha.1` (Latest Release)

`v0.0.0-alpha.1` is live on [GitHub Releases](https://github.com/neotales/vaeljs/releases/tag/v0.0.0-alpha.1) across all 6 prebuilt binary targets (`linux`/`macos`/`windows` × `amd64`/`arm64`) with `SHA256SUMS.txt`.

| Area | What Shipped |
| --- | --- |
| **Dual Runtimes** | `vjs` (V8 via `deno_core 0.413.0`) and `vjs-lite` (QuickJS-NG via `rquickjs 0.14.0`), prebuilt across 6 targets with `SHA256SUMS.txt` and profile-matched `types/`. |
| **`vjs-lite` Remote & `npm:` Parity** | Full `npm:`, `jsr:`, `gh:`/`github:`, `https:`, `vael.lock` v1, `.npmrc`, URL entrypoints, and ancestor `vael.jsonc` bare import maps in `vjs-lite` and `vaeljs-lite-core` with zero Tokio or hyper via blocking `ureq` + `rustls` (opt-outable via `remote` and `npm` Cargo features). |
| **Normalized `vael:os` Targets** | `vael:os` uses standard cross-platform OS names (`"darwin"` on macOS, `"linux"`, `"windows"`) and OCI/Go-style short `arch` names (`"amd64"`, `"arm64"`, `"386"`, `"arm"`, `"riscv64"`, `"ppc64le"`, `"ppc64"`, `"s390x"`, `"loong64"`). |
| **`vael:*` Standard Library** | 20 `vael:*` modules in `vjs` and 15 sync `vael:*` modules in `vjs-lite` (`vael:http`, `vael:db` SQLite, `vael:template`, `vael:fs`, `vael:ssh`, `vael:crypto`, `vael:age`, `vael:os`, `vael:path`, `vael:chars`, `vael:strings`, `vael:slices`, `vael:test`, `vael:assert`, `vael:cron`, `vael:stdio`, `vael:console`, `vael:uuid`). |
| **`node:*` Compatibility** | Opt-outable (`--no-node-compat`) automation subset: 11 partial modules in `vjs`, 10 sync modules in `vjs-lite`. See the [Node.js Compatibility Matrix](/architecture/node-compat-matrix/). |
| **Erasable TypeScript & Embeddability** | `.ts` and `.mts` type-stripping via `deno_ast`, `vjs types` / `vjs-lite types` profile-matched `.d.ts` emission (`vaeljs-dts`), strict `vael.jsonc` workspaces (`vaeljs-manifest`), and granular `--no-default-features` in `vaeljs-lite-core`. |

## Transparent Planning & Verification Docs

- **[Proposed Modules & API Contracts](/roadmap/proposed-modules/):** Draft TypeScript `.d.ts` API contracts and status badges for every proposed `vael:*` module (`vael:os` v2, `vael:os/dirs`, `vael:ansi`, `vael:fmt`, `vael:ssh` v2, `vael:fs/acl`, `vael:exec`, `vael:archive`, `vael:crypto` v2, `vael:fetch`, `vael:db` v2, `vael:redis`, `vael:nats`, `vael:amqp`), `vjs lsp`, and `Vaelhoard`.
- **[Node.js Compatibility Matrix](/architecture/node-compat-matrix/):** Complete audit of all 72 Node.js 22/24 built-in modules, exact shipped gaps, Tier 1/2 priorities, explicit non-goals, and WPT + upstream conformance testing plan.
- **[Validation, QA & Security Gates](/architecture/validation-and-security/):** 3-tier QA gates, Known Answer Test (KAT) targets, `cargo-fuzz` parser harnesses, SBOM/SLSA provenance, and release signing architecture.

## Upcoming Milestones (`alpha.2`–`alpha.3` & Beyond)

Release timing is quality-driven rather than calendar-locked. Planned milestones focus on footprint, OS/filesystem ergonomics, cryptography, tooling, security gates, and multi-driver database support:

### Next Hardening & Footprint Priorities

- **Binary Size Optimization Tiers:** Dedicated stripping, thin/fat LTO, symbol-visibility pruning, and custom V8 GN flags across both `vjs` and `vjs-lite` release profiles (`eng/size`).
- **Pre-Release QA & Supply-Chain Gate:** Cross-platform `cargo test` on macOS and Windows, `cargo-audit`, `cargo-deny`, `gitleaks`, CodeQL, `cargo-geiger`, SBOMs, SLSA build provenance, and `cosign`/`minisign` release signing.
- **OS Ergonomics, Formatting & Hashing:** `vael:os` v2 normalized release metadata (`id`, `variant`), `vael:os/dirs` (first-class XDG + `.NET SpecialFolder` parity), [`vael:ansi`](/roadmap/proposed-modules/#vaelansi) full ECMA-48/xterm terminal control, [`vael:fmt`](/roadmap/proposed-modules/#vaelfmt) (`@neotales/fmt` parity: `sprintf`/`printf`/`echof`/`print`/`echo`/`errorf`, `inspect`, `stripAnsiCode`, `vael:fmt/bytes`, `vael:fmt/duration`), and `vael:crypto` v2 BLAKE2/BLAKE3 hashing.

### `v0.0.0-alpha.2` — Archives, Windows ACLs & Editor Tooling

- **`vael:archive`:** Traversal-safe, bounded `tar` and `zip` reading/writing (rejecting symlinks/hardlinks escaping destination roots, path traversal, and decompression bombs).
- **[`vael:fetch`](/roadmap/proposed-modules/#vaelfetch):** Outbound HTTP/HTTPS client for API calls (`fetch`/`fetchSync` with `json`, `query`, `bearerToken`, and `res.json<T>()`) and safe streaming file downloads (`download`/`downloadSync` with temp-file staging, `maxBytes`, `expectedSha256` verification, atomic rename, and `onProgress`) across `vjs` and `vjs-lite` (`ureq` + `rustls`), with SSRF guards, cross-origin redirect auth stripping, and no implicit global `fetch`.
- **`vael:fs/acl`:** Explicit Windows DACL/ACE inspection and management alongside POSIX mode/ACL helpers.
- **[`vael:exec`](/roadmap/proposed-modules/#vaelexec) & `vael:ssh` v2:** Structured argv-only `execSync`/`spawn` with `AbortSignal` timeouts and native SFTP `upload()`/`download()` plus explicit `agentSocket` / Windows named pipe support.
- **`vjs lsp`:** Pure-Rust Language Server Protocol support powered by `vael.jsonc`, `vael.lock`, and embedded `vaeljs-dts` declarations with pluggable `tsgo`/`tsrs` type checking.

### `v0.0.0-alpha.3` — Multi-Driver `vael:db` & Messaging

- **Network SQL Drivers in `vael:db`:** Link real PostgreSQL, MySQL/MariaDB, and Microsoft SQL Server providers behind the existing strict `NetworkDbConfig` parser and `@name` / `?` lexical binding compiler (currently returning `DRIVER_UNAVAILABLE`). See the [Database API Architecture Spec](/architecture/db-api/).
- **Opt-In Messaging & Data Clients:** Feature-gated `vael:redis`, `vael:nats`, and `vael:amqp` for `vjs`.

### Ecosystem & Interactive Milestones (Gated / Planned)

- **Vaelhoard Private & Self-Hosted Registry (`vaelhoard.com`):**
  Support for `vael:@`, `jsr:@`, `npm:`, OCI artifacts, and signed binary release artifacts. **Explicitly gated:** Vaelhoard integration will remain gated until **[Vaelspire](https://vaelspire.com)** (OIDC/OAuth2/RBAC/workload identity) and **[Vaelguard](https://vaelguard.com)** (secrets custody and envelope encryption) are far enough along to back registry authentication and key management cleanly.
- **Interactive Playground (`vaeljs.com/playground`):**
  In-browser interactive TypeScript & `vael:*` sandbox running `vaeljs-lite-core` compiled to `wasm32` against a virtual in-memory filesystem at **$0/mo** on Cloudflare Static Assets, with optional Cloudflare Sandbox/Containers as a future upgrade path if full server-side `vjs` (`vael:http` / `vael:db`) execution is added. See the [Interactive Playground Design](/architecture/playground/).
