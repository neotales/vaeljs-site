---
title: Commands & Flags
description: Exact CLI reference for vjs and vjs-lite subcommands (including vjs lsp on dev), flags, environment variables, exit codes, and argv[0] behavior.
---

Both **`vjs`** and **`vjs-lite`** execute ECMAScript modules (`.js`, `.mjs`, extensionless) and erasable TypeScript (`.ts`, `.mts`), run isolated test suites, and emit `.d.ts` declarations. `vjs` also provides the **`lsp`** Language Server Protocol subcommand on `dev`.

## Subcommands

### Run a Module

```sh
vjs [options] <file-or-url>
vjs-lite [options] <file-or-url>
```

- Use `--` before a filename that starts with `-` (e.g., `vjs -- -script.ts`).
- `vjs` treats `https://`, `http://`, `gh:`, and `github:` inputs as URLs; `vjs-lite` treats `https://`, `http://`, `gh:`, `github:`, and `jsr:` inputs as URLs (gated by `--allow-remote` or `VAELJS_ALLOW_REMOTE`, with plaintext `http://` always rejected by the loader).
- Calling `vjs` or `vjs-lite` with no arguments prints an error and exits with code `2`.

### Run Tests (`test`)

```sh
vjs test [options] <file-or-glob>...
vjs-lite test [options] <file-or-glob>...
```

- Requires at least one file path or case-sensitive shell-style glob; there is **no** default file discovery.
- Matching files are sorted and deduplicated, and **each file runs in a fresh runtime**.
- Options (`--config`, `--no-config`, `--no-node-compat`, `--allow-remote`, `--no-allow-remote`, `--no-npm`, `--frozen-lockfile`, `--offline`) may appear **before or after** `test` in both `vjs` and `vjs-lite`.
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
- `types` rejects `--config`, `--no-config`, `--no-node-compat`, `--allow-remote`, `--no-allow-remote`, `--no-npm`, `--frozen-lockfile`, and `--offline`.

### Language Server (`lsp`)

:::note[Landed on `dev`]
`vjs lsp` (`vaeljs-lsp`) is landed on `dev` ahead of `v0.0.0-alpha.2`.
:::

```sh
vjs lsp [options]
```

Starts the pure-Rust JSON-RPC 2.0 Language Server Protocol server over standard I/O without booting V8 or running guest JavaScript. Syntax parsing and AST extraction run in an isolated child worker (`vjs lsp --parse-worker`) so malformed or deeply nested edits cannot crash the long-lived LSP server.

| `lsp` Option | Behavior |
| --- | --- |
| `--stdio` | Communicate over stdin/stdout (default transport). |
| `--profile <v8\|lite>` | Select runtime profile (`v8` or `lite`, default `v8`) for embedded `vaeljs-dts` completions and module diagnostics. |
| `--project <dir>` | Set an explicit project or workspace root directory (must exist; exits `2` otherwise). |
| `--config <path>` | Use an explicit `vael.jsonc` manifest instead of upward discovery. |
| `--no-config` | Disable `vael.jsonc` manifest discovery. |
| `--no-node-compat` | Disable built-in `node:*` compatibility module resolution in diagnostics/completions. |
| `-h`, `--help` | Print `lsp`-specific help. |

`lsp` rejects `--allow-remote`, `--no-allow-remote`, `--no-npm`, `--frozen-lockfile`, and `--offline`.

## Options Reference

| Option | Runtimes | Behavior |
| --- | --- | --- |
| `--config <path>` / `--config=<path>` | Both | Load an explicit `vael.jsonc` manifest instead of upward discovery. Cannot combine with `--no-config`. |
| `--no-config` | Both | Disable automatic upward `vael.jsonc` discovery. |
| `--no-node-compat` | Both | Disable built-in `node:*` compatibility modules at runtime. |
| `--allow-remote` | Both | Enable `https:`, `gh:`, `github:`, `jsr:`, and network `npm:` fetches. |
| `--no-allow-remote` | Both | Force remote loading off, overriding `VAELJS_ALLOW_REMOTE`. |
| `--frozen-lockfile` | Both | Refuse any `npm:` or `package.json` resolution not pinned in `vael.lock`. |
| `--offline` | Both | Refuse network fetches for npm packages; resolve strictly from the verified CAS cache. |
| `--no-npm` | Both | Disable `npm:` specifiers and `package.json` dependency/`#imports` resolution. |
| `-h`, `--help` | Both | Print help (alone, after `test`, after `types`, after `lsp` in `vjs`, or after `--allow-remote` in `vjs`). |
| `-V`, `--version` | Both | Print `<name> <version>` (e.g., `vjs 0.0.0-alpha.1`). |
| `--` | Both | End option parsing so a file or glob starting with `-` can be passed. |

## Environment Variables

Both `vjs` and `vjs-lite` check one persistent environment setting:

| Variable | Accepted Values | Behavior |
| --- | --- | --- |
| `VAELJS_ALLOW_REMOTE` | `1`, `0`, `true`, `false` (case-insensitive) | Enables or disables remote loading when neither `--allow-remote` nor `--no-allow-remote` is passed. Any invalid value is rejected at startup (exit code `2`), even when an explicit flag overrides it. |

## Exit Codes

Both `vjs` and `vjs-lite` use the same exit code contract:

| Code | Meaning |
| --- | --- |
| `0` | The entry module finished cleanly, or every selected test file passed. |
| `1` | Runtime failure: module compile/load/strip error, uncaught exception, unhandled rejection, non-converging job queue, failing/pending test, or a test file registering zero tests. |
| `2` | Startup failure: invalid CLI flags or `VAELJS_ALLOW_REMOTE`, missing/invalid explicit `--config`, missing `--project` directory on `lsp`, unreadable or unsupported entry file, or a test glob that failed to expand. |

If the entry module exits via `node:process` (`process.exit(code)` or `process.exitCode`), the process exits with `code & 0xff`.

## `argv[0]` Symlink Behavior

Both binaries inspect `argv[0]` at startup, extract the basename, and strip a trailing `.exe` suffix on Windows. If you symlink `vjs` as `vael`, usage lines and error prefixes automatically use `vael:` instead of `vjs:`.
