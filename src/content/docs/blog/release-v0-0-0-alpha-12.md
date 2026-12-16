---
title: VaelJS v0.0.0-alpha.12 — confined npm CommonJS, vael.lock v2, and tasks
date: 2026-12-09
authors:
  - neotales
tags:
  - release
  - node-compat
  - npm
  - cli
excerpt: "VaelJS v0.0.0-alpha.12 turns on confined npm: CommonJS on vjs and vjs-lite, lifts the Top-100 npm scorecard from 37%/36% to 64%/63%, expands node:* through Phases 1–3C, and adds vjs add, vjs install, vael.lock v2, and Deno-style tasks."
---

Today we are releasing **VaelJS `v0.0.0-alpha.12`**. Module counts are unchanged: `vjs` is still **111 built-in modules** (`72 vael:*` — 69 default + 3 opt-in messaging — and `39 node:*`, **108 default**). `vjs-lite` is still **93 default modules** (`63 vael:*` + `30 node:*`). The browser Wasm playground stays at **32 `vael:*` modules**. What changed is what those modules, and the CLI around them, can actually load.

The [GitHub Release](https://github.com/vaelworks/vaeljs/releases/tag/v0.0.0-alpha.12) is live: 24 assets, SLSA build provenance, SPDX / CycloneDX attestations, and all 15 crates at `0.0.0-alpha.12` on [crates.io](https://crates.io/crates/vaeljs-lite-core). Hosted [`latest.txt`](https://vaeljs.com/latest.txt) names **`v0.0.0-alpha.12`**. An omitted `install.sh` / `install.ps1` version installs that tag.

## Confined `npm:` CommonJS

CommonJS is on by default **inside a resolved `npm:` package**, on both V8 and QuickJS. User scripts stay strict ESM. `vjs app.cjs` is still rejected. `globalThis.Buffer`, `globalThis.process`, and `require` stay `undefined` in your entry module. `--no-npm-cjs` keeps `npm:` ESM loading and rejects CommonJS package files. Native addons and lifecycle scripts stay out.

The manual Top-100 npm scorecard, captured `2026-12-09` against 100 packages on both binaries, moved from the prior **`37%` / `36%`** baseline to **`64/100` (`64%`) on `vjs`** and **`63/100` (`63%`) on `vjs-lite`**. Of the 73 failing runs, `cjs-unsupported` is 2. The remaining misses are mostly missing APIs, not a blanket CommonJS refusal. This workflow is `workflow_dispatch` only. It does not gate push or release CI.

## `node:*` Phases 1–3C

The specifier list is the same 39 / 30. The implementations grew, tagged `@since 0.0.0-alpha.12` in [`vaeljs-dts`](/modules/overview/):

- [`node:child_process`](/modules/node-child-process/) `spawn` with streaming `stdio`, plus `process.env` forwarding into the child.
- [`node:process`](/modules/node-process/) `getBuiltinModule` for a shipped builtin.
- Fifteen callback [`node:fs`](/modules/node-fs/) APIs (`readFile`, `writeFile`, `readdir`, `utimes`, and the rest), `Buffer` paths, and bounded recursive `readdir`, on both engines.
- Incremental streaming [`node:zlib`](/modules/node-zlib/), `flush`, and pure-Rust **brotli `9.1.5`** (`brotliCompress` / `brotliDecompress` and the stream constructors). No `zstd`.
- Legacy [`node:url`](/modules/node-url/) `parse` / `format` / `resolve` / `Url`, still capped at 64 KiB.
- Linear, ReDoS-free [`node:util`](/modules/node-util/) `debuglog` / `debug`, plus `Stream` and `util.inherits`. Empty-EOF `readable` listeners match the Node 26 rule.
- Callable `Buffer(...)` on [`node:buffer`](/modules/node-buffer/).
- [`node:os`](/modules/node-os/) `userInfo` and `networkInterfaces`.
- V8 [`AsyncLocalStorage`](/modules/node-async-hooks/) now follows `http`, `net`, and `scheduleMicrotask`. `vjs-lite` still has no `node:async_hooks`.

`wasm32` still ships zero `node:*` modules.

## `vjs add`, `vjs install`, and `vael.lock` v2

Both binaries gained the same two subcommands. `add` edits a manifest and pins the result. `install` caches what the manifest already declares. `vjs install npm:lodash` is a usage error, not an alias of `add`.

```sh
vjs add npm:zod@^3.24.0
vjs add jsr:@std/assert@^1
vjs add github:owner/repo@v1.2.3
vjs install --frozen-lockfile
```

Accepted package forms are `npm:`, `jsr:` (JSR `moduleGraph2`, loaded later from the CAS with no `--allow-remote`), and package-form `github:` / `gh:`. A GitHub package must have a root `vael.jsonc` `exports` map, or `package.json` `engines.vaeljs` / `engines.vjs`. The pin is a 40-character commit SHA. Redirects stay on `codeload.github.com`. Arbitrary Node repositories are not installed. File-form `gh:owner/repo@ref/path.ts` is still a single remote file and still needs `--allow-remote`.

Manifest priority is `vael.jsonc`, then `package.json` for `npm:` only. `jsr:` and `github:` are not written into `package.json`. `--config` wins outright. `vael.jsonc` edits keep comments. A `vael.jsonc` workspace shares one root `vael.lock`. Nothing creates `node_modules`. Lifecycle scripts are never executed.

`add` and `install` write **`vael.lock` v2**. An existing npm-only v1 file still loads. A runtime persist of an untouched v1 file stays v1. `--offline` serves the CAS without network and without `--allow-remote`. `add` and `install` ignore `VAELJS_ALLOW_REMOTE`.

## Tasks, `-e`, and `--help`

`vael.jsonc` `"tasks"` is a real field. A task is a string command, or an object with `command`, optional `description`, `dependencies`, and `cwd`. There is no `env` field. Put secrets in the shell, not the manifest.

```jsonc
{
  "name": "@app/my-app",
  "tasks": {
    "build": "vjs build.vts",
    "test:all": {
      "command": "vjs test tests/",
      "dependencies": ["build"]
    }
  }
}
```

```sh
vjs tasks
vjs build
vjs test:all
vjs tasks build --watch
```

Shorthand runs only when no regular file of that name exists. A reserved name (`test`, `types`, `add`, `install`, `tasks`, …) runs only as `vjs tasks <name>`. Execution goes through `neotales-exec-script 0.0.0-alpha.6` with templates off. Arguments after the name are `$1`, `$2`, … on that task only.

`-e` / `--eval` runs inline code as `[eval].vts` in the working directory, so erasable TypeScript works. Inline `KEY=VALUE` prefixes apply to a file, an eval, or a task:

```sh
vjs MY_VAR="test" -e "import { get } from 'vael:env'; console.log(get('MY_VAR'));"
```

`--help` is one screen and links [Commands & Flags](/cli/commands/).

## Installers and dependency pins

`install.sh` runs on Linux, macOS bash 3.2+, and Windows Git Bash / MSYS2 / Cygwin. `install.ps1` runs on Windows PowerShell 5.1 and 7+, and on Linux and macOS `pwsh` 7+. On Windows, `Unblock-File` runs only after the SHA-256 check matches. See [Installation](/getting-started/installation/).

`neotales-dbapi*` and `neotales-migration*` are pinned to **`0.0.0-alpha.4`**. `neotales-exec` and `neotales-exec-script` are pinned to **`0.0.0-alpha.6`**. The tag-driven `@neotales/types-vaeljs` npm workflow is removed until npm setup exists. `vjs types` still emits declarations, and `eng/build-npm-types.py --self-test` still runs in CI.

Install or update via [Installation](/getting-started/installation/), read the new flags in [Commands & Flags](/cli/commands/), or compare engines in [vjs vs vjs-lite](/getting-started/vjs-vs-vjs-lite/).
