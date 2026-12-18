---
title: Commands & Flags
description: Exact CLI reference for vjs and vjs-lite subcommands (run, eval, add, install, tasks, test, types, lsp, and vjs db migrate), flags including --node-globals, import attributes, environment variables, secret hygiene, exit codes, and argv[0] behavior.
---

Both **`vjs`** and **`vjs-lite`** execute ECMAScript modules (`.js`, `.mjs`, `.vjs`, extensionless) and erasable TypeScript (`.ts`, `.mts`, `.vts`), evaluate inline code, add and install packages, run `vael.jsonc` / `vael.json` / `package.json` tasks, run isolated test suites, and emit `.d.ts` declarations. Since `v0.0.0-alpha.13`, both also support ES2025 `import ... with { type: "json" | "text" | "bytes" }` and opt-in Node globals via `--node-globals`. `.vjs` and `.vts` are unconditionally ESM. `.d.vts` is rejected. `vjs` also provides the **`lsp`** Language Server Protocol subcommand and **`db migrate`** SQL migration CLI. `vjs-lite` reserves `lsp` and `db` and exits `2` if you invoke them.

## Subcommands

### Run a Module

```sh
vjs [KEY=VALUE...] [options] <file-or-url> [args...]
vjs-lite [KEY=VALUE...] [options] <file-or-url> [args...]
```

- Arguments after `<file-or-url>` are forwarded literally to the script (`process.argv` / `vael:os/proc`) instead of being parsed as CLI flags (`v0.0.0-alpha.16`+).
- Use `--` before a filename that starts with `-` (e.g., `vjs -- -script.ts`). A `KEY=VALUE` token after `--` is a filename, not an assignment.
- `vjs` treats `https://`, `http://`, `gh:`, and `github:` inputs as URLs; `vjs-lite` treats `https://`, `http://`, `gh:`, `github:`, and `jsr:` inputs as URLs (gated by `--allow-remote` or `VAELJS_ALLOW_REMOTE`, with plaintext `http://` always rejected by the loader). Package-form `github:` / `gh:` (no file path) is not a URL. It is an `add` specifier. See [npm & Remote Loading](/cli/npm-and-remote/).
- A token that is a reserved subcommand (`test`, `types`, `tasks`, `add`, `install`, `lsp`, `db`) is never a file. Run a file of that name with `vjs -- <file>` or `vjs ./<file>`.
- An existing regular file beats a task of the same name. A path-shaped token (`/`, `\`, a leading `.`, or a `.js` / `.mjs` / `.vjs` / `.ts` / `.mts` / `.vts` suffix) never consults the task map.
- Calling `vjs` or `vjs-lite` with no arguments prints an error and exits with code `2`.

#### Import attributes (`with { type }`)

```ts
import config from "./app.json" with { type: "json" };
import page from "./page.html" with { type: "text" };
import icon from "./icon.bin" with { type: "bytes" };
```

- `type: "json"` is the **only** way to import JSON, and the parsed value is the default export. A `.json` file without the attribute fails with `ERR_IMPORT_ATTRIBUTE_MISSING`; JSON is never executed as script.
- `type: "text"` yields a UTF-8 string default export. `type: "bytes"` yields a `Uint8Array` default export and does not require UTF-8.
- `type` is the only accepted key; `json`, `text`, and `bytes` are the only accepted values (case-sensitive). Unknown keys or values fail with `ERR_IMPORT_ATTRIBUTE_UNSUPPORTED`, and a type that contradicts the file is `ERR_IMPORT_ATTRIBUTE_TYPE_INCOMPATIBLE`.
- The same rules apply to local files, `npm:` packages, remote/locked `https:` / `jsr:` / `github:` modules, and `virtual-fs`. Each body is capped at 16 MiB. Static imports, re-exports, and dynamic `import(..., { with: ... })` behave identically.

#### Opt-in Node globals & project `compat`

Since `v0.0.0-alpha.14`, Web/WinterCG globals (including streaming WHATWG `fetch`, WebCrypto, Web Streams, URLs, text encoders, timers, and `structuredClone`) are enabled by default on both native engines. `--node-globals` adds only `global`, `process`, `Buffer`, `setImmediate`, and `clearImmediate`; these five remain off by default. `--no-node-globals` leaves Web globals enabled.

Since `v0.0.0-alpha.16`, disabling Node compatibility (`--no-node-compat`) disables `node:*` modules, Node globals, npm CommonJS, and the additional WinterCG globals, while native `TextEncoder`, `TextDecoder`, WHATWG `URL`/`URLSearchParams` (`v0.0.0-alpha.18`+), and a WebCrypto subset (random values, UUIDs, SHA-2 digests, and raw HMAC import/sign/verify) stay available (QuickJS requires `vael-crypto` or `node-compat` for WebCrypto). `vael.jsonc` / `vael.json` `"compat"` defaults (`nodeCompat`, `nodeGlobals`, `npmCjs`) are overridden by `VAELJS_NODE_GLOBALS` and CLI flags; `--no-config` skips manifest discovery. See [Globals](/modules/globals/) and the [Node.js Compatibility Matrix](/architecture/node-compat-matrix/#opt-in-node-globals).

### Inline code (`-e` / `--eval`)

```sh
vjs [KEY=VALUE...] [options] -e <code>
vjs [KEY=VALUE...] [options] --eval <code>
vjs [KEY=VALUE...] [options] --eval=<code>
```

```sh
vjs MY_VAR="test" -e "import { get } from 'vael:os/env'; console.log(get('MY_VAR'));"
```

- The code is loaded as `[eval].vts` in the working directory, so erasable TypeScript annotations run. Relative imports and `vael.jsonc` / `package.json` discovery start there.
- `-e` / `--eval` may appear once. A missing value, a second eval, or a non-UTF-8 value exits `2` (`` `-e`/`--eval` requires code ``, `` `-e`/`--eval` cannot be specified more than once ``, or `--eval code must be valid UTF-8`).
- Eval cannot be combined with a file, URL, or subcommand (`` `-e`/`--eval` cannot be combined with a file, URL, or subcommand ``).

### Inline `KEY=VALUE`

A leading token whose key matches `[A-Za-z_][A-Za-z0-9_]*` and that contains `=` is an environment assignment, not a filename. The value is everything after the first `=` and may be empty. A later assignment of the same key wins. NUL in the value is rejected without echoing it (`environment variable values must not contain NUL bytes`).

Assignments may sit among leading options, before a file, before `-e`, or before a subcommand (`vjs --no-config MY_VAR=hello -e "1"` and `vjs MY_VAR=hello ./script.vjs` both apply). Leading `KEY=VALUE` is applied for file execution, `-e`/`--eval`, `test`, `lsp`, `db`, and task runs (`vjs tasks <name>` or shorthand). It is ignored by `add`, `install`, bare `tasks`, `--help`, and `--version`. `types` rejects the assignment and exits `2`, except `types --help`, which ignores it. `db` help pages also ignore assignments and do not change the process environment. `vjs tasks KEY=VALUE` with no task name exits `2` (`KEY=VALUE requires a task name`).

### Add a package (`add`)

:::note[Both binaries (`v0.0.0-alpha.12`+)]
`vjs add` and `vjs-lite add` require a build with the `npm` feature (the default release binaries).
:::

```sh
vjs add [options] <specifier>...
vjs-lite add [options] <specifier>...
```

`add` edits one manifest and pins the result in `vael.lock` v2. It does not create `node_modules` and does not execute lifecycle scripts. `VAELJS_ALLOW_REMOTE` is ignored. Network is allowed unless `--offline` is set.

| `add` option         | Behavior                                                                                      |
|----------------------|-----------------------------------------------------------------------------------------------|
| `--config <path>`    | Edit this `vael.jsonc`, `vael.json`, or `package.json`. Any other file name is a usage error. |
| `--name <key>`       | Import-map key. `vael.jsonc` only.                                                            |
| `--package-name <n>` | Package name when creating `vael.jsonc`. Usage error on an existing manifest.                 |
| `--dev`, `-D`        | Write `package.json` `devDependencies`. Rejected when the write target is `vael.jsonc`.       |
| `--offline`                  | Resolve only from `vael.lock` and the CAS.                                                                                                              |
| `--deny-lifecycle-scripts`   | Reject any reachable lifecycle script declaration, including `prepare` (`v0.0.0-alpha.16`+).                                                            |
| `--allow-scripts[=<pkgs>]`   | Select packages for lifecycle script planning (`vael.scripts.lock`); execution remains disabled and returns unsupported (`v0.0.0-alpha.16`+).             |
| `--script-key=<64 hex>`      | Ed25519 public key for verifying detached `vael.scripts.lock` plans against existing `vael.lock` v2 pins (`v0.0.0-alpha.16`+).                          |
| `-h`, `--help`               | Print `add` help.                                                                                                                                       |

Accepted specifiers are `npm:<pkg>[@<range-or-tag>]`, `jsr:@scope/pkg[@<range>]`, and package-form `github:<owner>/<repo>[@<ref>]` / `gh:<owner>/<repo>[@<ref>]` (stored as `github:`). Since `v0.0.0-alpha.13`, a bare name is shorthand for `npm:`: `vjs add zod`, `vjs add zod@^3`, and `vjs add @scope/pkg@2` all work. A subpath, `node:`, `https:`, and `file:` are still rejected. `github:` / `gh:` packages must have a root `vael.jsonc` `exports` map or `package.json` `engines.vaeljs` / `engines.vjs`. Arbitrary Node repositories are not installed. The pin is a 40-character commit SHA. Redirects stay on `codeload.github.com`.

Manifest priority, after `--config`: an existing `vael.jsonc` wins, then `vael.json`, and `package.json` is not touched. If only `package.json` exists in the cwd, `npm:` is written there and `jsr:` / `github:` fail. An existing `vael.json` is edited in place and must stay valid JSON (no comments are inserted). If no manifest exists, `add` creates `vael.jsonc` in the cwd. One failed specifier rolls back the manifest write and the lockfile replace. CAS objects from the failed attempt may remain. They are content-addressed.

`--frozen-lockfile` and `--no-config` are rejected (`` `add` updates vael.lock; --frozen-lockfile is only valid on install ``, `` `add` requires a manifest target ``). `--no-npm` is rejected. At least one specifier is required.

### Install declared dependencies (`install`)

```sh
vjs install [options]
vjs-lite install [options]
```

`install` caches what the manifest already declares. It does not take package arguments, does not write the manifest, and does not prune `vael.lock`.

`vjs` prints:

```text
`install` takes no package arguments.
To add a dependency, use `vjs add <specifier>`.
To cache what the manifest already declares, use `vjs install`.
```

`vjs-lite` prints:

```text
`install` takes no package arguments.
To add a dependency, use `vjs-lite add <specifier>`.
To cache what the manifest already declares, use `vjs-lite install`.
```

Help lines for both subcommands also use the running binary's name.

| `install` option    | Behavior                                                                                                             |
|---------------------|----------------------------------------------------------------------------------------------------------------------|
| `--config <path>`   | Read this `vael.jsonc`, `vael.json`, or `package.json`.                                                              |
| `--frozen-lockfile`        | Fail if `vael.lock` does not already pin every dependency. Does not write the lockfile and does not use the network.                        |
| `--offline`                | Use only `vael.lock` and the CAS. Does not write the lockfile.                                                                              |
| `--deny-lifecycle-scripts` | Reject any reachable lifecycle script declaration, including `prepare` (`v0.0.0-alpha.16`+).                                                |
| `--allow-scripts=<pkgs>`   | Select matching packages for lifecycle script planning (`vael.scripts.lock`); execution remains disabled and returns unsupported.           |
| `--script-key=<64 hex>`    | Ed25519 public key for verifying detached `vael.scripts.lock` plans against existing `vael.lock` v2 pins (`v0.0.0-alpha.16`+).              |
| `-h`, `--help`             | Print `install` help.                                                                                                                       |

`VAELJS_ALLOW_REMOTE` is ignored. Network is allowed unless `--offline` or `--frozen-lockfile` is set. A `vael.jsonc` workspace uses one `vael.lock` beside the workspace root manifest. `package.json` `workspaces` are not installed. Lifecycle scripts are never executed. Nothing creates `node_modules`.

After a successful `add` or `install`, a later `vjs main.ts` loads the pinned `npm:`, `jsr:`, and package-form `github:` imports from the CAS with no `--allow-remote` and no network.

### Tasks (`tasks`)

```sh
vjs tasks
vjs tasks <name> [args...]
vjs tasks run <name> [args...]
vjs [KEY=VALUE...] <name> [args...]
vjs-lite tasks
```

`vjs tasks` lists tasks from the selected `vael.jsonc` or `vael.json`, plus `package.json` `"scripts"` names it does not already define, and exits `0`. `vjs tasks <name>` (or the optional alias `vjs tasks run <name>` when no file or task named `run` exists) runs that task and its dependencies through `neotales-exec-script 0.1.2` (`for`/`while`/`continue` blocks, `$#`, `$0 = vrun`, unbound positionals as empty string, fail-fast on). Arguments after the task name are forwarded literally and appended to the final task command (`$1`, `$2`, … on that task only when `$#` is not referenced). A non-zero dependency stops the schedule.

Top-level shorthand (`vjs build`, `vjs test:all`) runs the task only when no regular file of that name exists. A reserved subcommand name runs only as `vjs tasks <name>`. `vjs tasks build` runs the task even if a file named `build` exists.

| `tasks` option    | Behavior                                                                                                                                           |
|-------------------|----------------------------------------------------------------------------------------------------------------------------------------------------|
| `--config <path>` | Use this `vael.jsonc` or `vael.json`. `package.json` is not accepted here.                                                                         |
| `--no-config`     | Disable discovery. A following token is a file, not a task. `vjs tasks --no-config` exits `2` (`` `--no-config` disables vael.jsonc discovery ``). |
| `-h`, `--help`    | Print `tasks` help. Does not load a manifest.                                                                                                      |

`tasks` rejects `--allow-remote`, `--no-allow-remote`, `--no-node-compat`, `--node-globals`, `--no-node-globals`, `--no-npm`, `--no-npm-cjs`, `--frozen-lockfile`, and `--offline`. A task named in `vael.jsonc` / `vael.json` always wins over a same-named `package.json` script. Scripts are read as strict JSON (comments and trailing commas are not scripts), a `package.json` over 1 MiB is rejected, and no lifecycle hook is ever executed. There is no task `env` field. Use a `KEY=VALUE` prefix. A missing manifest on list or run exits `2` (`no vael.jsonc found`). A missing task name exits `2` (`no task '<name>'`). Schema, `cwd` containment, and the dependency schedule are in [vael.jsonc & Workspaces](/cli/vael-jsonc/).

### Run Tests (`test`)

```sh
vjs test [options] <file-or-glob>...
vjs-lite test [options] <file-or-glob>...
```

- Requires at least one file path or case-sensitive shell-style glob; there is **no** default file discovery.
- Matching files are sorted and deduplicated, and **each file runs in a fresh runtime**.
- Options (`--config`, `--no-config`, `--no-node-compat`, `--allow-remote`, `--no-allow-remote`, `--no-npm`, `--no-npm-cjs`, `--frozen-lockfile`, `--offline`) may appear **before or after** `test` in both `vjs` and `vjs-lite`.
- Use `--` to end option parsing before a pattern starting with `-`.
- A file that registers zero tests, leaves a pending `test("name")`, leaves an unhandled rejection, or leaves unsettled work fails with exit code `1`.

### Emit Declarations (`types`)

```sh
vjs types [--profile <v8|lite>] [--out-dir <dir>]
vjs-lite types [--profile <lite|v8>] [--out-dir <dir>]
```

- `--profile <v8|lite>`: selects which runtime surface to emit (`vjs` defaults to `v8`; `vjs-lite` defaults to `lite`).
- `--out-dir <dir>`: writes the multi-file `types/` directory (`index.d.ts`, `globals.d.ts`, `vael/*.d.ts`, `node/*.d.ts`) instead of printing a single bundled `.d.ts` to stdout.
- `--help` / `-h` after `types` prints `types`-specific help.
- `types` rejects `--config`, `--no-config`, `--no-node-compat`, `--allow-remote`, `--no-allow-remote`, inline `KEY=VALUE`, and any non-default npm flag (`--no-npm`, `--no-npm-cjs`, `--frozen-lockfile`, `--offline`). The npm-flag diagnostic names `--no-npm`, `--frozen-lockfile`, and `--offline`.

### Language Server (`lsp`)

:::note[`vjs` Only (`v0.0.0-alpha.3`)]
`vjs lsp` (`vaeljs-lsp`) is included in `vjs` (`v0.0.0-alpha.3` and later).
:::

```sh
vjs lsp [options]
```

Starts the pure-Rust JSON-RPC 2.0 Language Server Protocol server over standard I/O without booting V8 or running guest JavaScript. Syntax parsing and AST extraction run in an isolated child worker (`vjs lsp --parse-worker`) so malformed or deeply nested edits cannot crash the long-lived LSP server.

| `lsp` Option           | Behavior                                                                                                            |
|------------------------|---------------------------------------------------------------------------------------------------------------------|
| `--stdio`              | Communicate over stdin/stdout (default transport).                                                                  |
| `--profile <v8\|lite>` | Select runtime profile (`v8` or `lite`, default `v8`) for embedded `vaeljs-dts` completions and module diagnostics. |
| `--project <dir>`      | Set an explicit project or workspace root directory (must exist; exits `2` otherwise).                              |
| `--config <path>`      | Use an explicit `vael.jsonc` manifest instead of upward discovery.                                                  |
| `--no-config`          | Disable `vael.jsonc` manifest discovery.                                                                            |
| `--no-node-compat`     | Disable built-in `node:*` compatibility module resolution in diagnostics/completions.                               |
| `-h`, `--help`         | Print `lsp`-specific help.                                                                                          |

`lsp` rejects `--allow-remote`, `--no-allow-remote`, and any non-default npm flag (`--no-npm`, `--no-npm-cjs`, `--frozen-lockfile`, `--offline`). The npm-flag diagnostic names `--no-npm`, `--frozen-lockfile`, and `--offline`.

### Database Migrations (`db migrate`)

:::note[`vjs` Only (`v0.0.0-alpha.3`)]
`vjs db migrate` is included in `vjs` (`v0.0.0-alpha.3` and later) and is available in `vjs` only.
:::

```sh
vjs db migrate <subcommand> [options]
```

| `db migrate` Subcommand | Behavior & Specific Flags                                                                                                                                                                                                               |
|-------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `new <name>`            | Create the next sequential migration files (`0001_name.up.sql` and `.down.sql`). Options: `--dir <path>`, `--single-file` (`NNNN_name.sql` with `-- migrate:up` / `-- migrate:down`), `--no-down`, `--config`, `--no-config`, `--json`. |
| `status`                | Read-only inspection of applied, pending, drift, and dirty state without creating ledger tables. Supports `--json`.                                                                                                                     |
| `plan`                  | Validate checksums and preview planned steps without executing SQL writes. Options: `--direction <up\|down>` (default `up`), `--step <n>`, `--to <version>`, `--show-sql`, `--json`.                                                    |
| `verify`                | Verify local migration files and optionally validate consistency with the database ledger. Options: `--offline`, `--json`.                                                                                                              |
| `up`                    | Apply pending migrations. Options: `--step <n>`, `--to <version>`, `--dry-run`, `--json`.                                                                                                                                               |
| `down`                  | Roll back applied migrations (defaults to `--step 1`; never rolls back all implicitly). Options: `--step <n>`, `--to <version>` (`0` reverts all non-baseline migrations), `--dry-run`, `--json`.                                       |
| `reset`                 | Roll back all applied migrations down to baseline (no-op on empty/uninitialized databases). Requires `--yes`; supports `--dry-run`, `--json`.                                                                                           |
| `flatten`               | Compact applied legacy migrations into an irreversible baseline (SQLite and PostgreSQL only). Requires `--baseline <file>` and `--yes`; optional `--legacy-max <ver>`, `--json`.                                                        |
| `reconcile`             | Clear a dirty migration marker on MySQL or MariaDB after manual operator inspection. Requires `--outcome <applied\|reverted>` and `--yes`; supports `--json`.                                                                           |

#### Common `db migrate` Options

| Option                                                                 | Behavior                                                                                                                                                                                                     |
|------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `--config <path>` / `--no-config`                                      | Use an explicit `vael.jsonc` manifest or disable upward discovery.                                                                                                                                           |
| `--url <dsn>` / `--url-env <VAR>`                                      | Database DSN (`sqlite:`, `postgres://`, `mysql://`, `mariadb://`, `mssql://`) or env var holding the DSN. Cannot combine `--url`/`--url-env` with `--driver`, `--host`, `--port`, `--database`, or `--user`. |
| `--driver <name>`                                                      | `sqlite \| postgres \| mysql \| mariadb \| mssql`.                                                                                                                                                           |
| `--host <host>`, `--port <port>`, `--database <name>`, `--user <user>` | Individual connection overrides (or SQLite file path / `":memory:"` via `--database`).                                                                                                                       |
| `--password-env <VAR>`, `--password-file <path>`                       | Read database password from an environment variable or regular non-symlink UTF-8 file (`<= 64 KiB`). Cannot be combined or repeated.                                                                         |
| `--tls` / `--no-tls`, `--tls-mode <mode>`, `--ca-file <path>`          | TLS mode (`verifyFull \| insecure \| plaintext`, defaults to `verifyFull`). `--ca-file` requires `verifyFull`.                                                                                               |
| `--dir <path>`                                                         | Migrations directory (default `./migrations`).                                                                                                                                                               |
| `--table <name>`, `--schema <name>`, `--module <name>`                 | Ledger table name (default `_vael_migrations`), schema (`public` / `dbo`), and logical module identity (default `app`).                                                                                      |
| `--baseline-version <n>`, `--lock-timeout-ms <ms>`                     | Flatten baseline version (`>= 1`) and lock wait timeout in ms (default `30000`).                                                                                                                             |
| `--managed-objects <csv>`, `--bind <key=ident>`                        | Comma-separated `table` or `schema.table` list checked on first registration; repeatable `{{key}}` identifier bindings.                                                                                      |
| `--json`                                                               | Emit structured JSON on stdout (and JSON errors on stderr).                                                                                                                                                  |

#### Secret Hygiene & Configuration Precedence

`vjs db migrate` enforces strict secret hygiene so credentials never leak into process `argv` or committed manifests:

- **`--password` is rejected:** Passing `--password` or `--password=...` on the command line exits with code `2` without echoing the secret. Use `--password-env <VAR>`, `--password-file <PATH>`, or `VAELJS_DB_PASSWORD`.
- **Inline URL passwords on argv are rejected:** Passing `--url postgres://user:pass@host/db` is rejected; use `--url-env <VAR>`, `VAELJS_DB_URL` / `DATABASE_URL`, or `--password-env` / `--password-file`.
- **No plaintext secrets in `vael.jsonc`:** The `"db"` block accepts `"passwordEnv"` and rejects `"password"`, `"url"`, or inline `://user:pass@` strings (`SecretInManifest`).
- **Precedence:** `CLI flags` > `Environment variables` (`VAELJS_DB_URL` / `DATABASE_URL` / `VAELJS_DB_*`) > `vael.jsonc` `"db"` section.

## Options Reference

| Option                                | Runtimes | Behavior                                                                                                                                                             |
|---------------------------------------|----------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `--config <path>` / `--config=<path>` | Both     | Load an explicit `vael.jsonc` or `vael.json` instead of upward discovery. `add` and `install` also accept `package.json`. Cannot combine with `--no-config`.         |
| `--no-config`                         | Both     | Disable automatic upward `vael.jsonc` / `vael.json` discovery.                                                                                                       |
| `--local-cjs-root <dir>`              | Both     | Opt-in confined `createRequire()` root for local ESM scripts (requires Node compatibility; not inherited by workers or `node:vm`; `v0.0.0-alpha.16`+).               |
| `--allow-native`                      | `vjs`    | Opt-in V8 Node-API loader (`vaeljs-napi`, requires `--features native-addons`) for trusted local `.node` files; `vjs-lite` rejects fail-closed (`v0.0.0-alpha.18`+). |
| `--no-node-compat`                    | Both     | Disable `node:*` modules, Node globals, npm CommonJS, and extra WinterCG globals while keeping native `TextEncoder`, `TextDecoder`, `URL`/`URLSearchParams`, and the WebCrypto subset. |
| `--node-globals`                      | Both     | Add `global`, `process`, `Buffer`, `setImmediate`, and `clearImmediate`. Default `off`; Web globals are already enabled. Cannot be combined with `--no-node-compat`. |
| `--no-node-globals`                   | Both     | Force the five Node-specific globals off, overriding `VAELJS_NODE_GLOBALS`; Web globals remain enabled. Cannot be combined with `--node-globals`.                    |
| `--allow-remote`                      | Both     | Enable `https:`, `gh:`, `github:`, `jsr:`, and network `npm:` fetches.                                                                                               |
| `--no-allow-remote`                   | Both     | Force remote loading off, overriding `VAELJS_ALLOW_REMOTE`.                                                                                                          |
| `--frozen-lockfile`                   | Both     | Refuse any `npm:` or `package.json` resolution not pinned in `vael.lock`.                                                                                            |
| `--offline`                           | Both     | Refuse network fetches for npm packages; resolve strictly from the verified CAS cache.                                                                               |
| `--no-npm`                            | Both     | Disable `npm:` specifiers and `package.json` dependency/`#imports` resolution.                                                                                       |
| `--no-npm-cjs`                        | Both     | Keep `npm:` ESM loading and reject CommonJS package files. Does not unlock user-script `.cjs`. User entrypoints stay strict ESM either way.                          |
| `-e`, `--eval <code>`                 | Both     | Evaluate code instead of a file. See [Inline code](#inline-code--e----eval).                                                                                         |
| `-h`, `--help`                        | Both     | Print concise help (alone, after `test`, `types`, `tasks`, `add`, `install`, after `lsp` in `vjs`, or after `--allow-remote`). The text links here.                  |
| `-V`, `--version`                     | Both     | Print `<name> <version>` (e.g., `vjs 0.0.0-alpha.20`).                                                                                                               |
| `--`                                  | Both     | End option parsing so a file or glob starting with `-` can be passed.                                                                                                |

## Environment Variables

Both `vjs` and `vjs-lite` check `VAELJS_ALLOW_REMOTE` and `VAELJS_NODE_GLOBALS`, and `vjs db migrate` checks `VAELJS_DB_*` / `DATABASE_URL`:

| Variable                                                                                                                              | Accepted Values                                        | Behavior                                                                                                                                                                                                                                   |
|---------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `VAELJS_ALLOW_REMOTE`                                                                                                                 | `1`, `0`, `true`, `false` (case-insensitive)           | Enables or disables remote loading when neither `--allow-remote` nor `--no-allow-remote` is passed. Any invalid value is rejected at startup (exit code `2`), even when an explicit flag overrides it.                                     |
| `VAELJS_NODE_GLOBALS`                                                                                                                 | `1`, `0`, `true`, `false` (case-insensitive)           | Enables or disables the opt-in Node globals when neither `--node-globals` nor `--no-node-globals` is passed. An explicit flag wins; `--no-node-compat` wins over the environment. An invalid value is rejected at startup (exit code `2`). |
| `VAELJS_DB_URL`, `DATABASE_URL`                                                                                                       | Non-empty DSN string                                   | Connection URL for `vjs db migrate` (`VAELJS_DB_URL` takes precedence over `DATABASE_URL`).                                                                                                                                                |
| `VAELJS_DB_DRIVER`, `VAELJS_DB_HOST`, `VAELJS_DB_PORT`, `VAELJS_DB_NAME`, `VAELJS_DB_USER`, `VAELJS_DB_PASSWORD`                      | Driver / connection overrides                          | Override `vael.jsonc` `"db"` connection fields for `vjs db migrate` (`VAELJS_DB_PASSWORD` supplies the password without argv exposure).                                                                                                    |
| `VAELJS_DB_TLS`, `VAELJS_DB_TLS_MODE`, `VAELJS_DB_CA_FILE`                                                                            | Boolean / `verifyFull \| insecure \| plaintext` / path | Override TLS settings for `vjs db migrate`.                                                                                                                                                                                                |
| `VAELJS_DB_DIR`, `VAELJS_DB_TABLE`, `VAELJS_DB_SCHEMA`, `VAELJS_DB_MODULE`, `VAELJS_DB_LOCK_TIMEOUT_MS`, `VAELJS_DB_BASELINE_VERSION` | Path / identifiers / integers                          | Override migration directory and ledger options for `vjs db migrate`.                                                                                                                                                                      |

## Exit Codes

Both `vjs` and `vjs-lite` use the same exit code contract:

| Code | Meaning                                                                                                                                                                                                                                                                                                     |
|------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `0`  | The entry module finished cleanly, every selected test file passed, or `db migrate` succeeded.                                                                                                                                                                                                              |
| `1`  | Runtime failure: module compile/load/strip error, uncaught exception, unhandled rejection, non-converging job queue, failing/pending test, a test file registering zero tests, or a migration/ledger/drift/database error in `vjs db migrate`.                                                              |
| `2`  | Startup failure: invalid CLI flags or `VAELJS_ALLOW_REMOTE`, missing/invalid explicit `--config`, missing `--project` directory on `lsp`, unreadable or unsupported entry file, a test glob that failed to expand, or invalid `db migrate` usage / secret-hygiene rejection / missing `--yes` confirmation. |

If the entry module exits via `node:process` (`process.exit(code)` or `process.exitCode`), the process exits with `code & 0xff`.

## `argv[0]` Symlink Behavior

Both binaries inspect `argv[0]` at startup, extract the basename, and strip a trailing `.exe` suffix on Windows. If you symlink `vjs` as `vael`, usage lines and error prefixes automatically use `vael:` instead of `vjs:`.
