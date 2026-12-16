---
title: VaelJS v0.0.0-alpha.15 — async-first filesystem and a rebuilt Wasm playground
date: 2026-12-11
authors:
  - neotales
tags:
  - release
  - filesystem
  - wasm
excerpt: "VaelJS v0.0.0-alpha.15 changes vael:fs to async-first I/O, adds explicit Sync variants, and brings the new filesystem API to the browser playground."
---

**VaelJS `v0.0.0-alpha.15` breaks existing [`vael:fs`](/modules/vael-fs/) callers.** Unsuffixed filesystem I/O now returns promises or async iterables. Scripts that need blocking I/O must call the explicit `*Sync` variants. This applies to `vjs`, `vjs-lite`, and the rebuilt [Wasm playground](/playground/).

## Breaking Changes and Migration Guide

Audit imports from `"vael:fs"`, then regenerate declarations with `vjs types`. The separate `"vael:fs/acl"` module is unaffected.

| Before alpha.15                   | Async in alpha.15                            | Blocking in alpha.15                       |
|-----------------------------------|----------------------------------------------|--------------------------------------------|
| `const text = readTextFile(path)` | `const text = await readTextFile(path)`      | `const text = readTextFileSync(path)`      |
| `writeTextFile(path, text)`       | `await writeTextFile(path, text)`            | `writeTextFileSync(path, text)`            |
| `remove(path, options)`           | `await rm(path, options)`                    | `rmSync(path, options)`                    |
| `for (const e of readDir(dir))`   | `for await (const e of readdir(dir))`        | `for (const e of readdirSync(dir))`        |
| `exists(path)` before reading     | `await readTextFile(path)`; handle not-found | `readTextFileSync(path)`; handle not-found |

- The same async-first rule applies to `readFile`, `writeFile`, `writeFileAtomic`, `stat`, `lstat`, `mkdir`, `copyFile`, `rename`, `realpath`, and other unsuffixed I/O. In `writeFileAtomic`, `{ sync: true }` requests a flush before publication; use `writeFileAtomicSync` for blocking execution.
- `readDir` is gone. `readdir` and `readdirSync` produce async and sync iterables of frozen `DirEntry` records, not arrays. Use `[...readdirSync(dir)]` if you need a synchronous snapshot.
- `exists` is gone, with no `existsSync`. Perform the intended operation directly to avoid a check-then-use race. The trap-free `isNotFoundError`, `isAlreadyExistsError`, and `isPermissionDeniedError` predicates distinguish expected failures. `NotFoundError`, `AlreadyExistsError`, `SubdirectoryMoveError`, and `WalkError` extend `Error` directly and expose a stable `VAEL_FS_*` `.code`. Rethrow failures you did not intend to handle.

For example, run the following as `vjs state.vts` (or `vjs-lite state.vts`) to fall back only when `state.json` is missing:

```ts
import { isNotFoundError, readTextFile } from "vael:fs";

let state: string;
try {
  state = await readTextFile("./state.json", { maxBytes: 65_536 });
} catch (error) {
  if (!isNotFoundError(error)) throw error;
  state = "{}";
}
console.log(state);
```

## Filesystem parity with `@neotales/fs@0.0.0`

The root `vael:fs` module now exports **81 runtime values and 22 TypeScript types**.

- **Open files and streams:** `open` / `create` and their `*Sync` variants return `FsFile` handles with readable and writable Web Streams, explicit disposal, and real OS advisory locks on native platforms. Native streams also work with private Web intrinsics under `--no-node-compat` without exposing those globals.
- **Traversal and publication:** `walk` and `expandGlob` offer async and sync iterables. Recursive `copy` and `move` do not overwrite by default. Copies use exclusive creation for no-clobber output; same-filesystem no-clobber moves use atomic no-replace publication where supported (including Linux and Windows). A recursive copy or cross-device move is not a transaction: a failure can leave partial output.
- **Directories and temporary paths:** `ensureDir`, `ensureFile`, `ensureLink`, `ensureSymlink`, `emptyDir`, `mktemp`, and `mkdtemp`.
- **Metadata and path operations:** `chmod`, `chown`, `link`, `symlink`, `readlink`, `truncate`, `utime`, `isdir`, and `isfile`, all with blocking counterparts. `cwd`, `uid`, `gid`, and `umask` expose process filesystem context. `FileInfo` adds `Date` timestamps and Unix metadata alongside `modifiedMs` and `readonly`.
- **Vael defaults remain:** text decoding is strict UTF-8, reads and writes support `maxBytes` caps in both modes, and `copyFile` defaults to `overwrite: false`. Workers cannot change the process umask.

The `wasm32` `virtual-fs` backend exposes the same API over an isolated in-memory filesystem with stable inodes and quota accounting. Native-only operations such as links, permission changes, and advisory locks report `VAEL_FS_UNSUPPORTED`. The rebuilt playground still ships **32 `vael:*` modules**, with **eight updated or verified presets** and a regenerated API index.

## Platform fixes and availability

On Windows, environment enumeration filters out pseudo-entries such as `=C:` that track per-drive working directories. The `node:worker_threads` lifecycle pump now stops cleanly when `terminate()` releases the native worker.

The [GitHub Release](https://github.com/vaelworks/vaeljs/releases/tag/v0.0.0-alpha.15) has **24 assets and four attestations** (SLSA build provenance, SPDX, and two CycloneDX attestations). All **15 workspace crates** are published on [crates.io](https://crates.io/crates/vaeljs-lite-core). Hosted [`latest.txt`](/latest.txt) names **`v0.0.0-alpha.15`**.

See [Installation](/getting-started/installation/) and the [filesystem API reference](/modules/vael-fs/) for runtime limits and per-operation contracts. Public Rust and JavaScript APIs remain unstable.
