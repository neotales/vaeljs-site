---
title: "Validation, QA & Security Gates"
description: How VaelJS verifies runtime correctness, cryptographic standards, memory safety, fuzzing, SBOMs, SLSA build provenance, and release signing.
---

VaelJS is built around fail-closed validation, strict bounds, and dual-engine parity between **`vjs`** (V8) and **`vjs-lite`** (QuickJS). This page documents our concrete verification baseline, 3-tier QA gate architecture, standards Known Answer Test (KAT) targets, continuous parser fuzzing, and supply-chain security pipeline.

## Current Baseline & Safety Posture

- **Engine-neutral core crates:** Core parsers and protocol logic live in pure-Rust workspace crates (`vaeljs-crypto-core`, `vaeljs-fs-core`, `vaeljs-http-core`, `vaeljs-dbapi`, `vaeljs-ssh-core`, `vaeljs-node-core`, `vaeljs-template-core`, `vaeljs-npm`, `vaeljs-dts`, `vaeljs-manifest`, `vaeljs-remote`, `vaeljs-module-policy`, `vaeljs-builtins`).
- **Explicit `unsafe` isolation:** Core logic enforces `#![forbid(unsafe_code)]`, avoiding `unsafe` across tar/gzip extraction, SQL placeholder scanning, JSONC parsing, HTTP routing, SSH transport, and `node:*` shims. `unsafe` is isolated strictly to V8 zeroizing `ArrayBuffer` backing-store cleanup (`vaeljs-core/src/crypto_shamir.rs`) and `rquickjs` C FFI bindings (`vaeljs-lite-core`), with `#![forbid(unsafe_code)]` enforced on all pure-Rust crates.
- **Zero-`node_modules` supply-chain hygiene:** `npm:` extraction uses a custom zero-`unsafe` bounded tar/gzip parser (`vaeljs-npm`), verifies `sha512` SRI digests and read-only (`0444`) SHA-256 CAS objects, never executes lifecycle scripts (`preinstall`/`install`/`postinstall`), and excludes native `.node`/shared-library binaries.
- **1:1 `.d.ts` runtime parity:** `dts_drift` integration tests boot both `vjs` and `vjs-lite` and verify exported module names and symbols match `vaeljs-dts/types/` on every build.
- **Deterministic footprint & engine isolation:** `eng/size/check.sh` and CI graph checks guarantee QuickJS builds (`vaeljs-lite`) never pull V8, Tokio, or Hyper, and V8 builds (`vaeljs`) never pull QuickJS.

## 3-Tier QA Gate Architecture

To keep pull requests fast (~10–15 minutes) while testing cross-platform filesystem/process semantics, real external binaries, load limits, and fuzzers thoroughly, verification is organized into three tiers:

| Tier | Trigger | Scope & Required Pass Criteria |
| --- | --- | --- |
| **1. PR Gate (Fast)** | Every `push` (`dev`, `main`) & `pull_request` | `cargo fmt --check`, `cargo clippy -- -D warnings`, `cargo doc -D warnings`, `shellcheck`, `eng/size/check.sh`, `engine-isolation`, full Linux `cargo test --locked` (both default and `--no-default-features` / `--all-features` crate checks), `vjs test tests/js/shared/*.test.{js,ts}`, `vjs-lite test tests/js/shared/*.test.{js,ts}`, `vjs test examples/webapp/app.test.ts`, and fast deterministic RFC/Unicode/XSS regression vectors. |
| **2. Pre-Release Slow Gate** | `workflow_dispatch` & blocking gate before tag release publish | Full Rust `cargo test --locked` natively on **macOS** and **Windows** (exercising NTFS/APFS symlinks, Win32 UNC/device paths, CRLF handling, and platform error codes), fail-closed `macos-amd64` smoke execution, containerized interop against real **OpenSSH `sshd` / `ssh-agent`** (`vael:ssh`) and **`age` / `rage`** (`vael:age`), individual opt-in Cargo feature matrix builds, plus `cargo-audit` and `cargo-deny`. |
| **3. Nightly / Weekly Gate** | Scheduled `cron` + manual | Live HTTPS/TLS/`webpki-roots` network smoke tests (`registry.npmjs.org`, `jsr.io`, `raw.githubusercontent.com`), `vael:http` Slowloris timeout / chunked `maxBodyBytes` / 1,024-connection backpressure & FD leak soak tests, `vael:db` concurrent SQLite WAL contention & crash-recovery tests, `cargo-fuzz` + `proptest` + AddressSanitizer (`-Z sanitizer=address`), and the [Node.js conformance scorecard](/architecture/node-compat-matrix/#conformance-verification-plan). |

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
| **`vael:template`** | Contextual HTML / Go `html/template` regression vectors | Ongoing hardening of the `htmlEscape` rewriter (`else if`, `else with`, `$x =` reassignments) and strict documentation/enforcement of HTML text vs. URL/JS/CSS attribute contexts. |

## Continuous Parser Fuzzing (`cargo-fuzz`)

Untrusted-input parsers are isolated in a workspace-excluded `fuzz/` crate (`libfuzzer-sys` + `arbitrary`) so release builds carry zero fuzzer dependencies while PR smoke and nightly deep fuzzing (`ASan`) exercise 7+ parser surfaces:

1. **`fuzz_manifest_jsonc` (`vaeljs-manifest`):** BOM accounting, 1 MiB / 128-depth limits, unterminated comments, trailing commas, and duplicate-key rejection.
2. **`fuzz_npm_tarball` & `fuzz_npm_specifier_exports_lock` (`vaeljs-npm`):** Truncated USTAR/PAX tar headers, bounded entry allocation, symlink/hardlink/`..` traversal rejection, `package.json` `exports`, SemVer ranges, `.npmrc` parsing, and `vael.lock` validation.
3. **`fuzz_remote_specifiers` (`vaeljs-remote`):** `https:`, `jsr:`, and `gh:`/`github:` normalization, scheme/userinfo rejection, cache metadata parsing, and zero secret-echoing in diagnostics.
4. **`fuzz_http_core` (`vaeljs-http-core`):** `ServeMux` precedence (`literal > {param} > {wildcard...}`), cookie parsing/CRLF rejection, and static path containment (`%2e%2e`, `\`, NUL).
5. **`fuzz_dbapi_bind` (`vaeljs-dbapi`):** Lexical `@name` / `?` rewriting across SQLite, PostgreSQL, MySQL, and SQL Server comment/string/dollar-quote rules, ensuring multi-statement smuggling and mixed placeholders fail closed.
6. **`fuzz_template_syntax` (`vaeljs-template-core`):** Nested `if`/`range`/`with`/`else` rewrites and deterministic `TemplateOptions` bounds (`maxSourceLength`, `maxNestingDepth`, `maxOutputLength`, `maxIterations`, `maxFunctionCalls`).
7. **`fuzz_crypto_wire` (`vaeljs-crypto-core`):** Truncated/bit-flipped `NEO1` envelopes, malformed bcrypt hashes, and GF(256) Shamir split/combine round-trip properties (`1 <= k <= n <= 255`).
8. **`fuzz_node_url_path` (`vaeljs-node-core`):** WHATWG `URL` / `fileURLToPath` smuggling (`%00`, `%2f`, `%5c`) and cross-platform Win32 UNC/drive/POSIX path normalization.

## Security Scans, SBOMs & Release Provenance

Release automation follows strict least-privilege (`permissions: contents: read` on build/test jobs, `40`-character commit-SHA pinned GitHub Actions, and clean builds without cross-workflow Rust target cache reuse or mutable release-tag deletion):

- **Advisory & Policy Gates (`cargo-audit` + `cargo-deny`):** Checked daily and on every PR/tag against both `vjs` and `vjs-lite` dependency graphs across all 6 target triples — blocking `RUSTSEC-*` advisories, yanked crates, unallowlisted licenses, unknown git/registry sources, and banned legacy C stacks (`openssl*`, `native-tls`, `tar`, `ssh2`).
- **Secret Scanning (`gitleaks` + GitHub Push Protection):** Scans PR diffs and full git history with explicit path/fingerprint allowlists restricted strictly to synthetic test fixtures.
- **SAST & `unsafe` Regression (`CodeQL` + `cargo-geiger`):** Runs CodeQL (`security-extended`) over both Rust crates and built-in JS/TS glue (`node_compat.js`, `vael:http` JS router), paired with `cargo-geiger` baseline checks preventing unreviewed `unsafe` introduction.
- **Per-Runtime SBOMs (CycloneDX + SPDX):** Generates `vjs-<tag>.cdx.json` / `.spdx.json` and `vjs-lite-<tag>.cdx.json` / `.spdx.json` from the locked dependency graphs on every tagged release.
- **SLSA Build Provenance & Dual Signing (`cosign` + `minisign`):** Attaches GitHub Artifact Build Provenance and SBOM attestations (`actions/attest-build-provenance`, `actions/attest-sbom`), keyless Sigstore `cosign` bundles for OIDC verification, and offline-verifiable `minisign` signatures over `SHA256SUMS.txt`.
