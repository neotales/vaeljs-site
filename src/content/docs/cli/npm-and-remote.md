---
title: npm & Remote Loading
description: "Zero-node_modules npm, jsr, and github packages via vjs add / vjs install, vael.lock v2, confined npm: CommonJS and require(esm), import attributes, and opt-in remote file imports."
---

Both **`vjs`** (since `v0.0.0-alpha.0`) and **`vjs-lite`** (since `v0.0.0-alpha.1`) support `npm:` packages, project `package.json` dependencies, ancestor `vael.jsonc` bare import maps, and remote `jsr:`, `gh:`/`github:`, and `https:` imports—without creating `node_modules` or running lifecycle scripts. **`v0.0.0-alpha.12`** adds `vjs add` / `vjs install`, `vael.lock` v2, offline CAS loads for locked `jsr:` and package-form `github:`, and confined `npm:` CommonJS. **`v0.0.0-alpha.13`** adds bare `npm:` names in `add`, abbreviated packuments, pre-download `optionalDependencies` platform filtering, batched CAS durability, confined synchronous `require(esm)`, `npm://` `fileURLToPath` / `createRequire`, and `import ... with { type: "json" | "text" | "bytes" }`. `vjs-lite` implements remote and registry transport synchronously with zero Tokio or hyper via blocking `ureq` + `rustls` (unless built with `--no-default-features` to omit `remote` and `npm`).

## Zero-`node_modules` `npm:` Packages

Import npm ESM packages directly with `npm:` specifiers or through the nearest `package.json`:

```ts
import { z } from "npm:zod@^3.23.0";
import { helper } from "@my-org/internal-esm"; // via package.json dependencies
```

Key architectural guarantees in `vjs` and `vjs-lite` (`vaeljs-npm`):

- **No `node_modules` directory:** Packages are extracted into a shared content-addressed store (CAS) under `$XDG_CACHE_HOME/vaeljs/packages` (or `$HOME/.cache/vaeljs/packages`).
- **Content verification:** Every tarball is checked against its `sha512` SRI digest, extracted files are stored read-only (`0444` on Unix) by SHA-256, and reads verify `O_NOFOLLOW`, file length, and SHA-256 in memory.
- **Zero install scripts or native addons:** `preinstall`, `install`, `postinstall`, and `prepare` scripts are never executed. Native and binary artifacts (`.node`, `.dll`, `.so`, `.so.*`, `.dylib`, `.exe`, `.wasm`) are excluded from CAS.
- **Confined CommonJS inside `npm:` (`v0.0.0-alpha.12`+):** `.cjs`, and `.js` in a package whose nearest `"type"` is not `"module"`, load through a shared wrapper on `vjs` and `vjs-lite`. User scripts stay strict ESM. `vjs app.cjs` is still rejected. `--no-npm-cjs` keeps `npm:` ESM loading and rejects those package files. `createRequire()` from a normal user script throws `ERR_UNSUPPORTED` unless `--local-cjs-root <dir>` (`v0.0.0-alpha.16`+) opts in to a confined local directory; `createRequire("npm://...")` inside the confined graph returns a package-bound require. Native `.node` addons are excluded from `npm:` CAS extraction (trusted local `.node` files require V8 `--features native-addons` + `--allow-native`). Resolution matches the WinterTC `"vael"` condition first (`NODE_IMPORT_CONDITIONS = ["vael", "node", "import", "default"]`, `REQUIRE_CONDITIONS = ["vael", "node", "require", "default"]`, fail-closed on `"vael": null`), and `"main"` beats `"module"` for a CJS package.
- **Confined synchronous `require(esm)` (`v0.0.0-alpha.13`):** inside that same `npm:` graph, `require()` of an ES module returns the namespace. The load is single-use (`active_root`), sharing the module map on V8; QuickJS refuses it when the target has top-level `await`. `eval`, `new Function`, `JsrModuleLoader`, and custom `HostModule` overrides do not cross the boundary.
- **Import attributes (`v0.0.0-alpha.13`):** `import data from "npm:pkg/data.json" with { type: "json" }` (and `text` / `bytes`) works for local, `npm:`, remote, locked, and `virtual-fs` modules. Only `type` is accepted; bodies are capped at 16 MiB; JSON is default-export-only and never executed.
- **Faster resolution (`v0.0.0-alpha.13`):** registry metadata is requested in npm's abbreviated form (`Accept: application/vnd.npm.install-v1+json`, with a `406` fallback and an `Accept`-scoped cache key), `optionalDependencies` that cannot match the host are dropped before download, and verified blobs are flushed in batches instead of one `sync_data` per file.
- **Resolver hardening (`v0.0.0-alpha.14`–`alpha.18`):** source-SCC cycle breaking, Kahn topological peer resolution, transitive `npm:` alias peer retry, budgeted diamond memoization, `../..` root fallback, single-version fallback for oversized packuments, bounded CJS export discovery, JS/TS structural preflight, read-only mounting of verified `npm:` package contents in `node:fs`, ESM facade support for CJS-package JSON root entrypoints, WinterTC `"vael"` conditional `exports`/`imports` resolution, and a separate **128 MiB** cold registry body budget (cache replays exempt). See the [measured scorecards](/architecture/node-compat-matrix/).
- **Offline by default for a run:** Missing packages or uncached `vael.lock` entries require `--allow-remote` (or `VAELJS_ALLOW_REMOTE=1`) to fetch from the registry. A pin written by `add` or `install` loads from the CAS with no `--allow-remote`.

### Policy Flags for `npm:`

| Flag                | Effect                                                                                   |
|---------------------|------------------------------------------------------------------------------------------|
| `--allow-remote`    | Allow fetching missing npm packuments/tarballs from HTTPS registries.                    |
| `--frozen-lockfile` | Refuse any resolution not pinned in `vael.lock` (v1 or v2) or failing integrity checks.  |
| `--offline`         | Forbid all network requests; serve strictly from `vael.lock` and the verified CAS cache. |
| `--no-npm`          | Disable `npm:` and `package.json` resolution completely for the run.                     |
| `--no-npm-cjs`      | Keep `npm:` ESM loading. Reject CommonJS package files. Does not enable user-script CJS. |
| `--local-cjs-root <dir>` | Opt-in confined `createRequire()` root for local ESM scripts (requires Node compatibility). |

## `vjs add` and `vjs install` (`v0.0.0-alpha.12`)

`add` mutates a manifest and `vael.lock`. `install` mutates only the lockfile and the cache. `vjs install <specifier>` exits `2`. It is not an alias of `add`. Both commands ignore `VAELJS_ALLOW_REMOTE`. They may use the network unless `--offline` (and, for `install`, `--frozen-lockfile`) is set. Exact flags and diagnostics are in [Commands & Flags](/cli/commands/).

```sh
vjs add zod@^3.24.0          # bare name = npm:
vjs add npm:zod@^3.24.0
vjs add --dev typescript@^6
vjs add jsr:@std/assert@^1
vjs add github:owner/repo@v1.2.3
vjs install
vjs install --frozen-lockfile
vjs install --offline
```

| Specifier                                | Where it is written                                                                                      | What the lockfile pins                              |
|------------------------------------------|----------------------------------------------------------------------------------------------------------|-----------------------------------------------------|
| `npm:<pkg>[@<range-or-tag>]`             | `vael.jsonc` `imports`, or `package.json` `dependencies` / `devDependencies` when no `vael.jsonc` exists | npm package key + `sha512` SRI + `treeSha256`       |
| `jsr:@scope/pkg[@<range>]`               | `vael.jsonc` `imports` only                                                                              | JSR `moduleGraph2` graph, loaded later from the CAS |
| `github:<owner>/<repo>[@<ref>]` or `gh:` | `vael.jsonc` `imports` only, stored as `github:`                                                         | 40-character commit SHA                             |

`jsr:` and package-form `github:` fail when the only manifest is `package.json`. `add` will not create `vael.jsonc` beside an existing `package.json`. A GitHub repo is installed only when the root has `vael.jsonc` `exports`, or `package.json` `engines.vaeljs` / `engines.vjs`. Otherwise the diagnostic is:

```text
github:{owner}/{repo} is not a VaelJS package.
The repo root has neither vael.jsonc with exports nor package.json engines.vaeljs / engines.vjs.
Arbitrary Node repositories are not installed.
Add a root vael.jsonc, or add "engines": { "vaeljs": ">=0.0.0-alpha.11" }.
npm, pnpm, and yarn do not fail an install because of an unrecognized engines key.
```

Redirects for that archive are `codeload.github.com` only. File-form `gh:owner/repo@ref/path.ts` is still one remote file and still requires `--allow-remote`. It is not an `add` specifier.

`vael.jsonc` wins over `vael.json`, and both win over a sibling `package.json`. `--config <path>` wins outright and must name `vael.jsonc`, `vael.json`, or (for `add` / `install` only) `package.json`. A bare specifier is an `npm:` specifier. A workspace shares one `vael.lock` beside the workspace root manifest. `package.json` `workspaces` are not walked. `install` does not prune stale pins.

Optional string entrypoint fields in `package.json` (`main`, `module`, `types`, `typings`) may be boolean `false`. `exports` and `imports` still fail closed on a bad shape.

## `vael.lock` v2

`add` and `install` write schema **v2**. npm-only **v1** files still load. A runtime persist of an untouched v1 file stays v1. v2 adds `jsr` and `github` sections beside the existing `specifiers` and `packages` maps. Unknown fields are still rejected. A v2 file does not open in a binary that only knows v1.

## `.npmrc` Scoped Registries & Auth

Both `vjs` and `vjs-lite` (since `0.0.0-alpha.1`) load user-level **`~/.npmrc`** alongside project-local `.npmrc` discovered upward from the referrer or project directory (max **256 KiB**, opened with `O_NOFOLLOW` on Unix so symlinks fail closed):

```ini
# Project .npmrc — non-secret registry routing ONLY
registry=https://registry.npmjs.org
@internal:registry=https://npm.internal.example/
```

```ini
# User ~/.npmrc — credentials and ${ENV_VAR} expansion belong here strictly
//npm.internal.example/:_authToken=${INTERNAL_NPM_TOKEN}
```

- **Project auth isolation (`ProjectAuthNotAllowed`):** Project-local `.npmrc` accepts `registry=` and `@scope:registry=` routing **only**. Auth directives (`_authToken`, `_auth`, `username`, `_password`, `always-auth`, `//host:` keys) and `${ENV_VAR}` expansion are **rejected** in project `.npmrc` so untrusted repositories cannot exfiltrate host tokens; credentials and `${ENV_VAR}` belong strictly in **`~/.npmrc`**.
- **HTTPS-only:** Only `https:` registries are accepted for `registry=` and `@scope:registry=`.
- **Lazy `${ENV_VAR}` interpolation:** In `~/.npmrc`, tokens are read only from `[A-Za-z_][A-Za-z0-9_]*` environment variables when a request matches that rule (no shell evaluation).
- **Zero secret leakage:** Credentials are stored with `ZeroizeOnDrop`, print as `<redacted>` in errors/debug output, and are stripped on cross-origin or out-of-scope redirects.

## Remote `jsr:`, `gh:`, and `https:` Imports

Remote module loading is **disabled by default** in both `vjs` and `vjs-lite` (since `0.0.0-alpha.1`). Enable it explicitly per invocation with `--allow-remote` or `VAELJS_ALLOW_REMOTE=1` (and override it off with `--no-allow-remote`):

```sh
vjs --allow-remote https://example.com/script.ts
vjs --allow-remote gh:owner/repo@v1.2.3/mod.ts
vjs-lite --allow-remote https://example.com/script.ts
vjs-lite --allow-remote jsr:@scope/pkg@^1.0.0
```

- **`jsr:@scope/name[@constraint][/subpath]`:** Resolves via the public JSR registry (`jsr.io`), checking every fetched file's length and SHA-256 against the version manifest before type-stripping and execution.
- **`gh:owner/repo@ref/path` / `github:owner/repo@ref/path`:** Normalizes to a credential-free `https://raw.githubusercontent.com/...` URL (the legacy `gh:owner/repo/path/@ref` form is also accepted). `ref` must be a single path segment (tag, branch without `/`, or commit SHA).
- **`https://...`:** Plain `http:` is always rejected. The HTTPS client sends no ambient credentials and reads no proxy environment variables.

:::caution[SSRF Protection Active, Still Not a Sandbox]
`vaeljs-remote` enforces **`allow_private_ips: false`** by default at both the URL and DNS resolution levels — blocking loopback (`127.0.0.0/8`, `::1`), RFC 1918 (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), link-local (`169.254.0.0/16`, `fe80::/10`), cloud metadata (`169.254.169.254`), CGNAT (`100.64.0.0/10`), IPv6 ULA (`fc00::/7`), unspecified/multicast/reserved ranges, and IPv4-mapped/NAT64 (`64:ff9b::/96`) embeddings.

However, `--allow-remote` is **not** a host allowlist or OS sandbox: loaded remote modules still run with the host process's filesystem and network authority.
:::
