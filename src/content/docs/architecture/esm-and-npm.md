---
title: ESM & npm Resolution
description: "Design and implemented architecture of zero-node_modules npm: resolution, vael.lock v2, confined npm: CommonJS and require(esm), import attributes, CAS caching, and .npmrc auth in vjs and vjs-lite."
---

This document captures the resolution contract behind `vaeljs-npm` and `vaeljs-remote` in `vjs` (`v0.0.0-alpha.0`) and `vjs-lite` (`0.0.0-alpha.1`), the `v0.0.0-alpha.12` additions (`vjs add` / `vjs install`, `vael.lock` v2, confined `npm:` CommonJS), and the `v0.0.0-alpha.13` additions (bare `npm:` names in `add`, abbreviated packuments, optional-dependency filtering, batched CAS durability, confined `require(esm)`, `npm://` URL handling, and import attributes). User scripts stay strict ESM. Nothing creates `node_modules`. Lifecycle scripts never run.

:::note[Implementation Status]
Core zero-`node_modules` ESM `npm:` loading, SHA-256/512 CAS caching, `vael.lock`, `.npmrc` scoped registry auth, `package.json` `dependencies` / `#imports`, opt-outable `node:*` compatibility modules, and opt-in `jsr:` / `gh:` / `https:` imports shipped in **`vjs`** in `v0.0.0-alpha.0` and in **`vjs-lite`** in **`0.0.0-alpha.1`** with zero Tokio/hyper via blocking `ureq` + `rustls`. **`v0.0.0-alpha.12`** adds confined `npm:` CommonJS (opt out with `--no-npm-cjs`), `vael.lock` v2, and offline CAS loads for locked `jsr:` and package-form `github:`. **`v0.0.0-alpha.13`** adds confined synchronous `require(esm)`, `npm://` `fileURLToPath` / `createRequire`, `import ... with { type: "json" | "text" | "bytes" }`, and the resolver/cache performance work described below.
:::

## Scope & Design Boundaries

Three capabilities are kept strictly separate so enabling one does not silently pull in the others:

1. **ESM `npm:` packages (`vaeljs-npm`):** Resolution, verified CAS extraction, and execution of strict ESM package graphs.
2. **`node:*` compatibility (`vaeljs-node-core`):** Separately opt-outable (`--no-node-compat`), **54** modules on `vjs` and native `vjs-lite` (`52` without `timers`) in `v0.0.0-alpha.18`. Native Web globals are enabled by default; native `TextEncoder`, `TextDecoder`, WHATWG `URL`/`URLSearchParams`, and a WebCrypto subset stay available with `--no-node-compat`, while only five Node-specific globals require `--node-globals`. Networking, QUIC, SQLite, FFI, and REPL compatibility modules are omitted on `wasm32`; see [Node Compatibility Matrix](/architecture/node-compat-matrix/).
3. **Project `package.json` & `vael.jsonc`:** Local projects can consume `package.json` `dependencies` and `#imports` alongside `vael.jsonc` `imports` and `workspaces`, without creating a `node_modules` tree.

**Deliberate non-goals (fail closed):**

- **No user-script CommonJS:** Entry scripts and project files stay strict ESM. `.cjs` / `.cts` entrypoints, `require()` in user code, and `createRequire()` on a normal user path are rejected (`ERR_UNSUPPORTED`) unless `--local-cjs-root <dir>` (`RuntimeOptions::with_local_cjs_root`, `v0.0.0-alpha.16`) opts in to a confined local directory. **`v0.0.0-alpha.12`** evaluates CommonJS inside a resolved `npm:` package. **`v0.0.0-alpha.13`** allows synchronous `require(esm)` and `createRequire("npm://...")` inside that same graph only. `--no-npm-cjs` restores the old package-file rejection without disabling `npm:` ESM. N-API `.node` addons are excluded from `npm:` CAS extraction (and opt-in `--allow-native` is local-file V8-only).
- **No lifecycle scripts or npm native addons:** `preinstall`, `install`, `postinstall`, and `prepare` scripts never run; `.node`, `.dll`, `.so`, `.so.*`, `.dylib`, `.exe`, and `.wasm` binaries are excluded from CAS extraction.
- **No `node_modules` directory:** Packages live exclusively in the verified content-addressed store.

## Resolution Contract

In `v0.0.0-alpha.14`–`alpha.16`, source-SCC cycle breaking precedes Kahn topological peer resolution. Transitive `npm:` alias peers are retried; diamond memoization is budgeted; `../..` roots are probed; oversized packuments can fall back to single-version metadata; verified `npm:` package contents are mounted read-only in `node:fs`; CJS-package JSON root entrypoints expose an ESM facade; and cold registry fetches have a separate 128 MiB body budget. CJS export discovery and pre-parse JS/TS structural preflight are bounded. The CJS wrapper uses engine-native zero-argument default parameters. These changes preserve confinement rather than widening filesystem or loader access.

1. **Canonical scheme separation:**
   - Bare names (`"fs"`, `"lodash"`) belong to `vael.jsonc` `imports`, `package.json` `dependencies`/`#imports`, or workspace packages — never to `vael:*` or `node:*` built-ins.
   - Built-ins require canonical `vael:*` or `node:*` specifiers.
   - `npm:name@range/subpath` and `npm:@scope/name@range/subpath` resolve via exact versions, npm semver ranges, or dist-tags.
2. **Peer-aware graph identity:**
   - Bare imports *inside* a package resolve strictly against that package's declared dependency graph (never a global latest fallback).
   - Module instances are keyed by graph-instance identity (including resolved peer bindings) and canonical module path so one package artifact bound to two different peers never shares mutable module state.
3. **Conditional `exports` & `#imports`:**
   - Since `v0.0.0-alpha.18`, `package.json` `"exports"` and `#imports` match the WinterTC **`"vael"`** condition first (`ACTIVE_CONDITIONS = ["vael", "import", "default"]`, `NODE_IMPORT_CONDITIONS = ["vael", "node", "import", "default"]`, `REQUIRE_CONDITIONS = ["vael", "node", "require", "default"]`) in manifest key order (`node-addons`, `browser`, and `types` are not claimed). Nested condition objects recurse, and explicit `"vael": null` fails closed without falling back. For a CommonJS package, `"main"` wins over `"module"` when CJS is enabled (`v0.0.0-alpha.13`).
   - Rejected `exports` targets never fall back to `main` or arbitrary deep file paths.
4. **Strict ESM classification:**
   - `.mjs` and `.vjs` are always ESM. `.js` inside an npm package requires `"type": "module"` in its nearest `package.json`. `.vts` is always erasable TypeScript and unconditionally ESM. `.ts`/`.mts` use erasable TypeScript stripping when permitted. `.d.vts` is rejected.

## Reproducibility, CAS Cache & Security

### Content-Addressed Store (`$XDG_CACHE_HOME/vaeljs/packages`)

- On Linux, cached artifacts live under `$XDG_CACHE_HOME/vaeljs/packages` (defaulting to `$HOME/.cache/vaeljs/packages`); Windows uses `%USERPROFILE%\.cache\vaeljs\packages`.
- Packuments are requested in npm's abbreviated form (`Accept: application/vnd.npm.install-v1+json`, `406` fallback, `Content-Type` checked, cache key scoped by `Accept`) so metadata response size drops sharply.
- `optionalDependencies` whose `os` / `cpu` / `libc` constraints cannot match the host are filtered **before** download, with npm's dual-listing override respected across resolver, install, and frozen-lockfile reload.
- Tarballs are verified against `sha512` SRI digests before atomic extraction into a private temporary directory (rejecting traversal, unsafe links, device files, and native addons).
- Extracted files are stored read-only (`0444` on Unix) keyed by SHA-256. Every read verifies `O_NOFOLLOW`, exact byte length, and in-memory SHA-256 so tampering with extracted cache files is caught before execution even in `--offline` mode.
- Verified blobs are flushed in batches (`write_verified_deferred`) rather than one `sync_data` per file, with a best-effort parent-directory sync on Windows and a self-healing overwrite of a torn blob. This is what removed the per-blob stall from the scorecards.

### Lockfile (`vael.lock` v1 and v2)

- Records requested specifiers (`"pkg@^1.0.0"`), resolved package keys (`"pkg@1.2.3"`), versions, `integrity` digests, mandatory `treeSha256` (fail-closed if missing on a pinned entry), `tarballUrl`, and dependency edges in canonical sorted JSON (max `16 MiB`).
- `vjs add` and `vjs install` write **v2**, which adds `jsr` and `github` sections. npm-only v1 files still load. A runtime persist of an untouched v1 file stays v1.
- `--frozen-lockfile` fails on missing, stale, or mismatched entries without network mutation.
- `--offline` forbids all network I/O and serves strictly from `vael.lock` and the verified CAS cache.
- `--no-npm` disables `npm:` and `package.json` resolution entirely.

### Import Attributes (`v0.0.0-alpha.13`)

`import ... with { type: "json" | "text" | "bytes" }` is the only supported attribute bag, and it applies uniformly to local files, `npm:` packages, remote and locked `https:` / `jsr:` / `github:` modules, and `virtual-fs`. The policy lives in `vaeljs-module-policy::import_attr` and performs no I/O: each runtime reads bytes under its own confinement rules and then calls the shared validators.

- `type: "json"` parses the body and exposes it as the default export. `.json` is never executed as script, and importing one without the attribute fails with `ERR_IMPORT_ATTRIBUTE_MISSING`.
- `type: "text"` is a UTF-8 string default export; invalid UTF-8 is rejected. `type: "bytes"` is a `Uint8Array` default export and does not require UTF-8.
- `type` is the only accepted key and `json` / `text` / `bytes` are the only accepted values (case-sensitive). Duplicate keys and unknown keys or values fail with `ERR_IMPORT_ATTRIBUTE_UNSUPPORTED`; a type that contradicts the body is `ERR_IMPORT_ATTRIBUTE_TYPE_INCOMPATIBLE`.
- Bodies are capped at `MAX_ATTRIBUTE_MODULE_BYTES` (16 MiB). Static imports, re-exports, and dynamic `import(..., { with: ... })` share the same path. V8 uses `deno_core`'s native `ModuleType`; QuickJS builds the JSON value or `Uint8Array` on the host with an unforgeable sentinel.

## Network & `.npmrc` Auth Hardening

- Network fetches are **off by default** in both `vjs` and `vjs-lite` and require `--allow-remote` or `VAELJS_ALLOW_REMOTE=1` (overridable via `--no-allow-remote`).
- `.npmrc` discovery is bounded (`256 KiB`, `O_NOFOLLOW` on Unix) and HTTPS-only. Project-local `.npmrc` is restricted to non-secret registry routing (`registry=`, `@scope:registry=`) and rejects auth directives (`_authToken`, `_auth`, `username`, `_password`, `always-auth`, `//host:`) and `${ENV_VAR}` expansion (`ProjectAuthNotAllowed`); credentials and lazy `${ENV_VAR}` interpolation belong strictly in user-level `~/.npmrc`, where tokens are stored with `ZeroizeOnDrop`, redacted as `<redacted>`, and stripped on cross-origin redirects.
- `--allow-remote` enables network module loading while `vaeljs-remote` enforces SSRF protection (`allow_private_ips: false` by default — blocking loopback, RFC 1918, link-local, metadata `169.254.169.254`, CGNAT, ULA, and IPv4-mapped/NAT64 ranges at URL and DNS resolution levels). Note that `--allow-remote` is still **not** a host allowlist or OS sandbox: loaded modules retain host process capabilities.

## Future Registry Evolution

`npm:`, `jsr:`, and `gh:` support in `vjs` and `vjs-lite` establishes the CAS + integrity foundation. Future private and self-hosted registry support via **[Vaelhoard](https://vaelhoard.com)** (`vael:@`, `jsr:@`, `npm:`, OCI, and binary release artifacts) is tracked on the [Public Roadmap](/roadmap/) and remains gated on [Vaelspire](https://vaelspire.com) and [Vaelguard](https://vaelguard.com).
