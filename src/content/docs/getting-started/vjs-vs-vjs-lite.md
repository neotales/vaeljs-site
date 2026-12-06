---
title: vjs vs vjs-lite
description: Complete technical comparison of vjs (V8) and vjs-lite (QuickJS), including the 80 vs 59 module matrix and decision guide.
---

VaelJS provides two compatible runtimes built on shared module policy, TypeScript stripping, and core Rust crates: **`vjs`** (V8) and **`vjs-lite`** (QuickJS).

:::note[Release Scope (`v0.0.0-alpha.5`)]
The full **80-module `vjs` / 59-module `vjs-lite`** matrix (including `vael:error`, `vael:results`, `vael:concurrency`, `vael:resilience`, and `vael:resilience/http` plus zero-Tokio native timers in `vjs-lite`), `vjs lsp`, and `vjs db migrate` documented below are live in the latest GitHub release (**`v0.0.0-alpha.5`**).
:::

## Runtime Comparison

| Dimension | `vjs` (`vaeljs` / `vaeljs-core`) | `vjs-lite` (`vaeljs-lite` / `vaeljs-lite-core`) |
| --- | --- | --- |
| **JS Engine** | V8 via `deno_core 0.413.0` | QuickJS-NG via `rquickjs 0.15.0` |
| **`Vael.engine`** | `"vael"` | `"vael-lite"` |
| **Async / Event Loop** | Full Tokio multi-thread + current-thread event loop (`hyper` HTTP, `vael:db`, `vael:fetch`, `vael:exec`, `vael:archive`, `vael:ssh`, `vael:cron`, `vael:concurrency`, `vael:resilience`, `*Async` crypto) | QuickJS job queue (max 100,000 jobs) + zero-Tokio native `TimerQueue` (`timers` feature, default on native builds) for `vael:concurrency` and `vael:resilience`; no external async I/O event loop |
| **TypeScript Stripping** | `.ts` and `.mts` via `deno_ast` (always enabled) | `.ts` and `.mts` via `deno_ast` (opt-outable in Rust via `--no-default-features`) |
| **Built-in Modules** | **80 total**: 41 `vael:*` (38 default + 3 opt-in messaging) + 39 `node:*` | **59 total**: 32 `vael:*` + 27 sync/pure-JS `node:*` |
| **`vael.jsonc` & Workspaces** | Built-in discovery + `--config` / `--no-config` | Built-in discovery + `--config` / `--no-config` (opt-in `manifest` feature in core crate) |
| **`npm:` & `package.json`** | Yes (offline-first CAS cache, `vael.lock` v1, `.npmrc`) | Yes (offline-first CAS cache, `vael.lock` v1, `.npmrc`, zero Tokio/hyper via blocking `ureq` + `rustls`) |
| **Remote (`https:`, `gh:`, `jsr:`)** | Opt-in via `--allow-remote` or `VAELJS_ALLOW_REMOTE=1` | Opt-in via `--allow-remote` or `VAELJS_ALLOW_REMOTE=1` (blocking `ureq` + `rustls`) |
| **Test Timeouts** | Default `30_000` ms (`test(name, fn, { timeout })`) | Rejected with `VAEL_TEST_NO_TIMER` |
| **Rust Embedding Footprint** | Full V8 + Tokio + Hyper | Compact QuickJS-only; zero V8, Tokio, or Hyper |

## Complete Module Matrix (80 vs 59)

Every module below is verified against `vaeljs-dts` (`Profile::V8` and `Profile::Lite`). Bare names never resolve to built-ins unless mapped explicitly in `vael.jsonc`.

### `vael:*` Standard Library (41 vs 32)

| Specifier | `vjs` (V8) | `vjs-lite` (QuickJS) | Notes |
| --- | --- | --- | --- |
| [`vael:age`](/modules/vael-age/) | Yes | — | X25519 binary age v1 encryption/decryption |
| [`vael:amqp`](/modules/vael-amqp/) | Opt-in | — | Async AMQP 0-9-1 client (`vael-amqp` / `vael-messaging` Cargo feature) |
| [`vael:ansi`](/modules/vael-ansi/) | Yes | Yes | SGR styling, 16/256/TrueColor, cursor/screen/OSC 8/DEC 2026, `visibleWidth`/`truncate`/`wrap` |
| [`vael:archive`](/modules/vael-archive/) | Sync + Async | Sync only | Hardened `tar`, `tar.gz`, `tar.zst`, `zip` (`create`, `extract`, `list`, `readEntry` V8-only) |
| [`vael:assert`](/modules/vael-assert/) | Yes | Yes | Callable `assert`, `equals`, `strictEquals`, `throws`, `rejects`, `AssertionError` |
| [`vael:chars`](/modules/vael-chars/) | Yes | Yes | Unicode General_Category predicates and case conversion |
| [`vael:concurrency`](/modules/vael-concurrency/) | Yes | Yes | Structured concurrency (`Scope`, `Task`, `CancellationSource`, `Semaphore`, `Mutex`, `Latch`, `Queue`, `sleep`, `timeout`; native `TimerQueue` on `vjs-lite`, `hasTimers === false` on `wasm32`) |
| [`vael:console`](/modules/vael-console/) | Yes | Yes | `log`, `debug`, `info`, `warn`, `error` |
| [`vael:cron`](/modules/vael-cron/) | Yes | — | UTC five-field `cron()` scheduler and `next()` |
| [`vael:crypto`](/modules/vael-crypto/) | Sync + `*Async` | Sync only | AES-256, SHA-2, BLAKE2/BLAKE3, HMAC, PBKDF2, bcrypt, Shamir (`*Async` helpers V8-only) |
| [`vael:db`](/modules/vael-db/) | Yes | — | Zero-ORM fluent SQL builder, `sql` templates, savepoints, rich types, SQLite + opt-in PostgreSQL/MySQL/MariaDB/MSSQL (`vael-db-*`) |
| [`vael:db/migrate`](/modules/vael-db-migrate/) | Yes | — | Deterministic SQL migration loader, dry-run `plan()`, `up()`/`down()`, `verify()`, `flatten()`, and MySQL/MariaDB `reconcile()` |
| [`vael:error`](/modules/vael-error/) | Yes | Yes | Typed tagged errors (`VaelError`, `TaggedError`, `Panic`, `causeChain`, `matchError`, `formatError`) |
| [`vael:exec`](/modules/vael-exec/) | Sync + Async/Stream | Sync only | Argv-only `Command`/`cmd`, `which*`, `PathFinder`/`pathFinder`, `addLogger`, `lockFile*` |
| [`vael:fetch`](/modules/vael-fetch/) | Sync + Async | Sync only | SSRF-hardened `fetch`/`fetchSync` and SHA-256 atomic `download`/`downloadSync` |
| [`vael:fmt`](/modules/vael-fmt/) | Yes | Yes | `sprintf`, `printf`, `print`, `echo`, `echof`, `errorf`, `inspect`, `stripAnsiCode`, `setNoColor` |
| [`vael:fmt/bytes`](/modules/vael-fmt-bytes/) | Yes | Yes | Human-readable decimal/IEC byte and bit `format()` |
| [`vael:fmt/duration`](/modules/vael-fmt-duration/) | Yes | Yes | Human-readable millisecond duration `format()` |
| [`vael:fmt/inspect`](/modules/vael-fmt-inspect/) | Yes | Yes | Focused subpath for `inspect` |
| [`vael:fmt/printf`](/modules/vael-fmt-printf/) | Yes | Yes | Focused subpath for `sprintf`/`printf`/`echof`/`print`/`echo`/`errorf` |
| [`vael:fmt/strip-ansi-code`](/modules/vael-fmt-strip-ansi-code/) | Yes | Yes | Focused subpath for `stripAnsiCode` |
| [`vael:fs`](/modules/vael-fs/) | Yes | Yes | Synchronous file/dir ops + `writeFileAtomic` |
| [`vael:fs/acl`](/modules/vael-fs-acl/) | Yes | Yes | Cross-platform POSIX modes/ACLs, Windows DACLs, and `xattr` (`capabilities()`, `*Sync`) |
| [`vael:http`](/modules/vael-http/) | Yes | — | Go 1.22+ `ServeMux`, middleware, `.static()`, `serve()`, `.fetch()` |
| [`vael:nats`](/modules/vael-nats/) | Opt-in | — | Async NATS & JetStream client (`vael-nats` / `vael-messaging` Cargo feature) |
| [`vael:os`](/modules/vael-os/) | Yes | Yes | Build-time `platform`/`arch` constants + runtime host `release()` |
| [`vael:os/dirs`](/modules/vael-os-dirs/) | Yes | Yes | Cross-platform XDG Base Directories and `.NET SpecialFolder` resolution |
| [`vael:path`](/modules/vael-path/) | Yes | Yes | Lexical `posix`, `win32`, `join`, `resolve`, `relative`, `common` |
| [`vael:redis`](/modules/vael-redis/) | Opt-in | — | Async Redis client & Pub/Sub (`vael-redis` / `vael-messaging` Cargo feature) |
| [`vael:resilience`](/modules/vael-resilience/) | Yes | Yes | Retry, circuit breaker, bulkhead, rate limiter, `Policy`, `Pipeline`, `SystemClock`, `ManualClock` |
| [`vael:resilience/http`](/modules/vael-resilience-http/) | Yes | Yes | HTTP retry helpers (`retryStatus`, `mayRetryMethod`, `retryAfter`) |
| [`vael:results`](/modules/vael-results/) | Yes | Yes | Typed `Result`/`Ok`/`Fail`, `tryCatch`, `match`, `gen`/`step`, `all`, `allSettled`, `partition` |
| [`vael:slices`](/modules/vael-slices/) | Yes | Yes | Live mutable/read-only `Slice` and `CharSlice` views |
| [`vael:ssh`](/modules/vael-ssh/) | Sync + Async | Sync only | Async-first (`connect`, `exec`, `close`, `sftp.*`, `await using`) + `*Sync` on `vjs`; `*Sync` subset (`connectSync`, `execSync`, `closeSync`, `sftp.*Sync`, `using`) on `vjs-lite` |
| [`vael:stdio`](/modules/vael-stdio/) | Yes | — | `Readable`, `Writable`, `stdout`, `stderr` |
| [`vael:strings`](/modules/vael-strings/) | Yes | Yes | Unicode 16.0 case-folding search and trimming |
| [`vael:template`](/modules/vael-template/) | Yes | Yes | Go `text/template` + Sprig helpers (`render`, `compile`, `createTemplateSet`, `escapeHtml`) |
| [`vael:test`](/modules/vael-test/) | Yes | Yes | Registration test runner (`timeout` rejected in `vjs-lite`) |
| [`vael:uuid`](/modules/vael-uuid/) | Yes | Yes | RFC 9562 `v4` and `v7` |
| [`vael:uuid/v4`](/modules/vael-uuid-v4/) | Yes | Yes | Subpath exporting `v4` (named and default) |
| [`vael:uuid/v7`](/modules/vael-uuid-v7/) | Yes | Yes | Subpath exporting `v7` (named and default) |

### `node:*` Compatibility Modules (39 vs 27)

| Specifier | `vjs` (V8) | `vjs-lite` (QuickJS) | Notes |
| --- | --- | --- | --- |
| [`node:assert`](/modules/node-assert/) | Yes | Yes | Adapter over `vael:assert` |
| [`node:assert/strict`](/modules/node-assert-strict/) | Yes | Yes | Strict-mode alias |
| [`node:async_hooks`](/modules/node-async-hooks/) | Yes | — | `AsyncLocalStorage`, `AsyncResource` |
| [`node:buffer`](/modules/node-buffer/) | Yes | Yes | `Buffer` (`extends Uint8Array`) |
| [`node:child_process`](/modules/node-child-process/) | `spawnSync`, `execFileSync`, `execFile` | `spawnSync`, `execFileSync` | Shell-free execution (`execFile` is V8-only) |
| [`node:console`](/modules/node-console/) | Yes | Yes | Adapter over `vael:console` + `Console` |
| [`node:crypto`](/modules/node-crypto/) | Full | Sync + `webcrypto` | Async `scrypt`/`hkdf`/`pbkdf2`/`randomFill` V8-only; SHA-2 only |
| [`node:diagnostics_channel`](/modules/node-diagnostics-channel/) | Yes | Yes | Pub-sub telemetry channels |
| [`node:dns`](/modules/node-dns/) | Yes | — | Tokio async DNS (`lookup`, `resolve*`, `Resolver`) |
| [`node:dns/promises`](/modules/node-dns-promises/) | Yes | — | Promise DNS API |
| [`node:events`](/modules/node-events/) | Yes | Yes | `EventEmitter`, `once`, `on` |
| [`node:fs`](/modules/node-fs/) | Sync + `.promises` | Sync only | Sync `*Sync` ops + `constants` (`fs.promises` V8-only) |
| [`node:fs/promises`](/modules/node-fs-promises/) | Yes | — | Async filesystem promises (V8-only) |
| [`node:http`](/modules/node-http/) | Yes | — | HTTP/1.1 client & server (`hyper` / Tokio) |
| [`node:https`](/modules/node-https/) | Yes | — | HTTPS client & server (`rustls` + `http`) |
| [`node:module`](/modules/node-module/) | Yes | Yes | `builtinModules`, `isBuiltin`, `findPackageJSON` (no `createRequire`) |
| [`node:net`](/modules/node-net/) | Yes | — | Tokio TCP/Unix `Socket`, `Server`, `isIP*` |
| [`node:os`](/modules/node-os/) | Yes | Yes | `platform`, `arch`, `homedir`, `tmpdir`, `cpus`, `release`, etc. |
| [`node:path`](/modules/node-path/) | Yes | Yes | Host dialect path helpers |
| [`node:path/posix`](/modules/node-path-posix/) | Yes | Yes | POSIX path helpers |
| [`node:path/win32`](/modules/node-path-win32/) | Yes | Yes | Windows path helpers |
| [`node:perf_hooks`](/modules/node-perf-hooks/) | Full | Subset | `performance`, `PerformanceObserver` (`monitorEventLoopDelay` V8-only) |
| [`node:process`](/modules/node-process/) | Yes | Yes | `argv`, `cwd`, `chdir`, `env`, `exit`, `exitCode`, `hrtime`, etc. |
| [`node:querystring`](/modules/node-querystring/) | Yes | Yes | `parse`, `stringify`, `escape`, `unescape` |
| [`node:readline`](/modules/node-readline/) | Yes | — | Line-oriented CLI input |
| [`node:readline/promises`](/modules/node-readline-promises/) | Yes | — | Promise `createInterface` |
| [`node:stream`](/modules/node-stream/) | Yes | Yes | `Readable`, `Writable`, `Duplex`, `Transform`, `pipeline`, `finished` |
| [`node:stream/consumers`](/modules/node-stream-consumers/) | Yes | Yes | `text`, `json`, `buffer`, `arrayBuffer`, `bytes`, `blob` |
| [`node:stream/promises`](/modules/node-stream-promises/) | Yes | Yes | Promise `pipeline` and `finished` |
| [`node:stream/web`](/modules/node-stream-web/) | Yes | Yes | WHATWG `ReadableStream`, `WritableStream`, `TransformStream` |
| [`node:string_decoder`](/modules/node-string-decoder/) | Yes | Yes | `StringDecoder` |
| [`node:timers`](/modules/node-timers/) | Yes | — | `setTimeout`, `setInterval`, `setImmediate` (V8-only) |
| [`node:timers/promises`](/modules/node-timers-promises/) | Yes | — | Promise timers + `scheduler.wait` (V8-only) |
| [`node:tls`](/modules/node-tls/) | Yes | — | `TLSSocket`, `connect`, `createServer` (`rustls`) |
| [`node:tty`](/modules/node-tty/) | Full | `isatty` only | `isatty(fd)` (`ReadStream`/`WriteStream` V8-only) |
| [`node:url`](/modules/node-url/) | Yes | Yes | `fileURLToPath`, `pathToFileURL`, `URL`, `URLSearchParams` |
| [`node:util`](/modules/node-util/) | Yes | Yes | `format`, `inspect`, `promisify`, `parseArgs`, `TextEncoder`/`TextDecoder` |
| [`node:util/types`](/modules/node-util-types/) | Yes | Yes | Engine type-check predicates |
| [`node:zlib`](/modules/node-zlib/) | Sync + Stream | Sync + `crc32` | `gzipSync`/`gunzipSync`/`deflateSync`/`brotli*`/`zstd*` + `crc32` |

## CLI Flag Comparison

| Flag / Setting | `vjs` | `vjs-lite` |
| --- | --- | --- |
| `<file>`, `test <glob>...`, `types` | Yes | Yes |
| `lsp [--stdio]` | Yes | — |
| `db migrate <subcommand>` | Yes | — |
| `<url>` entrypoint (`https:`, `gh:`/`github:`, `jsr:`) | Yes | Yes |
| `--config <path>`, `--no-config` | Yes | Yes |
| `--no-node-compat` | Yes | Yes |
| `--allow-remote`, `--no-allow-remote`, `VAELJS_ALLOW_REMOTE` | Yes | Yes |
| `--frozen-lockfile`, `--offline`, `--no-npm` | Yes | Yes |

## Decision Guide

- **Use `vjs`** when you need Tokio async modules (`vael:http`, `vael:db`, `vael:age`, `vael:cron`, `vael:stdio`, async `vael:fetch`/`vael:exec`/`vael:archive`/`vael:ssh`, `vael:crypto` `*Async` helpers, `node:fs/promises`, `node:http`/`https`/`net`/`tls`/`dns`, `node:timers`), `test(..., { timeout })`, `vjs lsp`, or V8 JIT throughput.
- **Use `vjs-lite`** when you want fast-starting synchronous automation scripts (`vael:fs`, `vael:fs/acl`, `vael:ssh` `*Sync` + SFTP, `vael:fetch` sync, `vael:exec` sync, `vael:archive` sync, `vael:ansi`, `vael:fmt`, `vael:template`, `vael:crypto` sync, `vael:error`, `vael:results`, `vael:concurrency`, `vael:resilience`, `npm:`, `jsr:`, `gh:`/`github:`, `https:`, `vael.jsonc`), shared cross-engine tests, or a lightweight embedded JS/TS engine (including `wasm32`) in Rust without V8, Tokio, or Hyper.
