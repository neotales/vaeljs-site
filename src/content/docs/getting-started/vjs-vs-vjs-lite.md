---
title: vjs vs vjs-lite
description: Complete technical comparison of vjs (V8) and vjs-lite (QuickJS), including the 113 vs 95 default module matrix, Wasm (wasm32) compatibility matrix, and embedding decision guide.
---

VaelJS provides two compatible runtimes built on shared module policy, TypeScript stripping, the shared `HostModule` Embedder Host Plugin API, and core Rust crates: **`vjs`** (V8) and **`vjs-lite`** (QuickJS).

:::note[Release Scope (`v0.0.0-alpha.13`)]
`vjs` now has **113 modules** (`110` default: 69 `vael:*` + 41 `node:*`, plus 3 opt-in messaging). `vjs-lite` has **95 default modules** (63 `vael:*` + 32 `node:*`). `wasm32` stays at 32 `vael:*` modules. **`v0.0.0-alpha.13`** adds [`node:constants`](/modules/node-constants/), [`node:v8`](/modules/node-v8/), opt-in `--node-globals` (39 globals), Zstd in `node:zlib`, `crypto.KeyObject`, `fs.Dirent` / `fs.rmdir`, V8 `async_hooks.createHook`, confined `require(esm)`, and ES2025 `import ... with { type }`. Everything from `v0.0.0-alpha.12` (confined `npm:` CommonJS, `add` / `install`, `vael.lock` v2, tasks) is still present.
:::

## Runtime Comparison

| Dimension | `vjs` (`vaeljs` / `vaeljs-core`) | `vjs-lite` (`vaeljs-lite` / `vaeljs-lite-core`) |
| --- | --- | --- |
| **JS Engine** | V8 via `deno_core 0.413.0` | QuickJS-NG via `rquickjs 0.15.0` |
| **`Vael.engine`** | `"vael"` | `"vael-lite"` |
| **Async / Event Loop** | Internal Tokio `driver` + `ops` runtimes (`hyper` HTTP, `vael:db`, `vael:cron`, `vael:fetch`, `vael:exec`, `vael:archive`, `vael:ssh`, `vael:concurrency`, `vael:resilience`, `*Async` crypto) | **Zero-Tokio default:** QuickJS job queue (max 100,000 jobs) + `HostReactor` (`std::sync::{Mutex, Condvar}` + bounded `WorkerPool` + `TimerQueue`), or **opt-in `tokio-reactor`** (`RuntimeOptions::with_tokio_handle`) |
| **Module Extensions** | `.js` / `.mjs` / `.vjs` and erasable `.ts` / `.mts` / `.vts` via `deno_ast` (always enabled). `.vjs` and `.vts` are unconditionally ESM, including under `npm:`. `.d.vts` is rejected. | Same extensions via `deno_ast` (opt-outable in Rust via `--no-default-features`). `.vjs` still runs when `typescript` is off. |
| **Built-in Modules** | **113 total**: 72 `vael:*` (69 default + 3 opt-in messaging) + 41 `node:*` (**110 default**) | **95 default**: 63 `vael:*` + 32 `node:*` (+ opt-in `vael:db` & `vael:db/migrate` via `vael-db`..`vael-db-all`) |
| **`vael.jsonc` & Workspaces** | Built-in discovery + `--config` / `--no-config` | Built-in discovery + `--config` / `--no-config` (opt-in `manifest` feature in core crate) |
| **`npm:` & `package.json`** | Yes (offline-first CAS cache, `vael.lock` v2 from `add` / `install`, confined `npm:` CommonJS, `.npmrc`) | Yes (same, zero Tokio/hyper via blocking `ureq` + `rustls`) |
| **Remote (`https:`, `gh:`, `jsr:`)** | Opt-in via `--allow-remote` or `VAELJS_ALLOW_REMOTE=1` | Opt-in via `--allow-remote` or `VAELJS_ALLOW_REMOTE=1` (blocking `ureq` + `rustls`) |
| **Test Timeouts** | Default `30_000` ms (`test(name, fn, { timeout })`) | Supported on native `vjs-lite` (`timers` feature); `wasm32` / `--no-default-features` reject with `VAEL_TEST_NO_TIMER` |
| **Rust Embedding Footprint** | Full V8 + Tokio + Hyper (`vaeljs-core`, native-only; shares `HostModule` plugin API) | Compact QuickJS-only default (`vaeljs-lite-core`, zero V8/Tokio/Hyper; opt-in `tokio-reactor`/`vael-db*`; `wasm32` support) |

## Complete Module Matrix (113 vs 95 Default)

Every module below is verified against `vaeljs-dts` (`Profile::V8` and `Profile::Lite`). Bare names never resolve to built-ins unless mapped explicitly in `vael.jsonc`.

### `vael:*` Standard Library (72 vs 63 Default)

| Specifier | `vjs` (V8) | `vjs-lite` (QuickJS) | Notes |
| --- | --- | --- | --- |
| [`vael:age`](/modules/vael-age/) | Yes | — | Binary age v1. `generateIdentity()` defaults to ML-KEM-768+X25519 (`age1pq1...`); pass `{ algorithm: "x25519" }` for the legacy recipient. `inspect()` is unauthenticated header metadata. |
| [`vael:amqp`](/modules/vael-amqp/) | Opt-in | — | Async AMQP 0-9-1 client (`vael-amqp` / `vael-messaging` Cargo feature) |
| [`vael:ansi`](/modules/vael-ansi/) | Yes | Yes | SGR styling, 16/256/TrueColor, cursor/screen/OSC 8/DEC 2026, `visibleWidth`/`truncate`/`wrap` |
| [`vael:archive`](/modules/vael-archive/) | Sync + Async | Sync + Async (native) | Hardened `tar`, `tar.gz`, `tar.zst`, `zip` (8 sync + 4 `HostReactor`-backed async exports; unavailable on `wasm32`) |
| [`vael:assert`](/modules/vael-assert/) | Yes | Yes | Callable `assert`, `equals`, `strictEquals`, `throws`, `rejects`, `AssertionError` |
| [`vael:chars`](/modules/vael-chars/) | Yes | Yes | Unicode General_Category predicates and case conversion |
| [`vael:concurrency`](/modules/vael-concurrency/) | Yes | Yes | Structured concurrency (`Scope`, `Task`, `CancellationSource`, `Semaphore`, `Mutex`, `Latch`, `Queue`, `sleep`, `timeout`; native `TimerQueue` on `vjs-lite`, `hasTimers === false` on `wasm32`) |
| [`vael:console`](/modules/vael-console/) | Yes | Yes | `log`, `debug`, `info`, `warn`, `error` |
| [`vael:cron`](/modules/vael-cron/) | Yes | — | UTC five-field `cron()` scheduler and `next()` |
| [`vael:crypto`](/modules/vael-crypto/) | Sync + `*Async` | Sync + `*Async` | AES-256, SHA-2, BLAKE2/BLAKE3, HMAC, PBKDF2, bcrypt, Shamir (18 sync + 7 `*Async`; inline on `wasm32`) |
| [`vael:darwin/keychain`](/modules/vael-darwin-keychain/) | Yes (native) | Yes (native) | macOS Keychain Services (`Security.framework`) generic password storage (`isAvailable()` / `VAEL_UNSUPPORTED_PLATFORM` off macOS; unavailable on `wasm32`) |
| [`vael:darwin/launchd`](/modules/vael-darwin-launchd/) | Yes (native) | Yes (native) | macOS `launchd` LaunchAgent / LaunchDaemon management (`launchctl`) & plist generation (`isAvailable()` / `VAEL_UNSUPPORTED_PLATFORM` off macOS; unavailable on `wasm32`) |
| [`vael:darwin/plist`](/modules/vael-darwin-plist/) | Yes | Yes | Pure-Rust Apple Property List XML + `bplist00` codec (works cross-OS & `wasm32`; bounded FS helpers native-only) |
| [`vael:db`](/modules/vael-db/) | Yes | Opt-in (`vael-db*`) | Zero-ORM fluent SQL builder, `sql` templates, savepoints, rich types; default in `vjs`, opt-in `vael-db`..`vael-db-all` (+ `tokio-reactor`) in `vjs-lite`/`vaeljs-lite-core`; unavailable on `wasm32` |
| [`vael:db/migrate`](/modules/vael-db-migrate/) | Yes | Opt-in (`vael-db*`) | Deterministic SQL migration loader, dry-run `plan()`, `up()`/`down()`, `verify()`, `flatten()`, and MySQL/MariaDB `reconcile()` |
| [`vael:dotenv`](/modules/vael-dotenv/) | Yes | Yes | Pure zero-I/O `.env` parser, source-preserving `DotenvDocument` builder/editor, expansion, and `vael:env` loading (works on `wasm32`) |
| [`vael:env`](/modules/vael-env/) | Yes | Yes | Process/store env store, `PATH` composition, Bash/Windows variable expansion, bounded `$(cmd)`, and reversible `EnvDiff` (`wasm32` uses isolated `MemoryEnvStore` with `$(cmd)` rejected fail-closed) |
| [`vael:error`](/modules/vael-error/) | Yes | Yes | Typed tagged errors (`VaelError`, `TaggedError`, `Panic`, `causeChain`, `matchError`, `formatError`) |
| [`vael:exec`](/modules/vael-exec/) | Sync + Async/Stream | Sync + Async/Stream (native) | Argv-only `Command`/`cmd`, `exec`/`run`/`spawn`/`ChildProcess`, `which*`, `PathFinder`/`pathFinder`, `addLogger`, `lockFile*` (unavailable on `wasm32`) |
| [`vael:fetch`](/modules/vael-fetch/) | Sync + Async | Sync + Async (native) | SSRF-hardened `fetch`/`fetchSync` and SHA-256 atomic `download`/`downloadSync` with `AbortSignal` & progress (unavailable on `wasm32`) |
| [`vael:fmt`](/modules/vael-fmt/) | Yes | Yes | `sprintf`, `printf`, `print`, `echo`, `echof`, `errorf`, `inspect`, `stripAnsiCode`, `setNoColor` |
| [`vael:fmt/bytes`](/modules/vael-fmt-bytes/) | Yes | Yes | Human-readable decimal/IEC byte and bit `format()` |
| [`vael:fmt/duration`](/modules/vael-fmt-duration/) | Yes | Yes | Human-readable millisecond duration `format()` |
| [`vael:fmt/inspect`](/modules/vael-fmt-inspect/) | Yes | Yes | Focused subpath for `inspect` |
| [`vael:fmt/printf`](/modules/vael-fmt-printf/) | Yes | Yes | Focused subpath for `sprintf`/`printf`/`echof`/`print`/`echo`/`errorf` |
| [`vael:fmt/strip-ansi-code`](/modules/vael-fmt-strip-ansi-code/) | Yes | Yes | Focused subpath for `stripAnsiCode` |
| [`vael:freebsd/jails`](/modules/vael-freebsd-jails/) | Yes (native) | Yes (native) | FreeBSD jail introspection (`sysctlbyname` + `jls --libxo=json`; `isAvailable()` / `VAEL_UNSUPPORTED_PLATFORM` off FreeBSD; unavailable on `wasm32`) |
| [`vael:freebsd/rc`](/modules/vael-freebsd-rc/) | Yes (native) | Yes (native) | FreeBSD `rc.d` (`service(8)`) and `sysrc(8)` service management (`isAvailable()` / `VAEL_UNSUPPORTED_PLATFORM` off FreeBSD; unavailable on `wasm32`) |
| [`vael:fs`](/modules/vael-fs/) | Yes | Yes | Synchronous file/dir ops + `writeFileAtomic` (`virtual-fs` in-memory on `wasm32`) |
| [`vael:fs/acl`](/modules/vael-fs-acl/) | Yes | Yes (native) | Cross-platform POSIX modes/ACLs, Windows DACLs, and `xattr` (`capabilities()`, `*Sync`; unavailable on `wasm32`) |
| [`vael:html`](/modules/vael-html/) | Yes | Yes | Synchronous pure-Rust `dom_query` HTML5 parser, CSS selector queries, DOM mutations, `resolveUrl()`, `ownText`, `Symbol.dispose` (works on `wasm32`) |
| [`vael:http`](/modules/vael-http/) | Yes | — | Go 1.22+ `ServeMux`, middleware, `.static()`, `serve()`, `.fetch()` |
| [`vael:keepass`](/modules/vael-keepass/) | Yes (native) | Yes (native) | Headless KDBX 3/4 vaults (`neotales-keepass`). New databases write KDBX 4.1 / Argon2id / AES-256-CBC / GZip. Secrets stay behind `reveal*`. File writes are symlink-safe and `0o600`. Absent on `wasm32`. |
| [`vael:linux/keyring`](/modules/vael-linux-keyring/) | Yes (native) | Yes (native) | Linux kernel `keyctl` session, user, and per-proc keyring secret storage (`isAvailable()` / `VAEL_UNSUPPORTED_PLATFORM` off Linux; unavailable on `wasm32`) |
| [`vael:linux/libsecret`](/modules/vael-linux-libsecret/) | Yes (native) | Yes (native) | Linux freedesktop.org Secret Service via lazy `dlopen("libsecret-1.so.0")` (`isAvailable()` / `VAEL_UNSUPPORTED_PLATFORM` off Linux; unavailable on `wasm32`) |
| [`vael:linux/mounts`](/modules/vael-linux-mounts/) | Yes (native) | Yes (native) | Bounded `/proc/self/mountinfo` parser and active mount lookup (`isAvailable()` / `VAEL_UNSUPPORTED_PLATFORM` off Linux; unavailable on `wasm32`) |
| [`vael:linux/systemd`](/modules/vael-linux-systemd/) | Yes (native) | Yes (native) | Pure-Rust `sd_notify` datagram client + argv-only `systemctl` unit management (`isAvailable()` / `VAEL_UNSUPPORTED_PLATFORM` off Linux; unavailable on `wasm32`) |
| [`vael:nats`](/modules/vael-nats/) | Opt-in | — | Async NATS & JetStream client (`vael-nats` / `vael-messaging` Cargo feature) |
| [`vael:os`](/modules/vael-os/) | Yes | Yes | 12 pure compile-time constants (`platform`, `arch`, `WINDOWS`, `LINUX`, `DARWIN`, `FREEBSD`, `UNIX`, `EOL`, `PATH_SEP`, `DIR_SEP`, `DEV_NULL`, `EXE_EXT`; 100% `wasm32`-safe; `release()` moved to `vael:os/release`) |
| [`vael:os/dirs`](/modules/vael-os-dirs/) | Yes | Yes | Cross-platform XDG Base Directories and `.NET SpecialFolder` resolution |
| [`vael:os/keyring`](/modules/vael-os-keyring/) | Yes (native) | Yes (native) | Cross-platform OS credential keyring facade (`win32/cred`, `darwin/keychain`, `linux/{libsecret,keyring}`; unavailable on `wasm32`) |
| [`vael:os/proc`](/modules/vael-os-proc/) | Yes (native) | Yes (native) | Read-only host process inspection (unavailable on `wasm32`) |
| [`vael:os/release`](/modules/vael-os-release/) | Yes (native) | Yes (native) | Host OS release, edition, and build metadata detection (`release()`; unavailable on `wasm32`) |
| [`vael:os/service`](/modules/vael-os-service/) | Yes (native) | Yes (native) | Cross-platform OS service management facade (`win32/service`, `linux/systemd`, `darwin/launchd`, `freebsd/rc`; unavailable on `wasm32`) |
| [`vael:os/signals`](/modules/vael-os-signals/) | Yes (native) | Yes (native) | Host signal handling, async signal waiting, and PID signaling (unavailable on `wasm32`) |
| [`vael:os/sysinfo`](/modules/vael-os-sysinfo/) | Yes (native) | Yes (native) | Host CPU, memory, disk, load average, and network interface queries (unavailable on `wasm32`) |
| [`vael:os/user`](/modules/vael-os-user/) | Yes (native) | Yes (native) | Host user, group, and privilege elevation queries (unavailable on `wasm32`) |
| [`vael:path`](/modules/vael-path/) | Yes | Yes | Lexical `posix`, `win32`, `join`, `resolve`, `relative`, `common` |
| [`vael:redis`](/modules/vael-redis/) | Opt-in | — | Async Redis client & Pub/Sub (`vael-redis` / `vael-messaging` Cargo feature) |
| [`vael:resilience`](/modules/vael-resilience/) | Yes | Yes | Retry, circuit breaker, bulkhead, rate limiter, `Policy`, `Pipeline`, `SystemClock`, `ManualClock` |
| [`vael:resilience/http`](/modules/vael-resilience-http/) | Yes | Yes | HTTP retry helpers (`retryStatus`, `mayRetryMethod`, `retryAfter`) |
| [`vael:results`](/modules/vael-results/) | Yes | Yes | Typed `Result`/`Ok`/`Fail`, `tryCatch`, `match`, `gen`/`step`, `all`, `allSettled`, `partition` |
| [`vael:slices`](/modules/vael-slices/) | Yes | Yes | Live mutable/read-only `Slice` and `CharSlice` views |
| [`vael:ssh`](/modules/vael-ssh/) | Sync + Async | Sync + Async (native) | Async-first (`connect`, `exec`, `close`, `sftp.*`, `await using`) + `*Sync` on both `vjs` and native `vjs-lite`. Algorithm-agnostic PQ host-key pinning for OpenSSH 10.6 composite ML-DSA keys (unavailable on `wasm32`) |
| [`vael:stdio`](/modules/vael-stdio/) | Yes | — | `Readable`, `Writable`, `stdout`, `stderr` |
| [`vael:strings`](/modules/vael-strings/) | Yes | Yes | Unicode 16.0 case-folding search and trimming |
| [`vael:template`](/modules/vael-template/) | Yes | Yes | Go `text/template` + Sprig helpers (`render`, `compile`, `createTemplateSet`, `escapeHtml`) |
| [`vael:test`](/modules/vael-test/) | Yes | Yes | Registration test runner (`{ timeout }` supported on `vjs` and native `vjs-lite`; rejected with `VAEL_TEST_NO_TIMER` on `wasm32`) |
| [`vael:unix/rlimit`](/modules/vael-unix-rlimit/) | Yes (native) | Yes (native) | POSIX `getrlimit` / `setrlimit` inspection and updates (`isAvailable()` / `VAEL_UNSUPPORTED_PLATFORM` on Windows; unavailable on `wasm32`) |
| [`vael:unix/signals`](/modules/vael-unix-signals/) | Yes (native) | Yes (native) | Full POSIX signal table and PID / pgid signaling (`kill`, `raise`; unavailable on `wasm32`) |
| [`vael:unix/user`](/modules/vael-unix-user/) | Yes (native) | Yes (native) | POSIX / Unix user, group, and `umask` inspection and configuration (unavailable on `wasm32`) |
| [`vael:uuid`](/modules/vael-uuid/) | Yes | Yes | RFC 9562 `v4` and `v7` |
| [`vael:uuid/v4`](/modules/vael-uuid-v4/) | Yes | Yes | Subpath exporting `v4` (named and default) |
| [`vael:uuid/v7`](/modules/vael-uuid-v7/) | Yes | Yes | Subpath exporting `v7` (named and default) |
| [`vael:win32/accounts`](/modules/vael-win32-accounts/) | Yes (native) | Yes (native) | Local Windows user and group management (`NetAPI32.dll`; `isAvailable()` / `VAEL_UNSUPPORTED_PLATFORM` off Windows; unavailable on `wasm32`) |
| [`vael:win32/cred`](/modules/vael-win32-cred/) | Yes (native) | Yes (native) | Windows Credential Manager (`advapi32.dll`) generic credential storage (unavailable on `wasm32`) |
| [`vael:win32/env`](/modules/vael-win32-env/) | Yes (native) | Yes (native) | Persistent Windows User (`HKCU\Environment`) and Machine (`HKLM`) environment management (unavailable on `wasm32`) |
| [`vael:win32/pe`](/modules/vael-win32-pe/) | Yes | Yes | Pure-Rust PE32/PE32+ `VS_VERSIONINFO` parser (`parseVersionInfo`, cross-OS & `wasm32`) + Windows Authenticode (`WinVerifyTrust`, Windows-only) |
| [`vael:win32/registry`](/modules/vael-win32-registry/) | Yes (native) | Yes (native) | Win32 Registry (`advapi32.dll`) read, write, enumeration, and WOW64 views (unavailable on `wasm32`) |
| [`vael:win32/scheduler`](/modules/vael-win32-scheduler/) | Yes (native) | Yes (native) | Windows Task Scheduler management + Task Scheduler XML builder/parser (unavailable on `wasm32`) |
| [`vael:win32/service`](/modules/vael-win32-service/) | Yes (native) | Yes (native) | Windows Service Control Manager (`advapi32.dll`) management (unavailable on `wasm32`) |
| [`vael:win32/shortcut`](/modules/vael-win32-shortcut/) | Yes (native) | Yes (native) | Windows `.lnk` shell shortcut creation and inspection via COM `IShellLinkW` (unavailable on `wasm32`) |

### `node:*` Compatibility Modules (41 vs 32)

| Specifier | `vjs` (V8) | `vjs-lite` (QuickJS) | Notes |
| --- | --- | --- | --- |
| [`node:assert`](/modules/node-assert/) | Yes | Yes | Adapter over `vael:assert` |
| [`node:assert/strict`](/modules/node-assert-strict/) | Yes | Yes | Strict-mode alias |
| [`node:async_hooks`](/modules/node-async-hooks/) | Yes | — | `AsyncLocalStorage`, `AsyncResource`, `createHook` |
| [`node:buffer`](/modules/node-buffer/) | Yes | Yes | `Buffer` (`extends Uint8Array`) |
| [`node:child_process`](/modules/node-child-process/) | `spawnSync`, `execFileSync`, `execFile` | `spawnSync`, `execFileSync`, `execFile` | Shell-free sync and `HostReactor`-backed async `execFile` |
| [`node:console`](/modules/node-console/) | Yes | Yes | Adapter over `vael:console` + `Console` |
| [`node:constants`](/modules/node-constants/) | Yes | Yes | Merged `os` / `fs` / `crypto` constants |
| [`node:crypto`](/modules/node-crypto/) | Full | Full | Sync, `webcrypto`, `KeyObject` / `create*Key`, and `HostReactor`-backed async `scrypt`/`hkdf`/`pbkdf2`/`randomFill`; SHA-2 only |
| [`node:diagnostics_channel`](/modules/node-diagnostics-channel/) | Yes | Yes | Pub-sub telemetry channels |
| [`node:dns`](/modules/node-dns/) | Yes | — | Tokio async DNS (`lookup`, `resolve*`, `Resolver`) |
| [`node:dns/promises`](/modules/node-dns-promises/) | Yes | — | Promise DNS API |
| [`node:events`](/modules/node-events/) | Yes | Yes | `EventEmitter`, `once`, `on` |
| [`node:fs`](/modules/node-fs/) | Sync + callback + `.promises` | Sync + callback + `.promises` | Sync `*Sync` ops, callback APIs, `constants`, `Dirent`, `rmdir*`, and `fs.promises` (`HostReactor`) |
| [`node:fs/promises`](/modules/node-fs-promises/) | Yes | Yes | Async filesystem promises (`HostReactor` on `vjs-lite`) |
| [`node:http`](/modules/node-http/) | Yes | — | HTTP/1.1 client & server (`hyper` / Tokio) |
| [`node:https`](/modules/node-https/) | Yes | — | HTTPS client & server (`rustls` + `http`) |
| [`node:module`](/modules/node-module/) | Yes | Yes | `builtinModules`, `isBuiltin`, `findPackageJSON`; `createRequire` is confined to `npm://` graphs |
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
| [`node:timers`](/modules/node-timers/) | Yes | Yes | `setTimeout`, `setInterval`, `setImmediate`, `clear*` (`TimerQueue` on `vjs-lite`) |
| [`node:timers/promises`](/modules/node-timers-promises/) | Yes | Yes | Promise timers + `scheduler.wait` (`TimerQueue` on `vjs-lite`) |
| [`node:tls`](/modules/node-tls/) | Yes | — | `TLSSocket`, `connect`, `createServer` (`rustls`) |
| [`node:tty`](/modules/node-tty/) | Full | `isatty` only | `isatty(fd)` (`ReadStream`/`WriteStream` V8-only) |
| [`node:url`](/modules/node-url/) | Yes | Yes | `fileURLToPath` (incl. `npm://`), `pathToFileURL`, `URL`, `URLSearchParams`, legacy `parse`/`format`/`resolve` |
| [`node:util`](/modules/node-util/) | Yes | Yes | `format`, `inspect`, `promisify`, `parseArgs`, `TextEncoder`/`TextDecoder` |
| [`node:util/types`](/modules/node-util-types/) | Yes | Yes | Engine type-check predicates |
| [`node:v8`](/modules/node-v8/) | Yes | Yes | Heap statistics, `Serializer` / `Deserializer` (`ERR_NOT_IMPLEMENTED`), `startupSnapshot` |
| [`node:zlib`](/modules/node-zlib/) | Sync + Async + Stream | Sync + Async + Stream | `gzip*`/`gunzip*`/`deflate*`/`inflate*`/`deflateRaw*`/`inflateRaw*`/`unzip*`, `crc32`, `brotli*`, and `zstd*` |

## Wasm (`wasm32-unknown-unknown`) Compatibility Matrix

While `vaeljs-core` (`vjs`) is native-only, `vaeljs-lite-core` compiles cleanly to `wasm32-unknown-unknown` (powering [`/playground/`](/playground/) via `vaeljs-playground-wasm`). All `tokio` and `vaeljs-dbapi` dependencies sit behind `[target.'cfg(not(target_arch = "wasm32"))']` and are compiled out automatically on Wasm.

| Capability / Feature | `vaeljs-core` (V8 Native) | `vaeljs-lite-core` Native Default (Zero-Tokio) | `vaeljs-lite-core` Native + `tokio-reactor` / `vael-db-all` | `vaeljs-lite-core` (`wasm32-unknown-unknown`) |
| --- | :---: | :---: | :---: | :---: |
| **`HostModule` (`with_sync_fn`, `with_esm_wrapper`, `allow_override_builtin`)** | Yes | Yes | Yes | Yes |
| **Multi-turn sessions (`load_source`, `call_export`, `JsFunctionHandle`)** | Yes | Yes | Yes | Yes |
| **`HostModule::with_async_fn`** | Yes | Yes (`HostReactor` / `WorkerPool`) | Yes (Tokio handle) | **Ready-only** (`Poll::Pending` rejects) |
| **`tokio-reactor` / `with_tokio_handle`** | N/A (always Tokio) | Off by default | Yes | **Compiled out** |
| **`with_stdout` / `with_stderr` / `with_force_tty`** | Yes | Yes | Yes | Yes |
| **`with_memory_limit` / `with_interrupt_budget` / `with_max_stack_size`** | Heap only (`8 MiB` floor) | Yes (`64 KiB` floor) | Yes (`64 KiB` floor) | Yes (`256 KiB` Wasm stack cap) |
| **`load_file` / `run_file` / `virtual-fs`** | Physical FS only | Physical FS + `virtual-fs` | Physical FS + `virtual-fs` | **`virtual-fs` only** |
| **32 Wasm-compatible `vael:*` modules** (`ansi`, `assert`, `chars`, `concurrency`, `console`, `crypto` sync, `darwin/plist` [XML + `bplist00`], `dotenv`, `env` [`MemoryEnvStore`, no `$(cmd)`], `error`, `fmt/*`, VFS `fs`, `html`, `os` [constants], `os/dirs`, `path`, `resilience/*`, `results`, `slices`, `strings`, `template`, `test`, `uuid/*`, `win32/pe` [`parseVersionInfo`]) | Yes | Yes | Yes | Yes (`timers` / `{ timeout }` / `$(cmd)` / native FS helpers reject deterministically) |
| **Native-only host OS & platform built-ins** (`vael:os/{release,user,signals,sysinfo,proc,service,keyring}`, `vael:win32/{accounts,cred,env,registry,scheduler,service,shortcut}`, `vael:unix/*`, `vael:linux/*`, `vael:darwin/{keychain,launchd}`, `vael:freebsd/*`) | Yes | Yes | Yes | **No** |
| **Native I/O built-ins** (`timers`, `vael:fs` host, `vael:fs/acl`, `vael:exec`, `vael:fetch`, `vael:ssh`, `vael:archive`, `vael:keepass`) | Yes | Yes | Yes | **No** |
| **`node:*` compatibility (`node-compat`)** | Yes (`41` modules) | Yes (`32` modules) | Yes (`32` modules) | **No** |
| **`vael:db` & `vael:db/migrate`** | Yes (`sqlite`..`all`) | Off by default | Yes (`vael-db`..`vael-db-all`) | **No** |
| **Native-only V8 modules** (`vael:age`, `vael:cron`, `vael:http`, `vael:stdio`, `vael:{redis,nats,amqp}`, `node:{async_hooks,dns*,http,https,net,readline*,tls}`) | Yes | No | No | **No** |

## CLI Flag Comparison

| Flag / Setting | `vjs` | `vjs-lite` |
| --- | --- | --- |
| `<file>`, `test <glob>...`, `types` | Yes | Yes |
| `lsp [--stdio]` | Yes | — |
| `db migrate <subcommand>` | Yes | — |
| `<url>` entrypoint (`https:`, `gh:`/`github:`, `jsr:`) | Yes | Yes |
| `--config <path>`, `--no-config` | Yes | Yes |
| `--no-node-compat` | Yes | Yes |
| `--node-globals`, `--no-node-globals`, `VAELJS_NODE_GLOBALS` | Yes | Yes |
| `--allow-remote`, `--no-allow-remote`, `VAELJS_ALLOW_REMOTE` | Yes | Yes |
| `--frozen-lockfile`, `--offline`, `--no-npm` | Yes | Yes |

## Decision Guide

- **Use `vjs`** when you need `vael:http`, `vael:age`, `vael:cron`, `vael:stdio`, opt-in messaging (`vael:redis`, `vael:nats`, `vael:amqp`), Tier 2 Node networking (`node:http`/`https`/`net`/`tls`/`dns`/`readline`/`async_hooks`), default `vael:db` + `vjs db migrate`, `vjs lsp`, or V8 JIT throughput.
- **Use `vjs-lite`** when you want a compact, fast-starting runtime with **zero V8, Tokio, or Hyper** by default and full async/sync parity across `vael:fs`, `vael:fs/acl`, `vael:keepass`, `vael:ssh` + SFTP, `vael:fetch`, `vael:exec` + `ChildProcess`, `vael:archive`, `vael:env`, `vael:dotenv`, `vael:html`, `vael:os/*` probes & facades, `vael:{win32,unix,linux,darwin,freebsd}/*`, `vael:ansi`, `vael:fmt`, `vael:template`, `vael:crypto`, `vael:error`, `vael:results`, `vael:concurrency`, `vael:resilience`, `vael:test` (`{ timeout }`), `32` `node:*` modules (`node:timers*`, `node:fs/promises`, async `zlib`/`crypto`, `child_process.execFile`, `node:constants`, `node:v8`), `.vjs` / `.vts` modules, `npm:` / remote loading, and `vael.jsonc` — or when targeting `wasm32` (`32` `vael:*` modules, no `vael:keepass`) or building with opt-in `vael-db*` in Rust.
- **Embed in Rust** via [`vaeljs-core`](https://github.com/neotales/vaeljs/blob/dev/vaeljs-core/README.md) (V8) or [`vaeljs-lite-core`](https://github.com/neotales/vaeljs/blob/dev/vaeljs-lite-core/README.md) (QuickJS) using the shared [`HostModule` Embedder Host Plugin API](/guides/embedding-vaeljs-lite/).
