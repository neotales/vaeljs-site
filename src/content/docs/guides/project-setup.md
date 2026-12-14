---
title: "Setting up a VaelJS Project"
description: How to configure vael.jsonc manifests and workspaces, emit .d.ts declarations with vjs types, set up tsconfig.json and vjs lsp, pin npm dependencies in vael.lock, and organize tests.
---

This guide walks through setting up a new VaelJS TypeScript project from scratch — covering `vael.jsonc` manifests, monorepo workspaces, `.d.ts` declaration emission, `tsconfig.json`, `vjs lsp` editor integration, `vael.lock` + `.npmrc`, and test directory layout.

:::note[Release Scope (`v0.0.0-alpha.18`)]
`vjs` has **126 modules** (`123` default: 69 `vael:*` + 54 `node:*`, plus 3 opt-in messaging) and `vjs-lite` has **118 default modules** (64 `vael:*` + 54 `node:*`; 116 without `timers`, plus opt-in `vael:db`). Web/WinterCG globals are enabled by default; native `TextEncoder`, `TextDecoder`, WHATWG `URL`/`URLSearchParams`, and a WebCrypto subset stay available with `--no-node-compat`, while only five Node-specific globals require `--node-globals`. Regenerate declarations with `vjs types` after upgrading; the tag-triggered npm publish of `@neotales/types-vaeljs` remains removed until npm setup exists. Publishing a multi-runtime library to JSR? See [Publishing JSR Packages for VaelJS](/guides/jsr-publishing/).
:::

## 1. Recommended Project Layout

```text
my-service/
├── vael.jsonc          # Required @scope/name, exports, imports, optional workspaces & db
├── vael.lock           # v2 lockfile written by `vjs add` / `vjs install` (npm-only v1 still loads)
├── .npmrc              # Optional non-secret scoped HTTPS routing (registry= / @scope:registry= only)
├── tsconfig.json       # Editor / tsc type checking (noEmit + erasableSyntaxOnly)
├── migrations/         # Optional SQL migrations managed by `vjs db migrate` / `vael:db/migrate`
├── types/              # Generated via `vjs types --out-dir ./types` (gitignored or committed)
│   ├── index.d.ts
│   ├── globals.d.ts
│   ├── vael/
│   └── node/
├── src/
│   ├── main.ts
│   └── lib/
│       └── config.ts
└── tests/
    ├── config.test.ts
    └── http.test.ts
```

## 2. Create `vael.jsonc`

`vjs` and `vjs-lite` discover `vael.jsonc` upward from the entry file (up to `64` parent directories, max `1 MiB`). The JSONC parser is intentionally strict: unknown keys, duplicate keys, `"main"`, `"workspace"` (singular), `"compilerOptions"`, and explicit `null` values fail closed rather than being silently ignored.

```jsonc
// vael.jsonc
{
  // Required: scoped package name (@scope/name)
  "name": "@acme/ops-cli",
  "version": "0.1.0",
  "description": "Operations CLI and automation toolkit.",

  // Explicit ESM entrypoints (no "main" fallback)
  "exports": {
    ".": "./src/main.ts",
  },

  // Specifier map applied to local file: modules
  "imports": {
    "@lib/": "./src/lib/",
    "zod": "npm:zod@^3.23.0",
    "@std/path": "jsr:@std/path@^1.0.0",
  },
}
```

Key manifest rules (see [vael.jsonc & Workspaces](/cli/vael-jsonc/) for full bounds):

- **`vael:*` and `node:*` cannot be remapped** by `imports` — they always resolve to the runtime's built-in modules.
- **Remote targets in `imports`** (`https:`, `gh:`, `jsr:`) and online `npm:` packument/tarball fetches still require `--allow-remote` or `VAELJS_ALLOW_REMOTE=1` at runtime.
- Pass `--config <path>` to target an explicit manifest, or `--no-config` to disable discovery.

### Non-Secret Database & Migration Defaults (`db`)

If your project uses [`vael:db/migrate`](/modules/vael-db-migrate/) and [`vjs db migrate`](/cli/commands/#database-migrations-db-migrate), you can declare non-secret connection and migration settings under `"db"` in `vael.jsonc`. Plaintext `"password"`, `"url"`, and `://user:pass@` strings are rejected (`SecretInManifest`) — reference an environment variable name via `"passwordEnv"` instead:

```jsonc
// vael.jsonc
{
  "name": "@acme/ops-cli",
  "exports": { ".": "./src/main.ts" },
  "db": {
    "driver": "postgres",
    "host": "db.internal.example",
    "port": 5432,
    "database": "ops",
    "user": "migrator",
    "passwordEnv": "VAELJS_DB_PASSWORD",
    "tlsMode": "verifyFull",
    "migrationsDir": "./migrations",
    "table": "_vael_migrations",
    "schema": "public",
    "module": "ops"
  }
}
```

See [Databases with `vael:db`](/guides/databases/#7-cli-migrations-vjs-db-migrate--vaeljsonc-db-config) for the full `vjs db migrate` workflow and [vael.jsonc Manifest Spec](/architecture/vael-jsonc-spec/#db-non-secret-database--migration-metadata) for field bounds.

### Monorepo Workspaces

To link multiple packages in one repository, add `"workspaces"` to the root `vael.jsonc` and give each member directory its own `vael.jsonc` with `"name"` and `"exports"`:

```jsonc
// Root vael.jsonc
{
  "name": "@acme/monorepo",
  "workspaces": ["packages/*"],
}
```

```jsonc
// packages/shared/vael.jsonc
{
  "name": "@acme/shared",
  "exports": {
    ".": "./src/mod.ts",
    "./format": "./src/format.ts",
  },
}
```

Any file inside a workspace member (or at the workspace root) can then import `@acme/shared` or `@acme/shared/format` directly without building or publishing.

## 3. Generate Declarations (`vjs types`) & Configure `tsconfig.json`

Both `vjs` and `vjs-lite` embed profile-accurate TypeScript declarations (`vaeljs-dts`). Materialize them into `./types` so external `tsc` checks and editors have exact signatures for `Vael`, `console`, `vael:*`, and `node:*`:

```sh
# Emit the full vjs (V8, 126 total / 123 default modules) declaration tree into ./types
vjs types --out-dir ./types

# Or emit the vjs-lite (QuickJS, 118 default modules) profile if targeting portable scripts
vjs types --profile lite --out-dir ./types
# Equivalent:
vjs-lite types --out-dir ./types
```

This writes `./types/index.d.ts`, `./types/globals.d.ts`, `./types/vael/*.d.ts`, and `./types/node/*.d.ts`.

Alternatively, install the published ESM declarations package from npm (`@neotales/types-vaeljs`):

```sh
npm install -D @neotales/types-vaeljs@alpha
```

Use `@neotales/types-vaeljs` (or `@neotales/types-vaeljs/lite`) in `tsconfig.json` `"types"` for standalone VaelJS projects, or `@neotales/types-vaeljs/vael/modules` to declare ambient `vael:*` modules without colliding with `@types/node`, `bun-types`, or DOM `lib`.

Configure `tsconfig.json` for **erasable TypeScript** (`noEmit: true` + `erasableSyntaxOnly: true`) and point `types` to `[]` so Node/browser ambient globals (`window`, `document`, `Buffer`, `process`) do not leak into type checking:

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "allowImportingTsExtensions": true,
    "noEmit": true,
    "erasableSyntaxOnly": true,
    "strict": true,
    "types": []
  },
  "include": ["src/**/*.ts", "tests/**/*.ts", "types/index.d.ts"]
}
```

:::tip[Why `erasableSyntaxOnly`?]
VaelJS strips TypeScript syntax in-process via `deno_ast` without emitting JavaScript or transforming runtime semantics. Setting `"erasableSyntaxOnly": true` catches `enum`, `namespace` with runtime values, and parameter properties (`constructor(public x: number)`) at edit time.
:::

## 4. Editor Support with `vjs lsp`

`vjs lsp` runs a pure-Rust Language Server Protocol server (`vaeljs-lsp`) over standard I/O. It shares `vaeljs-manifest`, `vaeljs-module-policy`, and `vaeljs-dts` with the runtime — so hover docs, specifier completion, and diagnostics match runtime resolution 1:1 without booting V8 or executing guest code. Syntax parsing runs in an isolated `--parse-worker` subprocess so malformed edits cannot crash the LSP session.

```sh
# Default V8 profile over stdio
vjs lsp --stdio

# Target the vjs-lite (QuickJS) surface and disable node:* completions
vjs lsp --stdio --profile lite --no-node-compat

# Explicit workspace root or manifest path
vjs lsp --stdio --project /path/to/repo --config /path/to/repo/vael.jsonc
```

### Example Neovim (`nvim-lspconfig` / `vim.lsp.config`) Setup

```lua
vim.lsp.config("vaeljs", {
  cmd = { "vjs", "lsp", "--stdio" },
  filetypes = { "typescript", "javascript" },
  root_markers = { "vael.jsonc", ".git" },
})
vim.lsp.enable("vaeljs")
```

### Example VS Code / Generic LSP Client Command

Point your LSP client to:

- **Command:** `vjs`
- **Args:** `["lsp", "--stdio"]` (or add `"--profile", "lite"` when authoring `vjs-lite` scripts)
- **Root patterns:** `vael.jsonc`

For exact flags (`--stdio`, `--profile`, `--project`, `--config`, `--no-config`, `--no-node-compat`), see [Commands & Flags](/cli/commands/#language-server-lsp).

## 5. `npm:` Dependencies, `vael.lock` & `.npmrc`

VaelJS resolves `npm:` specifiers and `package.json` dependencies without creating `node_modules` or executing install scripts. Packages are verified and stored read-only in the global content-addressed cache (`$XDG_CACHE_HOME/vaeljs/packages`).

1. **First fetch (`vjs add` / `vjs install` or `--allow-remote`):** Run `vjs add` / `vjs install` (writes `vael.lock` v2) or run once with `--allow-remote` to populate `vael.lock` and the CAS cache:

   ```sh
   vjs --allow-remote src/main.ts
   ```

2. **Reproducible CI & offline runs:** Commit `vael.lock` to version control and enforce strict lockfile verification:

   ```sh
   # Refuse unpinned packages or integrity mismatches (fetches missing CAS tarballs only if --allow-remote is also passed)
   vjs --frozen-lockfile src/main.ts

   # Refuse all network fetches; serve strictly from vael.lock + local CAS cache
   vjs --offline --frozen-lockfile src/main.ts
   ```

3. **Private scoped registries via `.npmrc` & `~/.npmrc`:** VaelJS loads user-level `~/.npmrc` and discovers project `.npmrc` upward from the entry directory (max `256 KiB`, `O_NOFOLLOW` on Unix). Only `https:` registries are permitted:
   - **Project `.npmrc` (non-secret routing only):** Supports `registry=` and `@scope:registry=` only. Auth directives (`_authToken`, `_auth`, `username`, `_password`, `always-auth`, `//host:` keys) and `${ENV_VAR}` expansion are **rejected** (`ProjectAuthNotAllowed`) so untrusted repositories cannot exfiltrate host tokens.
   - **User `~/.npmrc` (credentials & `${ENV_VAR}`):** Holds auth rules and lazy `${ENV_VAR}` token expansion for matching hosts.

   ```ini
   # Project .npmrc (safe to commit — routing only, no auth or ${ENV_VAR})
   registry=https://registry.npmjs.org
   @acme:registry=https://npm.internal.example/
   ```

   ```ini
   # User ~/.npmrc (credentials and ${ENV_VAR} expansion belong here strictly)
   //npm.internal.example/:_authToken=${ACME_NPM_TOKEN}
   ```

## 6. Running Tests (`tests/`)

`vjs test` and `vjs-lite test` require explicit file paths or shell-style globs — there is **no** implicit file discovery — and each matched file runs in a **fresh isolated runtime**:

```sh
# Run all tests under tests/ in vjs
vjs test "tests/**/*.test.ts"

# Run portable tests in vjs-lite as well
vjs-lite test "tests/config.test.ts"
```

Note that `vjs test` passes `--offline` / `--frozen-lockfile` / `--config` / `--no-node-compat` down to every test file's runtime. See [Testing with `vael:test` & `vael:assert`](/guides/testing/) for patterns and assertions.
