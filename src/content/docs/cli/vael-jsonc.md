---
title: vael.jsonc, vael.json & Workspaces
description: Manifest schema, vael.json and package.json scripts, tasks, strict JSONC dialect, bounded discovery, workspace resolution, and vael.lock v2.
---

VaelJS projects use **`vael.jsonc`** for package metadata, `imports` maps, and monorepo `workspaces`. Since `v0.0.0-alpha.13`, a plain-JSON **`vael.json`** is accepted with the same schema and no comments. The schema is intentionally strict: unknown keys, duplicate keys, and explicit `null` fields are rejected rather than ignored.

In each directory `vael.jsonc` is checked first, then `vael.json`. A nearer `vael.json` still beats a parent `vael.jsonc`. A candidate that exists but is unreadable or malformed fails closed instead of falling back to the other filename or a parent manifest.

## Example `vael.jsonc`

```jsonc
{
  // Required: scoped package name (@scope/name)
  "name": "@neotales/automation",
  "version": "0.1.0",
  "description": "Shared operational scripts and libraries.",
  "authors": ["Ada", "Grace"],

  // Exported entrypoints for workspace consumers (no "main" fallback)
  "exports": {
    ".": "./src/mod.ts",
    "./ssh": "./src/ssh.ts",
  },

  // Specifier map applied to local file: modules
  "imports": {
    "@lib/": "./src/lib/",
    "std/assert": "jsr:@std/assert@1.0.0",
  },

  // Expand workspace member directories deterministically
  "workspaces": ["packages/*"],

  // Optional per-project compatibility defaults (v0.0.0-alpha.16)
  "compat": {
    "nodeCompat": true,
    "nodeGlobals": false,
    "npmCjs": true
  },

  // Deno-style tasks (v0.0.0-alpha.12). No env field.
  "tasks": {
    "build": "vjs build.vts",
    "test:all": {
      "command": "vjs test tests/",
      "description": "build, then test",
      "dependencies": ["build"],
      "cwd": "packages/app"
    }
  }
}
```

## Schema Fields

| Field | Required | Rules & Limits |
| --- | --- | --- |
| `name` | **Yes** | `@scope/name` format, max 214 bytes, lowercase ASCII letters, digits, `-`, `_`, `.`. |
| `version` | No | Exact SemVer string (e.g., `1.2.3-alpha.1`). Ranges and tags are rejected. |
| `description` | No | String up to 4,096 bytes. |
| `authors` | No | Array of up to 64 non-empty strings (max 256 bytes each, trimmed). |
| `exports` | No | String or object mapping `.` / `./subpath` to `./...` (`.ts`, `.mts`, `.vts`, `.js`, `.mjs`, `.vjs`), max 1,024 entries. `"main"` and `.d.vts` are rejected. |
| `imports` | No | Object mapping exact keys or trailing-`/` prefixes to local paths or canonical schemes, max 1,024 entries. Bare targets are rejected. |
| `workspaces` | No | Array of member directory patterns expanded deterministically by `Workspace::load`. Members do not inherit root `tasks`. |
| `tasks` | No | Object of up to 256 tasks (`v0.0.0-alpha.12`). String shorthand or `{ command, description?, dependencies?, cwd? }`. Unknown keys, including `env` and `dotenv`, are rejected. |
| `compat` | No | Optional runtime compatibility defaults (`v0.0.0-alpha.16`): boolean `nodeCompat`, `nodeGlobals`, and `npmCjs`. Workspace members overlay individual keys; overridden by `VAELJS_NODE_GLOBALS` and CLI flags (`--no-config` skips discovery). |
| `include` / `exclude` | No | Arrays of up to 256 relative glob strings (syntax-checked only; not applied at runtime). |
| `db` | No | Non-secret database and migration metadata (`driver`, `host`, `port`, `database`, `user`, `passwordEnv`, `tls`, `tlsMode`, `caFile`, `migrationsDir`, `table`, `schema`, `module`, `managedObjects`, `lockTimeoutMs`, `baselineVersion`, `bindings`). Plaintext `password`, `url`, and inline URL credentials are rejected (`SecretInManifest`). |

### JSONC Dialect Bounds

- Supports `//` line comments, `/* ... */` block comments (non-nesting), one trailing comma per object/array, and an optional UTF-8 BOM.
- Maximum file size: **1 MiB** (`1,048,576` bytes); maximum nesting depth: **128**.
- Duplicate keys are rejected at every object depth.

## Manifest & Workspace Discovery

When running a local file, `vjs` and `vjs-lite` search upward from the entry file's directory for `vael.jsonc`, then `vael.json` in each directory (bounded to **`MAX_DISCOVERY_DEPTH = 64`** parent directories):

1. If a manifest is found and its directory sits inside an enclosing workspace root (`workspaces` non-empty), the workspace resolver loads all members and resolves `@scope/pkg` imports across workspace packages.
2. Pass `--config <path>` to load an explicit manifest (exits `2` if missing or invalid), or `--no-config` to skip discovery. The name must be `vael.jsonc` or `vael.json`; `add` and `install` also accept `package.json`.
3. In Rust embedding (`Runtime::new()`), automatic discovery is **off**—opt in explicitly with `ImportResolver` (`vaeljs-manifest`).

### Resolution Boundaries

- Only local `file:` modules consult `vael.jsonc` `imports` and `workspaces`. Remote (`https:`, `jsr:`) referrers cannot use a local manifest to access local files.
- `vael:*` and `node:*` specifiers are never intercepted by `imports` maps.
- In both `vjs` and `vjs-lite` (since `0.0.0-alpha.1`), ancestor `vael.jsonc` bare `imports` maps resolve `npm:`, `jsr:`, `gh:`/`github:`, and `https:` targets. Remote targets (`https:`, `gh:`/`github:`, `jsr:`) and online `npm:` fetches require `--allow-remote` or `VAELJS_ALLOW_REMOTE=1`, while `npm:` resolution respects `--offline`, `--frozen-lockfile`, and `--no-npm`.

## Tasks (`v0.0.0-alpha.12`+)

`vjs tasks` lists tasks from `vael.jsonc` / `vael.json` plus the nearest `package.json` `"scripts"` map. `vjs tasks <name>` (or the optional `vjs tasks run <name>` alias when no file or task named `run` exists) and top-level shorthand (`vjs build`) run. A regular file of that name wins over shorthand. Reserved names run only as `vjs tasks <name>`. A `vael` task wins over a same-named `package.json` script, and a script never shadows a built-in subcommand or a file. Scripts are read as strict JSON (comments and trailing commas are not scripts), a `package.json` over 1 MiB is rejected, and no lifecycle hook is executed. See [Commands & Flags](/cli/commands/#tasks-tasks).

| Rule | Limit |
| --- | --- |
| Task count | 256 |
| Name | 1–64 bytes. First byte `[A-Za-z0-9_]`. Rest `[A-Za-z0-9_:-]`. |
| `command` | Required. Stored as written. Trimmed text must be non-empty. Max 4,096 bytes. No NUL. Control characters other than `\n`, `\r`, and `\t` are rejected. |
| `description` | Optional list text. Max 4,096 bytes. Not passed to the runner. |
| `dependencies` | Optional array of up to 32 task names. Duplicates in one array are a parse error. Missing targets fail at run, not at parse. |
| `cwd` | Optional relative path, 1–1,024 bytes. Absolute paths, drive prefixes, `\`, `.` / `..` segments, and glob characters are rejected. Existence and symlink containment are checked at run, and the directory must stay inside the manifest directory. |

There is no `env` field. A `KEY=VALUE` prefix is the way to pass an environment variable. Execution uses `neotales-exec-script 0.1.2` with templates off (`{{ }}` in a command is literal text), supporting `for`/`while`/`continue` blocks, `$#`, `$0 = vrun`, empty-string unbound positionals, and `${VAR:=...}` assignments. Arguments after the task name are `$1`, `$2`, … on that task only (unless `$#` is referenced). A cycle or a missing dependency exits `2`.

## `vael.lock` v2

When `vjs` or `vjs-lite` resolves `npm:` specifiers or `package.json` dependencies, it pins exact versions and integrity digests in **`vael.lock`** (max **16 MiB**, canonical sorted JSON):

- **v1** is `{ version, specifiers, packages }`. npm-only v1 files still load. A runtime persist of an untouched v1 file stays v1.
- **v2** is what `vjs add` and `vjs install` write. It adds `jsr` and `github` sections. Unknown fields are rejected. A v2 file does not open in a binary that only knows v1.
- Maps each requested specifier (e.g., `"pkg@^1.0.0"`) to its resolved package key (`"pkg@1.2.3"`).
- Records per-package `version`, `integrity` (`sha512-...` SRI or SHA-256), mandatory `treeSha256` (resolution fails closed if missing), `tarballUrl`, and resolved `dependencies`.
- `jsr:` pins the `moduleGraph2` graph. Package-form `github:` / `gh:` pins a 40-character commit SHA.
- Use `--frozen-lockfile` on `install` or on a run to fail if any dependency is missing from `vael.lock` or fails verification. `add` rejects `--frozen-lockfile`.

:::note[Design Specifications]
For deeper implementation notes, see the [vael.jsonc Manifest Spec](/architecture/vael-jsonc-spec/).
:::
