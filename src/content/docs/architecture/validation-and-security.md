---
title: "Validation, QA & Security Gates"
description: How VaelJS verifies runtime correctness, cryptographic standards, memory safety, fuzzing, SBOMs, SLSA build provenance, and release signing.
---

VaelJS is built around fail-closed validation, strict bounds, and dual-engine parity between **`vjs`** (V8) and **`vjs-lite`** (QuickJS). This page documents our concrete verification baseline, 3-tier QA gate architecture, standards Known Answer Test (KAT) targets, continuous parser fuzzing, and supply-chain security pipeline.

## Current Baseline & Safety Posture

- **Engine-neutral core crates:** Core parsers and protocol logic live in pure-Rust workspace crates (`vaeljs-std` with `default = []` and feature-gated subsystems — `archive`, `crypto`, `darwin`, `darwin-plist`, `dotenv`, `env`, `exec`, `fetch`, `freebsd`, `fs`, `html`, `http`, `linux`, `os`, `platform-facades`, `ssh`, `template`, `unix`, `win32`, `win32-pe` — alongside `vaeljs-dbapi`, `vaeljs-messaging-core`, `vaeljs-node-core`, `vaeljs-npm`, `vaeljs-dts`, `vaeljs-manifest`, `vaeljs-remote`, `vaeljs-module-policy`, `vaeljs-builtins`).
- **Explicit `unsafe` isolation:** Core parser and protocol crates enforce `#![forbid(unsafe_code)]`, avoiding `unsafe` across tar/gzip extraction, SQL placeholder scanning, JSONC parsing, HTTP routing, SSH transport, `vael:html`, `vael:os/env`, `vael:dotenv`, `vael:win32/pe`, `vael:darwin/plist`, and `node:*` shims. `vaeljs-std` enforces `#![deny(unsafe_code)]` at the crate root (and `#[forbid(unsafe_code)]` on pure-Rust modules such as `archive`, `crypto`, `darwin::plist`, `dotenv`, `env`, `html`, and `win32::pe`), isolating `unsafe` strictly to host OS FFI bindings, V8 zeroizing `ArrayBuffer` backing-store cleanup (`vaeljs-core/src/crypto_shamir.rs`), and `rquickjs` C FFI bindings (`vaeljs-lite-core`).
- **Zero-`node_modules` supply-chain hygiene:** `npm:` extraction uses a custom zero-`unsafe` bounded tar/gzip parser (`vaeljs-npm`), verifies `sha512` SRI digests and read-only (`0444`) SHA-256 CAS objects, never executes lifecycle scripts (`preinstall`/`install`/`postinstall`), and excludes native `.node`/shared-library binaries.
- **1:1 `.d.ts` runtime parity:** `dts_drift` integration tests boot both `vjs` and `vjs-lite` and verify exported module names and symbols match `vaeljs-dts/types/` on every build.
- **Deterministic footprint & engine isolation:** `eng/size/check.sh` and CI graph checks guarantee QuickJS builds (`vaeljs-lite`) never pull V8, Tokio, or Hyper, and V8 builds (`vaeljs`) never pull QuickJS.

## 3-Tier QA Gate Architecture

To keep pull requests fast (~10–15 minutes) while testing cross-platform filesystem/process semantics, real external binaries, load limits, and fuzzers thoroughly, verification is organized into three tiers:

| Tier | Trigger | Scope & Required Pass Criteria |
| --- | --- | --- |
| **1. PR Gate (Fast)** | Every `push` (`dev`, `main`) & `pull_request` | `cargo fmt --check`, `cargo clippy -- -D warnings`, `cargo doc -D warnings`, `shellcheck`, `eng/size/check.sh`, `engine-isolation`, full Linux `cargo test --locked` (both default and `--no-default-features` / `--all-features` crate checks), `vjs test tests/js/shared/*.test.{js,ts}`, `vjs-lite test tests/js/shared/*.test.{js,ts}`, `vjs test examples/webapp/app.test.ts`, and fast deterministic RFC/Unicode/XSS regression vectors. |
| **2. Pre-Release Slow Gate** | `workflow_dispatch` & blocking gate before tag release publish | Full Rust `cargo test --locked` natively on **macOS** and **Windows** (exercising NTFS/APFS symlinks, Win32 UNC/device paths, CRLF handling, and platform error codes), fail-closed `macos-amd64` smoke execution, containerized interop against real **OpenSSH `sshd` / `ssh-agent`** (`vael:ssh`) and **`age` / `rage`** (`vael:age`), individual opt-in Cargo feature matrix builds, plus `cargo-audit` and `cargo-deny`. |
| **3. Nightly / Scheduled Gate** | Scheduled `cron` + manual | Live read-only HTTPS/TLS/`webpki-roots` network smoke tests (`registry.npmjs.org` via `vael:fetch` + `npm:`, `jsr.io` via `jsr:`, and `raw.githubusercontent.com` via `--allow-remote` HTTPS in `.github/workflows/nightly-smoke.yml`), plus daily RustSec (`cargo-audit`), `cargo-deny`, `gitleaks`, and `CodeQL` scans in `.github/workflows/security.yml`. Nightly ASan `cargo-fuzz` runs are planned post-alpha. |

## Standards & Known Answer Test (KAT) Targets

Every cryptographic, encoding, and text-processing primitive is pinned to authoritative external vectors:

| Surface | Standards / Corpus | What Is Verified |
| --- | --- | --- |
| **`vael:crypto` HMAC & PBKDF2** | **RFC 4231** (Cases 1–7) & **RFC 6070 / RFC 7914** | Full HMAC-SHA-256/384/512 vectors including keys larger than the hash block size (131-byte keys), plus multi-block PBKDF2 (`dkLen > hLen`) and long passwords. |
| **`vael:crypto` AES-256** | **NIST SP 800-38D** | AES-256-GCM authenticated encryption including empty-plaintext/empty-AAD vectors, tag verification, and CBC PKCS#7 boundary padding tests. |
| **`vael:crypto` bcrypt** | **Openwall `crypt_blowfish`** | `$2a$`, `$2b$`, and `$2y$` constant-time verification vectors, 8-bit character handling, cost bounds (`4..=16`), and explicit rejection of `$2x$` and >72-byte passwords. |
| **`vael:age`** | **C2SP `age` CCTV** | Malformed headers, non-canonical base64 padding, STREAM 64 KiB chunk boundaries and final-chunk authentication, trailing garbage rejection, and external `age` / `rage` CLI round-trips. |
| **`vael:uuid`** | **RFC 9562** (Appendix A.4 / A.7) | Canonical UUID v4/v7 layout, variant/version bitfields, 48-bit Unix millisecond timestamps, and multi-threaded burst uniqueness. |
| **`vael:strings` & `vael:chars`** | **Unicode 16.0.0** (`CaseFolding-16.0.0.txt`, `UnicodeData-16.0.0.txt`) | Exhaustive verification across all `0..0x11_0000` Unicode scalar values so case folding and General_Category predicates never silently drift across Rust compiler upgrades. |
| **`vael:template`** | Contextual HTML / Go `html/template` regression vectors | Completed contextual HTML5/URL/JS/CSS auto-escaping (`html_escape` / `htmlEscape: true` across text, quoted/unquoted attributes, URL scheme validation, `<script>`, `<style>`, comments, `else if`, `else with`, and variable reassignments) and bounded Sprig resource limits (`maxSourceLength`, `maxNestingDepth`, `maxOutputLength`, `maxIterations`, `maxFunctionCalls`). |

## Deterministic Parser Fuzzing (`test-shared-crates` + `fuzz/`)

Untrusted-input parsers are covered by **13 deterministic fuzz/property test harnesses** running on every PR and push in `.github/workflows/ci.yml` (`test-shared-crates`), paired with 13 matching standalone `libfuzzer-sys` targets in the workspace-excluded `fuzz/` crate (keeping release builds free of fuzzer dependencies; nightly ASan `cargo-fuzz` runs are planned post-alpha):

1. **`jsonc` (`vaeljs-manifest` / `--test fuzz_jsonc`):** BOM accounting, 1 MiB / 128-depth limits, unterminated comments, trailing commas, `Manifest::parse`, and duplicate-key rejection.
2. **`archives` (`vaeljs-std` `archive` / `--test fuzz_archives`):** Format detection and bounded `unpack_bytes` (`tar`, `tar.gz`, `tar.zst`, `zip`) under `ArchiveLimits`.
3. **`semver_exports` (`vaeljs-npm` / `--test fuzz_semver_exports`):** SemVer (`NpmVersion`, `NpmRange`, `VersionConstraint`, `NpmSpecifier`) and `package.json` `exports` resolution.
4. **`npmrc` (`vaeljs-npm` / `--test fuzz_npmrc`):** `.npmrc` parsing (`parse` and untrusted `parse_project` auth isolation).
5. **`jsr_url` (`vaeljs-remote` / `--test fuzz_jsr_url`):** JSR specifiers/metadata, `github_url`, and HTTPS URL validation.
6. **`http_router_cookies` (`vaeljs-std` `http` / `--test fuzz_http_router_cookies`):** `Router` precedence (`literal > {param} > {wildcard...}`), `Cookie` parsing, and `Set-Cookie` validation/CRLF rejection.
7. **`sql_rewriter` (`vaeljs-dbapi` / `--test fuzz_sql_rewriter`):** Lexical `@name` / `?` `compile` across SQLite, PostgreSQL, MySQL, and MSSQL dialects, ensuring multi-statement smuggling and mixed placeholders fail closed.
8. **`templates` (`vaeljs-std` `template` / `--test fuzz_templates`):** Template compilation/rendering, HTML5 contextual auto-escaping, and deterministic `TemplateOptions` resource bounds.
9. **`crypto_envelopes` (`vaeljs-std` `crypto` / `--test fuzz_crypto_envelopes`):** `NEO1` envelopes, AES-GCM/CBC ciphers, Shamir split/combine, BLAKE, HKDF, scrypt, and bcrypt validation.
10. **`win32_pe` (`vaeljs-std` `win32-pe` / `--test fuzz_win32_pe`):** Bounded PE32/PE32+ `VS_VERSIONINFO` resource parsing over arbitrary byte slices.
11. **`darwin_plist` (`vaeljs-std` `darwin-plist` / `--test fuzz_darwin_plist`):** XML and binary `bplist00` property list parsing and 32 MiB DAG decoding bounds.
12. **`linux_mounts` (`vaeljs-std` `linux` / `--test fuzz_linux_mounts`):** Bounded `/proc/self/mountinfo` parsing and mount-point unescaping.
13. **`html` (`vaeljs-std` `html` / `--test fuzz_html`):** `dom_query` HTML5 parsing, CSS selector queries, and bounded DOM mutations.

## Security Scans, SBOMs & Release Provenance

CI and release automation follow strict least-privilege (`permissions: contents: read` on build/test jobs, `40`-character commit-SHA pinned GitHub Actions, and cold release builds without cross-workflow Rust target cache reuse or mutable release-tag deletion), implemented in `.github/workflows/security.yml` and `.github/workflows/release.yml`:

- **Advisory & Policy Gates (`cargo-audit` + `cargo-deny`):**
  - `cargo-audit` scans the root `Cargo.lock`, `vaeljs-playground-wasm/Cargo.lock`, `examples/embed-v8/Cargo.lock`, and `examples/embed-lite-tokio/Cargo.lock` (failing on warnings and yanked crates).
  - `cargo-deny` checks advisories, bans, licenses, and sources across the full workspace (`--workspace --all-features`), `vaeljs-lite`, `vaeljs-playground-wasm`, `examples/embed-v8`, and `examples/embed-lite-tokio` (blocking `RUSTSEC-*` advisories, yanked crates, unallowlisted licenses, unknown git/registry sources, and banned stacks such as `openssl*`, `native-tls`, `tar`, `ssh2`).
- **Secret Scanning (`gitleaks`):** Scans PR diffs and full git history on push/PR/schedule/release with explicit allowlists restricted to synthetic test fixtures.
- **Static Analysis (`CodeQL`):** Runs CodeQL (`security-extended,security-and-quality`) over both `rust` and `javascript-typescript`.
- **SBOMs & Checksums (`release.yml`):** Generates CycloneDX SBOMs (`vjs-<tag>.cdx.json`, `vjs-lite-<tag>.cdx.json`), a workspace SPDX SBOM (`vaeljs-<tag>.spdx.json`), and verified `SHA256SUMS.txt` covering all release archives and SBOMs.
- **SLSA Build Provenance & SBOM Attestations (`release.yml`):** Attaches GitHub Artifact Build Provenance (`actions/attest-build-provenance`) for all archives, SBOMs, and `SHA256SUMS.txt`, plus SPDX SBOM attestations (`actions/attest`) for all release archives.
- **Planned Post-Alpha Enhancements:** Automated `cargo-geiger` unsafe-audit baselines, keyless Sigstore `cosign` bundles, and offline `minisign` signatures over `SHA256SUMS.txt` are planned post-alpha additions and are not yet run in CI.
