---
title: Modules Overview
description: Complete index of all 156 built-in vael:* and node:* modules, plus ambient Vael and console globals across vjs and vjs-lite.
---

VaelJS exposes a canonical, explicit module surface across both the full V8 runtime (`vjs`) and the QuickJS runtime (`vjs-lite`). Built-in modules use the `vael:*` scheme, and opt-outable Node.js automation compatibility modules use the `node:*` scheme.

| Added in | Runtimes | Cargo Feature |
| --- | --- | --- |
| `v0.0.0-alpha.0`–`v0.0.0-alpha.20` | `vjs` (V8: 156 total, 152 default) & `vjs-lite` (QuickJS: 148 declared, 147 default) | Per-module features; 3 messaging modules + `vael:otel` opt-in on V8, `vael:otel` & `vael:db`/`vael:db/migrate` opt-in on Lite |

Default counts: **152** on V8 (98 `vael:*` + 54 `node:*`), **147** on native Lite (93 + 54; 145 without `timers`), and **36** `vael:*` modules in the Wasm playground. `vael:otel` is opt-in on both runtimes; `vael:db`/`vael:db/migrate` are opt-in on Lite.

## Canonical `vael:*` Specifier Rules

Every VaelJS built-in module requires its exact `vael:*` specifier (for example `"vael:fs"` or `"vael:uuid/v4"`). Bare specifiers such as `"fs"`, `"path"`, or `"crypto"` are never silently aliased to `vael:*` modules.

```ts
import { readTextFile } from "vael:fs";
import { v7 } from "vael:uuid/v7";

const id = v7();
const config = await readTextFile("./vael.jsonc");
console.log(id, config.length);
```

## Ambient Globals (`Vael` & `console`)

Since `v0.0.0-alpha.14`, native runtimes enable Web/WinterCG globals by default; since `v0.0.0-alpha.16`, native `TextEncoder`, `TextDecoder`, and a WebCrypto subset remain available even under `--no-node-compat`; and since `v0.0.0-alpha.18`, native WHATWG `URL` and `URLSearchParams` also stay installed without Node compatibility (including on `wasm32`). Only `global`, `process`, `Buffer`, `setImmediate`, and `clearImmediate` require `--node-globals`. See the [Globals Reference](/modules/globals/) for the default Web surface and `Vael.getBuiltInModule()` mappings. The Wasm playground ships **36** `vael:*` modules including the async-first [virtual filesystem API](/modules/vael-fs/).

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

## `vael:*` Standard Library (102 Modules)

| Specifier | `vjs` (V8) | `vjs-lite` (QuickJS) | Summary | Since |
| --- | --- | --- | --- | --- |
| [`vael:age`](/modules/vael-age/) | Yes | No | Post-quantum hybrid (`mlkem768x25519`) and classical (`X25519`) binary age v1 encryption, decryption, header inspection, and keypair util... | `0.0.0-alpha.0` |
| [`vael:amqp`](/modules/vael-amqp/) | Opt-in | No | Async AMQP 0-9-1 messaging client (`vael:amqp`). | `0.0.0-alpha.2` |
| [`vael:ansi`](/modules/vael-ansi/) | Yes | Yes | Terminal ANSI escape sequences, SGR text styling, cursor and screen control, OSC 8 hyperlinks, synchronized output, and ANSI-aware text l... | `0.0.0-alpha.2` |
| [`vael:archive`](/modules/vael-archive/) | Yes | Yes | Hardened archive creation, listing, reading, and extraction (`tar`, `tar.gz`, `tar.zst`, `tar.xz`, `tar.bz2`, `zip`). | `0.0.0-alpha.2` |
| [`vael:assert`](/modules/vael-assert/) | Yes | Yes | Structural equality, identity, error, and rejection assertions. | `0.0.0-alpha.0` |
| [`vael:chars`](/modules/vael-chars/) | Yes | Yes | Unicode scalar character classification and single-code-point case conversion predicates. | `0.0.0-alpha.0` |
| [`vael:concurrency`](/modules/vael-concurrency/) | Yes | Yes | Structured concurrency, cancellation tokens, synchronization primitives, bounded async queues, parallel combinators, and timer utilities. | `0.0.0-alpha.5` |
| [`vael:config`](/modules/vael-config/) | Yes | Yes | Layered, immutable configuration snapshots for VaelJS. | `0.0.0-alpha.19` |
| [`vael:config/dotenv`](/modules/vael-config-dotenv/) | Yes | Yes | Dotenv file configuration source for `vael:config`. | `0.0.0-alpha.19` |
| [`vael:config/env`](/modules/vael-config-env/) | Yes | Yes | Environment configuration source for `vael:config`. | `0.0.0-alpha.19` |
| [`vael:config/json`](/modules/vael-config-json/) | Yes | Yes | JSON file configuration source for `vael:config`. | `0.0.0-alpha.19` |
| [`vael:config/jsonc`](/modules/vael-config-jsonc/) | Yes | Yes | JSONC file configuration source for `vael:config`. | `0.0.0-alpha.19` |
| [`vael:config/keepass`](/modules/vael-config-keepass/) | Yes | Yes | KeePass KDBX configuration source for `vael:config`. | `0.0.0-alpha.19` |
| [`vael:config/map`](/modules/vael-config-map/) | Yes | Yes | In-memory map configuration source for `vael:config`. | `0.0.0-alpha.19` |
| [`vael:config/toml`](/modules/vael-config-toml/) | Yes | Yes | TOML file configuration source for `vael:config`. | `0.0.0-alpha.19` |
| [`vael:config/yaml`](/modules/vael-config-yaml/) | Yes | Yes | YAML file configuration source for `vael:config`. | `0.0.0-alpha.19` |
| [`vael:console`](/modules/vael-console/) | Yes | Yes | Standard console output methods mirroring `globalThis.console`. | `0.0.0-alpha.0` |
| [`vael:cron`](/modules/vael-cron/) | Yes | No | UTC five-field cron scheduler and next-occurrence calculator. | `0.0.0-alpha.0` |
| [`vael:crypto`](/modules/vael-crypto/) | Yes | Yes | Symmetric AES-256 encryption, SHA-2 hashes/HMACs, PBKDF2, scrypt, bcrypt, and Shamir secret sharing. | `0.0.0-alpha.0` |
| [`vael:darwin/keychain`](/modules/vael-darwin-keychain/) | Yes | Yes | macOS Keychain Services (`Security.framework`) generic password storage. | `0.0.0-alpha.8` |
| [`vael:darwin/launchd`](/modules/vael-darwin-launchd/) | Yes | Yes | macOS `launchd` LaunchAgent / LaunchDaemon management (`launchctl`) and plist generation. | `0.0.0-alpha.8` |
| [`vael:darwin/plist`](/modules/vael-darwin-plist/) | Yes | Yes | Pure-Rust bounded Apple Property List (`XML` and binary `bplist00`) codec plus bounded filesystem helpers. | `0.0.0-alpha.8` |
| [`vael:db`](/modules/vael-db/) | Yes | Opt-in | Zero-ORM fluent SQL query builder, safe tagged templates, savepoints, rich SQL types, and strict JSON configuration for `vael:db`. | `0.0.0-alpha.0` |
| [`vael:db/migrate`](/modules/vael-db-migrate/) | Yes | Opt-in | Deterministic SQL migration loader, dry-run planner, multi-driver runner, and reconciliation API for `vael:db/migrate`. | `0.0.0-alpha.2` |
| [`vael:dotenv`](/modules/vael-dotenv/) | Yes | Yes | Pure, zero-I/O dotenv parsing, source-preserving `DotenvDocument` construction and editing, expansion, and `vael:os/env` loading. | `0.0.0-alpha.8` |
| [`vael:error`](/modules/vael-error/) | Yes | Yes | Structured error modeling, unforgeable `TaggedError` and `Panic` branding, exhaustive `_tag` matching, and bounded cycle-safe cause chain... | `0.0.0-alpha.5` |
| [`vael:exec`](/modules/vael-exec/) | Yes | Yes | Argv-only subprocess execution, PATH executable lookup, and OS advisory file locking. | `0.0.0-alpha.2` |
| [`vael:exec/script`](/modules/vael-exec-script/) | Yes | Yes | Portable command scripts (`.vrun`) executed without invoking an external shell: pipelines (`|`), short-circuit chains (`&&` / `||`), envi... | `0.0.0-alpha.24` |
| [`vael:exec/sh`](/modules/vael-exec-sh/) | Yes | Yes | `POSIX shell` script runner (`vael:exec/sh`), backed by the `vaeljs-std` runner builders. | `0.0.0-alpha.24` |
| [`vael:exec/bash`](/modules/vael-exec-bash/) | Yes | Yes | `Bash` script runner (`vael:exec/bash`), backed by the `vaeljs-std` runner builders. | `0.0.0-alpha.24` |
| [`vael:exec/pwsh`](/modules/vael-exec-pwsh/) | Yes | Yes | `PowerShell 7` script runner (`vael:exec/pwsh`), backed by the `vaeljs-std` runner builders. | `0.0.0-alpha.24` |
| [`vael:exec/powershell`](/modules/vael-exec-powershell/) | Yes | Yes | `Windows PowerShell` script runner (`vael:exec/powershell`), backed by the `vaeljs-std` runner builders. | `0.0.0-alpha.24` |
| [`vael:exec/cmd`](/modules/vael-exec-cmd/) | Yes | Yes | `Windows cmd` script runner (`vael:exec/cmd`), backed by the `vaeljs-std` runner builders. | `0.0.0-alpha.24` |
| [`vael:exec/python`](/modules/vael-exec-python/) | Yes | Yes | `Python` script runner (`vael:exec/python`), backed by the `vaeljs-std` runner builders. | `0.0.0-alpha.24` |
| [`vael:exec/uv`](/modules/vael-exec-uv/) | Yes | Yes | `uv` script runner (`vael:exec/uv`), backed by the `vaeljs-std` runner builders. | `0.0.0-alpha.24` |
| [`vael:exec/node`](/modules/vael-exec-node/) | Yes | Yes | `Node.js` script runner (`vael:exec/node`), backed by the `vaeljs-std` runner builders. | `0.0.0-alpha.24` |
| [`vael:exec/deno`](/modules/vael-exec-deno/) | Yes | Yes | `the deno runtime` script runner (`vael:exec/deno`), backed by the `vaeljs-std` runner builders. | `0.0.0-alpha.24` |
| [`vael:exec/bun`](/modules/vael-exec-bun/) | Yes | Yes | `the bun runtime` script runner (`vael:exec/bun`), backed by the `vaeljs-std` runner builders. | `0.0.0-alpha.24` |
| [`vael:exec/go`](/modules/vael-exec-go/) | Yes | Yes | `Go` script runner (`vael:exec/go`), backed by the `vaeljs-std` runner builders. | `0.0.0-alpha.24` |
| [`vael:exec/dotnet`](/modules/vael-exec-dotnet/) | Yes | Yes | `.NET` script runner (`vael:exec/dotnet`), backed by the `vaeljs-std` runner builders. | `0.0.0-alpha.24` |
| [`vael:exec/ruby`](/modules/vael-exec-ruby/) | Yes | Yes | `Ruby` script runner (`vael:exec/ruby`), backed by the `vaeljs-std` runner builders. | `0.0.0-alpha.24` |
| [`vael:fetch`](/modules/vael-fetch/) | Yes | Yes | SSRF-hardened HTTP/HTTPS client and streaming atomic file downloader. | `0.0.0-alpha.2` |
| [`vael:fmt`](/modules/vael-fmt/) | Yes | Yes | Cross-runtime string formatting (`sprintf`, `printf`), value inspection (`inspect`), and ANSI escape code stripping (`stripAnsiCode`). | `0.0.0-alpha.2` |
| [`vael:fmt/bytes`](/modules/vael-fmt-bytes/) | Yes | Yes | Human-readable byte and bit size formatting. | `0.0.0-alpha.2` |
| [`vael:fmt/duration`](/modules/vael-fmt-duration/) | Yes | Yes | Human-readable millisecond duration formatting. | `0.0.0-alpha.2` |
| [`vael:fmt/inspect`](/modules/vael-fmt-inspect/) | Yes | Yes | Human-readable value inspection for debugging and diagnostic output. | `0.0.0-alpha.2` |
| [`vael:fmt/printf`](/modules/vael-fmt-printf/) | Yes | Yes | POSIX and Go-inspired `sprintf`/`printf` formatting and stdout helpers. | `0.0.0-alpha.2` |
| [`vael:fmt/strip-ansi-code`](/modules/vael-fmt-strip-ansi-code/) | Yes | Yes | Strip ANSI escape sequences from strings. | `0.0.0-alpha.2` |
| [`vael:freebsd/jails`](/modules/vael-freebsd-jails/) | Yes | Yes | FreeBSD jail introspection (`sysctlbyname` + `jls --libxo=json`). | `0.0.0-alpha.8` |
| [`vael:freebsd/rc`](/modules/vael-freebsd-rc/) | Yes | Yes | FreeBSD `rc.d` (`service(8)`) and `sysrc(8)` service management. | `0.0.0-alpha.8` |
| [`vael:fs`](/modules/vael-fs/) | Yes | Yes | Async-first filesystem operations with explicit Sync variants and an in-memory Wasm backend. | `0.0.0-alpha.0` |
| [`vael:fs/acl`](/modules/vael-fs-acl/) | Yes | Yes | Windows NTFS DACLs, extended POSIX.1e ACLs, extended attributes (`xattr`), and basic mode metadata. | `0.0.0-alpha.2` |
| [`vael:html`](/modules/vael-html/) | Yes | Yes | Synchronous HTML5 parsing, CSS selector querying, DOM traversal, attribute and `dataset` helpers, URL resolution, and safe tree manipulat... | `0.0.0-alpha.8` |
| [`vael:http`](/modules/vael-http/) | Yes | No | Go-style HTTP/1.1 server, ServeMux router, middleware, and immutable request/response types. | `0.0.0-alpha.0` |
| [`vael:keepass`](/modules/vael-keepass/) | Yes | Yes | `vael:keepass` — headless KeePass KDBX 4.1 vault access. | `0.0.0-alpha.10` |
| [`vael:linux/keyring`](/modules/vael-linux-keyring/) | Yes | Yes | Linux kernel `keyctl` session, user, and per-proc keyring secret storage. | `0.0.0-alpha.8` |
| [`vael:linux/libsecret`](/modules/vael-linux-libsecret/) | Yes | Yes | Linux freedesktop.org Secret Service (`libsecret-1.so.0`) via lazy runtime `dlopen`. | `0.0.0-alpha.8` |
| [`vael:linux/mounts`](/modules/vael-linux-mounts/) | Yes | Yes | Bounded `/proc/self/mountinfo` parser and active mount point lookup. | `0.0.0-alpha.8` |
| [`vael:linux/systemd`](/modules/vael-linux-systemd/) | Yes | Yes | Pure-Rust systemd `sd_notify` datagram client (`$NOTIFY_SOCKET`) and fail-closed argv-only `systemctl` unit management. | `0.0.0-alpha.8` |
| [`vael:log`](/modules/vael-log/) | Yes | Yes | Structured logging facade with pluggable providers, lazy level checks, dynamic (including function-valued) child bindings, two-stage secr... | `0.0.0-alpha.19` |
| [`vael:log/file`](/modules/vael-log-file/) | Yes | Yes | Bounded native file sink (`vael:log/file`) for structured logs. Available on V8 and Lite native builds (gated by `vael-log` and... | `0.0.0-alpha.19` |
| [`vael:log/json`](/modules/vael-log-json/) | Yes | Yes | JSON Lines (`vael:log/json`) log provider: compact single-line NDJSON by default, optional pretty-printed records, destination/minLevel/f... | `0.0.0-alpha.19` |
| [`vael:metrics`](/modules/vael-metrics/) | Yes | Yes | Bounded typed metric instruments (counter, up-down counter, gauge, histogram, observable gauge) over a cardinality-guarded registry, with... | `0.0.0-alpha.19` |
| [`vael:nats`](/modules/vael-nats/) | Opt-in | No | Async NATS messaging and JetStream client (`vael:nats`). | `0.0.0-alpha.2` |
| [`vael:os`](/modules/vael-os/) | Yes | Yes | Pure compile-time operating system target constants. | `0.0.0-alpha.0` |
| [`vael:os/dirs`](/modules/vael-os-dirs/) | Yes | Yes | Cross-platform user directories, XDG Base Directory Specification paths, and `.NET SpecialFolder` resolution. | `0.0.0-alpha.2` |
| [`vael:os/env`](/modules/vael-os-env/) | Yes | Yes | Process environment access, `PATH` composition, Bash/Windows variable expansion, bounded command substitution, and reversible shell diffs. | `0.0.0-alpha.8` |
| [`vael:os/keyring`](/modules/vael-os-keyring/) | Yes | Yes | Cross-platform operating system credential keyring facade. | `0.0.0-alpha.8` |
| [`vael:os/proc`](/modules/vael-os-proc/) | Yes | Yes | Read-only operating system processes inspection. | `0.0.0-alpha.8` |
| [`vael:os/release`](/modules/vael-os-release/) | Yes | Yes | Host operating system release detection and metadata parsers. | `0.0.0-alpha.8` |
| [`vael:os/service`](/modules/vael-os-service/) | Yes | Yes | Cross-platform operating system service management facade. | `0.0.0-alpha.8` |
| [`vael:os/signals`](/modules/vael-os-signals/) | Yes | Yes | Operating system signal handling, async signal waiting, and PID signaling. | `0.0.0-alpha.8` |
| [`vael:os/sysinfo`](/modules/vael-os-sysinfo/) | Yes | Yes | Operating system hardware, memory, disk, load, and network interface queries. | `0.0.0-alpha.8` |
| [`vael:os/user`](/modules/vael-os-user/) | Yes | Yes | Operating system user, group, and privilege elevation queries. | `0.0.0-alpha.8` |
| [`vael:otel`](/modules/vael-otel/) | Opt-in | Opt-in | Opt-in native OTLP/HTTP exporter for logs, traces, and metrics. | `0.0.0-alpha.20` |
| [`vael:path`](/modules/vael-path/) | Yes | Yes | Lexical POSIX and Windows path manipulation utilities. | `0.0.0-alpha.0` |
| [`vael:redis`](/modules/vael-redis/) | Opt-in | No | Async Redis client, commands, and Pub/Sub subscriptions (`vael:redis`). | `0.0.0-alpha.2` |
| [`vael:resilience`](/modules/vael-resilience/) | Yes | Yes | Composable fault-tolerance primitives (`Policy`, `Pipeline`), retry loops (`retry`, `retrySync`, `Delay`), circuit breakers... | `0.0.0-alpha.5` |
| [`vael:resilience/http`](/modules/vael-resilience-http/) | Yes | Yes | HTTP retry classification and `Retry-After` header parsing helpers. | `0.0.0-alpha.5` |
| [`vael:results`](/modules/vael-results/) | Yes | Yes | Typed `Result` (`Ok | Fail`) values, error boundaries (`tryCatch`, `tryCatchSync`), deterministic generator short-circuiting (`gen`... | `0.0.0-alpha.5` |
| [`vael:s3`](/modules/vael-s3/) | Yes | Yes | Ergonomic S3 object-storage client for AWS S3 and S3-compatible providers (MinIO, Cloudflare R2, Garage, Ceph RGW, Backblaze B2, RustFS... | `0.0.0-alpha.19` |
| [`vael:slices`](/modules/vael-slices/) | Yes | Yes | Mutable and read-only live views over arrays, typed arrays, and Unicode code-point slices. | `0.0.0-alpha.0` |
| [`vael:ssh`](/modules/vael-ssh/) | Yes | Yes | Async-first and synchronous SSH command execution and native SFTP (`conn.sftp.*`) with mandatory host-key verification. | `0.0.0-alpha.0` |
| [`vael:stdio`](/modules/vael-stdio/) | Yes | Yes | Bounded synchronous byte readers, writers, and standard streams. | `0.0.0-alpha.0` |
| [`vael:strings`](/modules/vael-strings/) | Yes | Yes | Unicode 16.0 case-folding string comparisons and code-point trimming. | `0.0.0-alpha.0` |
| [`vael:template`](/modules/vael-template/) | Yes | Yes | Go `text/template` engine with Sprig helpers, template sets, and HTML escaping. | `0.0.0-alpha.0` |
| [`vael:test`](/modules/vael-test/) | Yes | Yes | Sequential registration-based test runner and reporting API. | `0.0.0-alpha.0` |
| [`vael:trace`](/modules/vael-trace/) | Yes | Yes | Spans and W3C trace-context propagation over an intrinsic async-context carrier that works identically on V8, QuickJS/Lite... | `0.0.0-alpha.19` |
| [`vael:unix/rlimit`](/modules/vael-unix-rlimit/) | Yes | Yes | POSIX resource limit (`getrlimit` / `setrlimit`) inspection and updates. | `0.0.0-alpha.8` |
| [`vael:unix/signals`](/modules/vael-unix-signals/) | Yes | Yes | Full POSIX signal table and PID / pgid signaling (`kill`, `raise`). | `0.0.0-alpha.8` |
| [`vael:unix/user`](/modules/vael-unix-user/) | Yes | Yes | POSIX / Unix user, group, and file mode creation mask (`umask`) inspection and configuration. | `0.0.0-alpha.8` |
| [`vael:uuid`](/modules/vael-uuid/) | Yes | Yes | RFC 9562 UUID v4 and v7 generators backed by the operating system CSPRNG. | `0.0.0-alpha.0` |
| [`vael:uuid/v4`](/modules/vael-uuid-v4/) | Yes | Yes | RFC 9562 version 4 (random) UUID generator. | `0.0.0-alpha.0` |
| [`vael:uuid/v7`](/modules/vael-uuid-v7/) | Yes | Yes | RFC 9562 version 7 (Unix-time-ordered + random) UUID generator. | `0.0.0-alpha.0` |
| [`vael:win32/accounts`](/modules/vael-win32-accounts/) | Yes | Yes | Local Windows user and group management (`NetAPI32.dll`). | `0.0.0-alpha.8` |
| [`vael:win32/cred`](/modules/vael-win32-cred/) | Yes | Yes | Windows Credential Manager (`advapi32.dll`) generic credential storage. | `0.0.0-alpha.8` |
| [`vael:win32/env`](/modules/vael-win32-env/) | Yes | Yes | Persistent Windows User (`HKCU\Environment`) and Machine (`HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Environment`) environmen... | `0.0.0-alpha.8` |
| [`vael:win32/pe`](/modules/vael-win32-pe/) | Yes | Yes | Portable Executable (`PE32` / `PE32+`) `VS_VERSIONINFO` metadata parser and Windows Authenticode signature verification (`WinVerifyTrust`... | `0.0.0-alpha.8` |
| [`vael:win32/registry`](/modules/vael-win32-registry/) | Yes | Yes | Win32 Registry (`advapi32.dll`) read, write, enumeration, and WOW64 view management. | `0.0.0-alpha.8` |
| [`vael:win32/scheduler`](/modules/vael-win32-scheduler/) | Yes | Yes | Windows Task Scheduler management and pure-Rust Task Scheduler XML builder and parser. | `0.0.0-alpha.8` |
| [`vael:win32/service`](/modules/vael-win32-service/) | Yes | Yes | Windows Service Control Manager (SCM, `advapi32.dll`) management. | `0.0.0-alpha.8` |
| [`vael:win32/shortcut`](/modules/vael-win32-shortcut/) | Yes | Yes | Windows `.lnk` shell shortcut creation and inspection via COM `IShellLinkW` and `IPersistFile`. | `0.0.0-alpha.8` |

## `node:*` Compatibility Modules (54 Modules)

All `node:*` modules require the `node-compat` Cargo feature (enabled by default) and can be disabled at runtime with `--no-node-compat`.

| Specifier | `vjs` (V8) | `vjs-lite` (QuickJS) | Summary | Since |
| --- | --- | --- | --- | --- |
| [`node:assert`](/modules/node-assert/) | Yes | Yes | Node-compatible assertion utilities (`node:assert`). | `0.0.0-alpha.2` |
| [`node:assert/strict`](/modules/node-assert-strict/) | Yes | Yes | Node-compatible strict-mode assertion utilities (`node:assert/strict`). | `0.0.0-alpha.2` |
| [`node:async_hooks`](/modules/node-async-hooks/) | Yes | Yes | Node-compatible async context propagation (`AsyncLocalStorage`, `AsyncResource`, `executionAsyncId`, `triggerAsyncId`) (`node:async_hooks`). | `0.0.0-alpha.2` |
| [`node:buffer`](/modules/node-buffer/) | Yes | Yes | Node-compatible `Buffer` implementation backed by `Uint8Array`. | `0.0.0-alpha.0` |
| [`node:child_process`](/modules/node-child-process/) | Yes | Yes | Node-compatible synchronous and async child process execution without a shell. | `0.0.0-alpha.0` |
| [`node:console`](/modules/node-console/) | Yes | Yes | Node-compatible `Console` class and formatted console logging utilities (`node:console`). | `0.0.0-alpha.2` |
| [`node:constants`](/modules/node-constants/) | Yes | Yes | Node-compatible merged constants (`node:constants`). | `0.0.0-alpha.13` |
| [`node:crypto`](/modules/node-crypto/) | Yes | Yes | Node-compatible cryptographic hashes, HMACs, CSPRNG, PBKDF2, and constant-time comparison. | `0.0.0-alpha.0` |
| [`node:dgram`](/modules/node-dgram/) | Yes | Yes | UDP sockets on native `vjs` and `vjs-lite`. Not available in virtual-FS-only runtimes. | `0.0.0-alpha.15` |
| [`node:diagnostics_channel`](/modules/node-diagnostics-channel/) | Yes | Yes | Node-compatible diagnostics channels for publishing and subscribing to named diagnostic message streams (`node:diagnostics_channel`). | `0.0.0-alpha.2` |
| [`node:dns`](/modules/node-dns/) | Yes | Yes | Node-compatible DNS name resolution and `Resolver` APIs (`node:dns`). | `0.0.0-alpha.2` |
| [`node:dns/promises`](/modules/node-dns-promises/) | Yes | Yes | Node-compatible promise-based DNS resolution and `Resolver` APIs (`node:dns/promises`). | `0.0.0-alpha.2` |
| [`node:events`](/modules/node-events/) | Yes | Yes | Node-compatible event emitter, async event helpers, and abort listener utilities. | `0.0.0-alpha.2` |
| [`node:fs`](/modules/node-fs/) | Yes | Yes | Node-compatible synchronous, callback, and promise-based filesystem operations. | `0.0.0-alpha.0` |
| [`node:fs/promises`](/modules/node-fs-promises/) | Yes | Yes | Node-compatible promise-based filesystem operations. | `0.0.0-alpha.0` |
| [`node:http`](/modules/node-http/) | Yes | Yes | Node-compatible HTTP/1.1 client and server APIs (`node:http`). | `0.0.0-alpha.2` |
| [`node:http2`](/modules/node-http2/) | Yes | Yes | Node-compatible HTTP/2 client and server APIs (`node:http2`). | `0.0.0-alpha.14` |
| [`node:https`](/modules/node-https/) | Yes | Yes | Node-compatible HTTPS (HTTP/1.1 over TLS) client and server APIs (`node:https`). | `0.0.0-alpha.2` |
| [`node:module`](/modules/node-module/) | Yes | Yes | Node-compatible module metadata and CommonJS loader helpers (`node:module`). | `0.0.0-alpha.2` |
| [`node:net`](/modules/node-net/) | Yes | Yes | Node-compatible TCP/IPC servers, sockets, and IP address utilities (`node:net`). | `0.0.0-alpha.2` |
| [`node:os`](/modules/node-os/) | Yes | Yes | Node-compatible operating system metadata utilities. | `0.0.0-alpha.0` |
| [`node:path`](/modules/node-path/) | Yes | Yes | Node-compatible filesystem path manipulation utilities. | `0.0.0-alpha.0` |
| [`node:path/posix`](/modules/node-path-posix/) | Yes | Yes | Node-compatible POSIX path manipulation utilities (`node:path/posix`). | `0.0.0-alpha.0` |
| [`node:path/win32`](/modules/node-path-win32/) | Yes | Yes | Node-compatible Windows path manipulation utilities (`node:path/win32`). | `0.0.0-alpha.0` |
| [`node:perf_hooks`](/modules/node-perf-hooks/) | Yes | Yes | Node-compatible high-resolution timing and performance measurement utilities (`node:perf_hooks`). | `0.0.0-alpha.2` |
| [`node:process`](/modules/node-process/) | Yes | Yes | Node-compatible process metadata, environment variables, working directory, and exit control. | `0.0.0-alpha.0` |
| [`node:querystring`](/modules/node-querystring/) | Yes | Yes | Node-compatible URL query string parsing and serialization (`node:querystring`). | `0.0.0-alpha.2` |
| [`node:readline`](/modules/node-readline/) | Yes | Yes | Node-compatible line-by-line readable stream interface and cursor helpers (`node:readline`). | `0.0.0-alpha.2` |
| [`node:readline/promises`](/modules/node-readline-promises/) | Yes | Yes | Node-compatible promise-based readline interface and buffered cursor helper (`node:readline/promises`). | `0.0.0-alpha.2` |
| [`node:stream`](/modules/node-stream/) | Yes | Yes | Node-compatible streaming abstractions (`Stream`, `Readable`, `Writable`, `Duplex`, `Transform`, `PassThrough`, `pipeline`, `finished`... | `0.0.0-alpha.2` |
| [`node:stream/consumers`](/modules/node-stream-consumers/) | Yes | Yes | Node-compatible stream consumption utilities (`node:stream/consumers`). | `0.0.0-alpha.2` |
| [`node:stream/promises`](/modules/node-stream-promises/) | Yes | Yes | Node-compatible promise-based stream helpers (`node:stream/promises`). | `0.0.0-alpha.2` |
| [`node:stream/web`](/modules/node-stream-web/) | Yes | Yes | Node-compatible WHATWG Streams API (`node:stream/web`). | `0.0.0-alpha.2` |
| [`node:string_decoder`](/modules/node-string-decoder/) | Yes | Yes | Node-compatible incremental multi-byte character decoder (`node:string_decoder`). | `0.0.0-alpha.2` |
| [`node:timers`](/modules/node-timers/) | Yes | Yes | Node-compatible callback and promise timer utilities (`node:timers`). | `0.0.0-alpha.2` |
| [`node:timers/promises`](/modules/node-timers-promises/) | Yes | Yes | Node-compatible promise-based timer utilities (`node:timers/promises`). | `0.0.0-alpha.2` |
| [`node:tls`](/modules/node-tls/) | Yes | Yes | Node-compatible TLS/SSL encrypted sockets, servers, and certificate utilities (`node:tls`). | `0.0.0-alpha.2` |
| [`node:tty`](/modules/node-tty/) | Yes | Yes | Node-compatible TTY detection and terminal stream classes (`node:tty`). | `0.0.0-alpha.2` |
| [`node:url`](/modules/node-url/) | Yes | Yes | Node-compatible WHATWG `URL`, `URLSearchParams`, and `file://` path conversion helpers. | `0.0.0-alpha.0` |
| [`node:util`](/modules/node-util/) | Yes | Yes | Node-compatible formatting, inspection, promisification, CLI argument parsing, VT/ANSI helpers, and UTF-8 text encoding utilities. | `0.0.0-alpha.2` |
| [`node:util/types`](/modules/node-util-types/) | Yes | Yes | Node-compatible runtime type-checking predicates (`node:util/types`). | `0.0.0-alpha.2` |
| [`node:v8`](/modules/node-v8/) | Yes | Yes | Heap statistics and structured serialization for the current engine. | `0.0.0-alpha.13` |
| [`node:vm`](/modules/node-vm/) | Yes | Yes | Synchronous JavaScript compilation and execution. QuickJS also supports fresh same-heap realms; V8 rejects cross-realm operations with... | `0.0.0-alpha.15` |
| [`node:sys`](/modules/node-sys/) | Yes | Yes | Deprecated alias for `node:util` with the same runtime exports. | `0.0.0-alpha.16` |
| [`node:punycode`](/modules/node-punycode/) | Yes | Yes | RFC 3492 Punycode conversion without WHATWG/IDNA normalization. Per-operation input limits (exceeding any of them throws RangeError)... | `0.0.0-alpha.16` |
| [`node:test`](/modules/node-test/) | Yes | Yes | Node-compatible test registration, hooks, subtests, and function mocking. | `0.0.0-alpha.16` |
| [`node:test/reporters`](/modules/node-test-reporters/) | Yes | Yes | Async-generator reporters for Node-style test event streams. | `0.0.0-alpha.16` |
| [`node:sqlite`](/modules/node-sqlite/) | Yes | Yes | Synchronous SQLite shared by the V8 and QuickJS runtimes. Native builds provide this module on both engines; `wasm32` builds exclude it. | `0.0.0-alpha.16` |
| [`node:sea`](/modules/node-sea/) | Yes | Yes | Single-executable application asset access (`node:sea`). | `0.0.0-alpha.17` |
| [`node:quic`](/modules/node-quic/) | Yes | Yes | Transport-only Phase 1 `node:quic` surface. | `0.0.0-alpha.17` |
| [`node:ffi`](/modules/node-ffi/) | Yes | Yes | Native C ABI access (`node:ffi`). | `0.0.0-alpha.17` |
| [`node:repl`](/modules/node-repl/) | Yes | Yes | Interactive read-eval-print loop (`node:repl`). | `0.0.0-alpha.17` |
| [`node:worker_threads`](/modules/node-worker-threads/) | Yes | Yes | Node-compatible `node:worker_threads`, including a live OS-thread `Worker`. | `0.0.0-alpha.14` |
| [`node:zlib`](/modules/node-zlib/) | Yes | Yes | Node-compatible synchronous, callback, and streaming zlib compression (`node:zlib`). | `0.0.0-alpha.2` |
