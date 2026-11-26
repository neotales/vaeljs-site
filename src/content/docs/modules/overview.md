---
title: Modules Overview
description: Complete index of all 31 built-in vael:* and node:* modules, plus ambient Vael and console globals across vjs and vjs-lite.
---

VaelJS exposes a canonical, explicit module surface across both the full V8 runtime (`vjs`) and the QuickJS runtime (`vjs-lite`). Built-in modules use the `vael:*` scheme, and opt-outable Node.js automation compatibility modules use the `node:*` scheme.

| Added in | Runtimes | Cargo Feature |
| --- | --- | --- |
| `v0.0.0-alpha.0` | `vjs` (V8: 31 modules) & `vjs-lite` (QuickJS: 25 modules) | Per-module features (enabled by default; `--no-default-features` to strip) |

## Canonical `vael:*` Specifier Rules

Every VaelJS built-in module requires its exact `vael:*` specifier (for example `"vael:fs"` or `"vael:uuid/v4"`). Bare specifiers such as `"fs"`, `"path"`, or `"crypto"` are never silently aliased to `vael:*` modules.

```ts
import { readTextFile } from "vael:fs";
import { v7 } from "vael:uuid/v7";

const id = v7();
const config = readTextFile("./vael.jsonc");
console.log(id, config.length);
```

## Ambient Globals (`Vael` & `console`)

Both runtimes install only two ambient globals — `Vael` and `console` — with no browser or legacy host globals. See the full [Globals Reference](/modules/globals/) for exact TypeScript interfaces and `Vael.getBuiltInModule()` mappings.

## Generating TypeScript Declarations (`types`)

Both `vjs` and `vjs-lite` embed profile-accurate `.d.ts` declarations (`vaeljs-dts`) for IDE support and type checking.

```sh
# Emit a single self-contained .d.ts bundle to stdout
vjs types > vjs.d.ts
vjs-lite types > vjs-lite.d.ts

# Cross-generate the other profile's declarations
vjs types --profile lite > vjs-lite.d.ts
vjs-lite types --profile v8 > vjs.d.ts

# Materialize the full types/ directory (index.d.ts, globals.d.ts, vael/*, node/*)
vjs types --out-dir ./types
```

## `vael:*` Standard Library (20 Modules)

| Specifier | `vjs` (V8) | `vjs-lite` (QuickJS) | Summary | Since |
| --- | --- | --- | --- | --- |
| [`vael:age`](/modules/vael-age/) | Yes | No | X25519 binary age v1 encryption, decryption, and keypair utilities. | `0.0.0-alpha.0` |
| [`vael:assert`](/modules/vael-assert/) | Yes | Yes | Structural equality, identity, error, and rejection assertions. | `0.0.0-alpha.0` |
| [`vael:chars`](/modules/vael-chars/) | Yes | Yes | Unicode scalar character classification and single-code-point case conversion predicates. | `0.0.0-alpha.0` |
| [`vael:console`](/modules/vael-console/) | Yes | Yes | Standard console output methods mirroring `globalThis.console`. | `0.0.0-alpha.0` |
| [`vael:cron`](/modules/vael-cron/) | Yes | No | UTC five-field cron scheduler and next-occurrence calculator. | `0.0.0-alpha.0` |
| [`vael:crypto`](/modules/vael-crypto/) | Yes | Yes | Symmetric AES-256 encryption, SHA-2 hashes/HMACs, PBKDF2, bcrypt, and Shamir secret sharing. | `0.0.0-alpha.0` |
| [`vael:db`](/modules/vael-db/) | Yes | No | Bounded SQLite database queries, transactions, and strict JSON configuration. | `0.0.0-alpha.0` |
| [`vael:fs`](/modules/vael-fs/) | Yes | Yes | Bounded synchronous filesystem operations and atomic file writes. | `0.0.0-alpha.0` |
| [`vael:http`](/modules/vael-http/) | Yes | No | Go-style HTTP/1.1 server, ServeMux router, middleware, and immutable request/response types. | `0.0.0-alpha.0` |
| [`vael:os`](/modules/vael-os/) | Yes | Yes | Host compilation-target operating system and CPU architecture constants. | `0.0.0-alpha.0` |
| [`vael:path`](/modules/vael-path/) | Yes | Yes | Lexical POSIX and Windows path manipulation utilities. | `0.0.0-alpha.0` |
| [`vael:slices`](/modules/vael-slices/) | Yes | Yes | Mutable and read-only live views over arrays, typed arrays, and Unicode code-point slices. | `0.0.0-alpha.0` |
| [`vael:ssh`](/modules/vael-ssh/) | Yes | Yes | Synchronous SSH command execution with mandatory host-key verification. | `0.0.0-alpha.0` |
| [`vael:stdio`](/modules/vael-stdio/) | Yes | No | Bounded synchronous byte readers, writers, and standard output streams. | `0.0.0-alpha.0` |
| [`vael:strings`](/modules/vael-strings/) | Yes | Yes | Unicode 16.0 case-folding string comparisons and code-point trimming. | `0.0.0-alpha.0` |
| [`vael:template`](/modules/vael-template/) | Yes | Yes | Go `text/template` engine with Sprig helpers, template sets, and HTML escaping. | `0.0.0-alpha.0` |
| [`vael:test`](/modules/vael-test/) | Yes | Yes | Sequential registration-based test runner and reporting API. | `0.0.0-alpha.0` |
| [`vael:uuid`](/modules/vael-uuid/) | Yes | Yes | RFC 9562 UUID v4 and v7 generators backed by the operating system CSPRNG. | `0.0.0-alpha.0` |
| [`vael:uuid/v4`](/modules/vael-uuid-v4/) | Yes | Yes | RFC 9562 version 4 (random) UUID generator. | `0.0.0-alpha.0` |
| [`vael:uuid/v7`](/modules/vael-uuid-v7/) | Yes | Yes | RFC 9562 version 7 (Unix-time-ordered + random) UUID generator. | `0.0.0-alpha.0` |

## `node:*` Compatibility Modules (11 Modules)

All `node:*` modules require the `node-compat` Cargo feature (enabled by default) and can be disabled at runtime with `--no-node-compat`.

| Specifier | `vjs` (V8) | `vjs-lite` (QuickJS) | Summary | Since |
| --- | --- | --- | --- | --- |
| [`node:buffer`](/modules/node-buffer/) | Yes | Yes | Node-compatible `Buffer` implementation backed by `Uint8Array`. | `0.0.0-alpha.0` |
| [`node:child_process`](/modules/node-child-process/) | Yes | Yes | Node-compatible synchronous and async child process execution without a shell. | `0.0.0-alpha.0` |
| [`node:crypto`](/modules/node-crypto/) | Yes | Yes | Node-compatible cryptographic hashes, HMACs, CSPRNG, PBKDF2, and constant-time comparison. | `0.0.0-alpha.0` |
| [`node:fs`](/modules/node-fs/) | Yes | Yes | Node-compatible synchronous and promise-based filesystem operations. | `0.0.0-alpha.0` |
| [`node:fs/promises`](/modules/node-fs-promises/) | Yes | No | Node-compatible promise-based filesystem operations. | `0.0.0-alpha.0` |
| [`node:os`](/modules/node-os/) | Yes | Yes | Node-compatible operating system metadata utilities. | `0.0.0-alpha.0` |
| [`node:path`](/modules/node-path/) | Yes | Yes | Node-compatible filesystem path manipulation utilities. | `0.0.0-alpha.0` |
| [`node:path/posix`](/modules/node-path-posix/) | Yes | Yes | Node-compatible POSIX path manipulation utilities (`node:path/posix`). | `0.0.0-alpha.0` |
| [`node:path/win32`](/modules/node-path-win32/) | Yes | Yes | Node-compatible Windows path manipulation utilities (`node:path/win32`). | `0.0.0-alpha.0` |
| [`node:process`](/modules/node-process/) | Yes | Yes | Node-compatible process metadata, environment variables, working directory, and exit control. | `0.0.0-alpha.0` |
| [`node:url`](/modules/node-url/) | Yes | Yes | Node-compatible WHATWG `URL`, `URLSearchParams`, and `file://` path conversion helpers. | `0.0.0-alpha.0` |
