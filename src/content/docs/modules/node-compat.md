---
title: Node Compatibility (node:*)
description: Opt-outable Node.js automation compatibility modules (11 in vjs, 10 in vjs-lite) using canonical node:* specifiers.
---

VaelJS includes an automation-focused subset of Node.js built-in modules backed by `vaeljs-node-core`. Every module requires its **canonical `node:*` specifier** — bare names such as `"fs"`, `"path"`, `"crypto"`, or `"child_process"` are never silently aliased to `node:*` or `vael:*` modules.

| Added in | Runtimes | Cargo Feature |
| --- | --- | --- |
| `v0.0.0-alpha.0` | `vjs` (V8: 11 modules) & `vjs-lite` (QuickJS: 10 modules) | `node-compat` (enabled by default in both cores; runtime opt-out via `--no-node-compat`) |

## Enabling & Opting Out

- **Default enabled**: Both `vjs` and `vjs-lite` include `node:*` compatibility via the `node-compat` Cargo feature.
- **Runtime opt-out**: Pass `--no-node-compat` to disable all `node:*` imports at runtime (`vjs --no-node-compat script.ts`, `vjs-lite test --no-node-compat`).
- **Compile-time opt-out**: Build with `--no-default-features` to exclude `vaeljs-node-core` completely.

Every `node:*` module provides both named exports and a matching `default` export.

## Availability Summary

`vjs` (V8) exposes **11 modules**; `vjs-lite` (QuickJS) exposes **10 modules** (`node:fs/promises`, `node:fs.promises`, and `node:child_process.execFile` are V8-only).

## `node:path`, `node:path/posix` & `node:path/win32`

Available in **both `vjs` and `vjs-lite`**.

| Module | Named Exports | Notes | Since |
| --- | --- | --- | --- |
| `node:path` | `sep`, `delimiter`, `join`, `resolve`, `normalize`, `relative`, `dirname`, `basename`, `extname`, `parse`, `format`, `isAbsolute`, `posix`, `win32` | Uses host dialect; `.posix` and `.win32` expose fixed dialects. | `0.0.0-alpha.0` |
| `node:path/posix` | Same exports (`sep: "/"`, `delimiter: ":"`) | Fixed POSIX dialect. | `0.0.0-alpha.0` |
| `node:path/win32` | Same exports (`sep: "\\"`, `delimiter: ";"`) | Fixed Win32 dialect. | `0.0.0-alpha.0` |

## `node:os`

Available in **both `vjs` and `vjs-lite`**.

| Export | Signature / Type | Description | Since |
| --- | --- | --- | --- |
| `platform`, `arch` | `() => string` | Node-vocabulary platform (`"linux"`, `"darwin"`, `"win32"`) and arch (`"x64"`, `"arm64"`). | `0.0.0-alpha.0` |
| `EOL` | `"\n" \| "\r\n"` | Host line-ending constant. | `0.0.0-alpha.0` |
| `homedir`, `tmpdir`, `hostname` | `() => string` | User home directory, temp directory, and host name. | `0.0.0-alpha.0` |
| `cpus` | `() => CpuInfo[]` | Logical CPU records (`{ model, speed, times: { user, nice, sys, idle, irq } }`). | `0.0.0-alpha.0` |
| `endianness` | `() => "BE" \| "LE"` | CPU byte order. | `0.0.0-alpha.0` |
| `type`, `machine` | `() => string` | OS name and machine architecture string. | `0.0.0-alpha.0` |

## `node:process`

Available in **both `vjs` and `vjs-lite`**.

| Export | Type / Signature | Description | Since |
| --- | --- | --- | --- |
| `argv` | `readonly string[]` | Command-line argument vector. | `0.0.0-alpha.0` |
| `cwd`, `chdir` | `() => string`, `(directory: string) => void` | Get or change the current working directory. | `0.0.0-alpha.0` |
| `env` | `Record<string, string \| undefined>` | Process environment variables. | `0.0.0-alpha.0` |
| `exit`, `exitCode` | `(code?: number) => never`, `number \| undefined` | Terminate process or set exit code. | `0.0.0-alpha.0` |
| `platform`, `arch`, `pid` | `string`, `string`, `number` | Target platform, architecture, and process ID. | `0.0.0-alpha.0` |
| `version`, `versions` | `string`, `Readonly<Record<string, string>>` | Runtime version metadata. | `0.0.0-alpha.0` |
| `hrtime` | `(time?: [number, number]) => [number, number]` + `.bigint(): bigint` | Monotonic high-resolution timer. | `0.0.0-alpha.0` |

## `node:fs` & `node:fs/promises`

`node:fs` is available in **both `vjs` and `vjs-lite`** (without `promises` on `vjs-lite`); `node:fs/promises` and `node:fs.promises` are **`vjs` (V8) only**. Path arguments accept `string` or `URL`-like `{ href, protocol }` objects.

| Module | Exports | Since |
| --- | --- | --- |
| `node:fs` (both) | `readFileSync`, `writeFileSync`, `appendFileSync`, `existsSync`, `statSync`, `lstatSync`, `readdirSync`, `mkdirSync`, `rmSync`, `unlinkSync`, `renameSync`, `copyFileSync`, `realpathSync`, `mkdtempSync`, `constants` (`F_OK`, `R_OK`, `W_OK`, `X_OK`, `COPYFILE_EXCL`, `COPYFILE_FICLONE`, `COPYFILE_FICLONE_FORCE`) | `0.0.0-alpha.0` |
| `node:fs` (V8 only) | `promises` (`FsPromises` interface matching `node:fs/promises`) | `0.0.0-alpha.0` |
| `node:fs/promises` (V8 only) | `readFile`, `writeFile`, `appendFile`, `stat`, `lstat`, `readdir`, `mkdir`, `rm`, `unlink`, `rename`, `copyFile`, `realpath`, `mkdtemp`, `constants` | `0.0.0-alpha.0` |

Supported text encodings (`TextEncoding`): `"utf8" | "utf-8" | "hex" | "base64" | "base64url" | "latin1" | "ascii"`.

## `node:child_process`

Executes subprocesses **without spawning a shell**, with concurrent bounded pipe draining and timeout reaping.

| Export | Availability | Signature / Notes | Since |
| --- | --- | --- | --- |
| `spawnSync` | `vjs` & `vjs-lite` | `(command, args?, options?) => SpawnSyncReturns` (`{ status, signal, stdout, stderr, error?, timedOut }`) | `0.0.0-alpha.0` |
| `execFileSync` | `vjs` & `vjs-lite` | `(file, args?, options?) => Uint8Array \| string` | `0.0.0-alpha.0` |
| `execFile` | **`vjs` V8 only** | Returns `Promise<{ stdout, stderr }>` or accepts trailing `(err, stdout, stderr)` callback. | `0.0.0-alpha.0` |

`ChildProcessOptions`: `{ cwd?, env?, input?, encoding?, timeout?, maxBuffer? }`.

## `node:buffer`

Available in **both `vjs` and `vjs-lite`**. Exports `Buffer` (extending `Uint8Array`):

| Export / Member | Signature | Description | Since |
| --- | --- | --- | --- |
| `Buffer.from` | `(value, encodingOrOffset?, length?) => Buffer` | Create a `Buffer` from string, `ArrayBuffer`, `Uint8Array`, or array. | `0.0.0-alpha.0` |
| `Buffer.alloc` / `allocUnsafe` | `(size, fill?, encoding?) => Buffer` | Allocate a zeroed (or filled) `Buffer` of `size` bytes. | `0.0.0-alpha.0` |
| `Buffer.concat` | `(list, totalLength?) => Buffer` | Concatenate an array of `Uint8Array` / `Buffer` chunks. | `0.0.0-alpha.0` |
| `Buffer.isBuffer` | `(value: unknown) => value is Buffer` | Return `true` if `value` is a `Buffer`. | `0.0.0-alpha.0` |
| `Buffer.byteLength` | `(value, encoding?) => number` | Return encoded byte length. | `0.0.0-alpha.0` |
| `Buffer.prototype.toString` | `(encoding?, start?, end?) => string` | Decode slice to string (`utf8`, `hex`, `base64`, `base64url`, `latin1`, `ascii`). | `0.0.0-alpha.0` |
| `Buffer.prototype.toJSON` | `() => { type: "Buffer"; data: number[] }` | Serialize to JSON-compatible byte descriptor. | `0.0.0-alpha.0` |
| `Buffer.prototype.equals` | `(otherBuffer: Uint8Array) => boolean` | Byte-for-byte equality comparison. | `0.0.0-alpha.0` |

## `node:url`

Available in **both `vjs` and `vjs-lite`**.

| Export | Description | Since |
| --- | --- | --- |
| `URL` | WHATWG URL class with `URL.canParse(url, base?)` and `URL.parse(url, base?)`. | `0.0.0-alpha.0` |
| `URLSearchParams` | Query parameter parser/serializer (`size`, `append`, `delete`, `get`, `getAll`, `has`, `set`, `sort`, `toString`, iterators). | `0.0.0-alpha.0` |
| `fileURLToPath` | `(url: string \| URL) => string` — hardened `file:` URL to local path conversion. | `0.0.0-alpha.0` |
| `pathToFileURL` | `(path: string) => URL` — local path to `file:` URL conversion. | `0.0.0-alpha.0` |

## `node:crypto`

Available in **both `vjs` and `vjs-lite`**.

| Export | Signature | Description | Since |
| --- | --- | --- | --- |
| `randomBytes` | `(size: number) => Uint8Array` | OS CSPRNG bytes. | `0.0.0-alpha.0` |
| `randomUUID` | `() => string` | RFC 9562 v4 UUID string. | `0.0.0-alpha.0` |
| `createHash` | `(algorithm: string) => Hash` | Incremental hash (`update`, `digest`). | `0.0.0-alpha.0` |
| `createHmac` | `(algorithm: string, key: BinaryLike) => Hmac` | Incremental HMAC (`update`, `digest`). | `0.0.0-alpha.0` |
| `pbkdf2Sync` | `(password, salt, iterations, keylen, digest) => Uint8Array` | Synchronous PBKDF2 key derivation. | `0.0.0-alpha.0` |
| `timingSafeEqual` | `(a: ArrayBufferView, b: ArrayBufferView) => boolean` | Constant-time byte comparison. | `0.0.0-alpha.0` |

## Example

```ts
import { Buffer } from "node:buffer";
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cwd, env } from "node:process";
import { pathToFileURL } from "node:url";

const dir = mkdtempSync(join(tmpdir(), "vael-node-"));
try {
  const file = join(dir, `${randomUUID()}.txt`);
  writeFileSync(file, Buffer.from(`cwd=${cwd()}\n`, "utf8"));
  console.log(pathToFileURL(file).href, readFileSync(file, "utf8").trim());
  const out = execFileSync("echo", ["ok"], { encoding: "utf8", env });
  console.log(out.trim());
} finally {
  rmSync(dir, { recursive: true, force: true });
}
```
