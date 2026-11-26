---
title: ESM & npm Resolution
description: "Design and implemented architecture of zero-node_modules ESM npm: resolution, CAS caching, vael.lock v1, .npmrc auth, and CommonJS rejection in vjs and vjs-lite."
---

This document captures the resolution contract behind `vaeljs-npm` and `vaeljs-remote` in `vjs` (`v0.0.0-alpha.0`) and `vjs-lite` (`0.0.0-alpha.1` on `dev`), explaining why VaelJS resolves `npm:` packages without `node_modules`, lifecycle scripts, or CommonJS.

:::note[Implementation Status]
Core zero-`node_modules` ESM `npm:` loading, SHA-256/512 CAS caching, `vael.lock` v1, `.npmrc` scoped registry auth, `package.json` `dependencies` / `#imports`, opt-outable `node:*` compatibility modules, and opt-in `jsr:` / `gh:` / `https:` imports shipped in **`vjs`** in `v0.0.0-alpha.0` and landed in **`vjs-lite`** for **`0.0.0-alpha.1` (on `dev`)** with zero Tokio/hyper via blocking `ureq` + `rustls`.
:::

## Scope & Design Boundaries

Three capabilities are kept strictly separate so enabling one does not silently pull in the others:

1. **ESM `npm:` packages (`vaeljs-npm`):** Resolution, verified CAS extraction, and execution of strict ESM package graphs.
2. **`node:*` compatibility (`vaeljs-node-core`):** Separately opt-outable (`--no-node-compat`) automation modules (`node:fs`, `node:child_process`, `node:crypto`, `node:buffer`, `node:os`, `node:path`, `node:process`, `node:url`).
3. **Project `package.json` & `vael.jsonc`:** Local projects can consume `package.json` `dependencies` and `#imports` alongside `vael.jsonc` `imports` and `workspaces`, without creating a `node_modules` tree.

**Deliberate non-goals (fail closed):**

- **No CommonJS:** `.cjs`, `.cts`, `require()`, `createRequire()`, and `"type": "commonjs"` `.js` files are rejected rather than wrapped or auto-converted.
- **No lifecycle scripts or native addons:** `preinstall`, `install`, `postinstall`, and `prepare` scripts never run; `.node`, `.dll`, `.so`, and `.dylib` binaries are excluded from CAS extraction.
- **No `node_modules` directory:** Packages live exclusively in the verified content-addressed store.

## Resolution Contract

1. **Canonical scheme separation:**
   - Bare names (`"fs"`, `"lodash"`) belong to `vael.jsonc` `imports`, `package.json` `dependencies`/`#imports`, or workspace packages — never to `vael:*` or `node:*` built-ins.
   - Built-ins require canonical `vael:*` or `node:*` specifiers.
   - `npm:name@range/subpath` and `npm:@scope/name@range/subpath` resolve via exact versions, npm semver ranges, or dist-tags.
2. **Peer-aware graph identity:**
   - Bare imports *inside* a package resolve strictly against that package's declared dependency graph (never a global latest fallback).
   - Module instances are keyed by graph-instance identity (including resolved peer bindings) and canonical module path so one package artifact bound to two different peers never shares mutable module state.
3. **Conditional `exports` & `#imports`:**
   - Active resolution conditions are `["import", "default"]` in manifest key order (`node`, `node-addons`, `require`, `browser`, and `types` are not claimed).
   - Rejected `exports` targets never fall back to `main` or arbitrary deep file paths.
4. **Strict ESM classification:**
   - `.mjs` is always ESM; `.js` inside an npm package requires `"type": "module"` in its nearest `package.json`; `.ts`/`.mts` use erasable TypeScript stripping when permitted.

## Reproducibility, CAS Cache & Security

### Content-Addressed Store (`$XDG_CACHE_HOME/vaeljs/packages`)

- On Linux, cached artifacts live under `$XDG_CACHE_HOME/vaeljs/packages` (defaulting to `$HOME/.cache/vaeljs/packages`); Windows uses `%USERPROFILE%\.cache\vaeljs\packages`.
- Tarballs are verified against `sha512` SRI digests before atomic extraction into a private temporary directory (rejecting traversal, unsafe links, device files, and native addons).
- Extracted files are stored read-only (`0444` on Unix) keyed by SHA-256. Every read verifies `O_NOFOLLOW`, exact byte length, and in-memory SHA-256 so tampering with extracted cache files is caught before execution even in `--offline` mode.

### Lockfile (`vael.lock` v1)

- Records requested specifiers (`"pkg@^1.0.0"`), resolved package keys (`"pkg@1.2.3"`), versions, `integrity` digests, optional `treeSha256`, `tarballUrl`, and dependency edges in canonical sorted JSON (max `16 MiB`).
- `--frozen-lockfile` fails on missing, stale, or mismatched entries without network mutation.
- `--offline` forbids all network I/O and serves strictly from `vael.lock` and the verified CAS cache.
- `--no-npm` disables `npm:` and `package.json` resolution entirely.

### Network & `.npmrc` Auth Hardening

- Network fetches are **off by default** in both `vjs` and `vjs-lite` and require `--allow-remote` or `VAELJS_ALLOW_REMOTE=1` (overridable via `--no-allow-remote`).
- `.npmrc` discovery is bounded (`256 KiB`, `O_NOFOLLOW` on Unix), HTTPS-only, interpolates `${ENV_VAR}` tokens lazily without shell evaluation, stores tokens with `ZeroizeOnDrop`, redacts them as `<redacted>`, and strips credentials on cross-origin redirects.
- `--allow-remote` is an explicit network opt-in, **not** a sandbox or SSRF boundary; loaded modules retain host process capabilities.

## Future Registry Evolution

`npm:`, `jsr:`, and `gh:` support in `vjs` and `vjs-lite` establishes the CAS + integrity foundation. Future private and self-hosted registry support via **[Vaelhoard](https://vaelhoard.com)** (`vael:@`, `jsr:@`, `npm:`, OCI, and binary release artifacts) is tracked on the [Public Roadmap](/roadmap/) and remains gated on [Vaelspire](https://vaelspire.com) and [Vaelguard](https://vaelguard.com).
