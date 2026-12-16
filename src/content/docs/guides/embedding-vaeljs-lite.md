---
title: Embedding vaeljs-core & vaeljs-lite-core
description: Embed VaelJS in Rust with vaeljs-core (V8) or vaeljs-lite-core (QuickJS-NG) via the shared HostModule Embedder Host Plugin API, multi-turn sessions, opt-in tokio-reactor/vael-db*, and explicit wasm32 compatibility.
---

VaelJS exposes two embeddable ECMAScript and erasable TypeScript runtimes that share one engine-neutral **Embedder Host Plugin API** (`vaeljs_module_policy::host`), one module policy (`vaeljs-module-policy`), and one built-in specification (`vaeljs-builtins`, `vaeljs-std`, `vaeljs-node-core`):

- **`vaeljs-core`** — V8 (`deno_core 0.413.0`) + internal Tokio & Hyper drivers (native-only).
- **`vaeljs-lite-core`** — QuickJS-NG (`vaeljs-rquickjs-core 0.0.0-alpha.0`) with a zero-Tokio default `HostReactor`, opt-in `tokio-reactor` / `vael-db*` features, `virtual-fs`, and `wasm32-unknown-unknown` support.

Host plugins written against `HostModule`, `HostValue`, `HostError`, `HostMarshalLimits`, and `JsFunctionHandle` compile identically against either runtime crate with zero `deno_core`, `v8`, or `rquickjs` imports in your application.

`vaeljs-lite-core` remains isolated from the root Cargo workspace's default V8 members, so normal workspace builds (`cargo build`) never pull QuickJS into the V8 dependency graph.

## 1. Choosing an Embedding Profile

| Dimension                 | `vaeljs-core` (V8 Native)                                       | `vaeljs-lite-core` Default (QuickJS Zero-Tokio)                 | `vaeljs-lite-core` + `tokio-reactor` / `vael-db-all`                   | `vaeljs-lite-core` (`wasm32-unknown-unknown`)                                                                          |
|:--------------------------|:----------------------------------------------------------------|:----------------------------------------------------------------|:-----------------------------------------------------------------------|:-----------------------------------------------------------------------------------------------------------------------|
| **JS Engine**             | V8 (`deno_core 0.413.0`)                                        | QuickJS-NG (`vaeljs-rquickjs-core 0.0.0-alpha.0`)               | QuickJS-NG (`vaeljs-rquickjs-core 0.0.0-alpha.0`)                      | QuickJS-NG (`vaeljs-rquickjs-core 0.0.0-alpha.0`)                                                                      |
| **`Vael.engine`**         | `"vael"`                                                        | `"vael-lite"`                                                   | `"vael-lite"`                                                          | `"vael-lite"`                                                                                                          |
| **Tokio Dependency**      | Always (internal `driver` + `ops` Tokio runtimes)               | **Zero Tokio** (`HostReactor` + `Condvar` + `WorkerPool`)       | **Opt-in Tokio** (`RuntimeOptions::with_tokio_handle` or lazy runtime) | **Zero Tokio** (`tokio` compiled out)                                                                                  |
| **Default Built-ins**     | `69 vael:*` + `54 node:*` (`123` default; `126` with messaging) | `64 vael:*` + `54 node:*` (`118` default; `116` without `timers`) | `118` default + `vael:db` & `vael:db/migrate` (`sqlite`..`all`)         | Up to `32` pure/VFS `vael:*` modules (`vael:keepass` excluded; see [Wasm Matrix](#7-wasm-wasm32-compatibility-matrix)) |
| **HTTP Server / Brokers** | `vael:http` (`hyper`), opt-in `vael:{redis,nats,amqp}`          | Absent (use V8 or host plugins)                                 | Absent (use V8 or host plugins)                                        | Absent                                                                                                                 |
| **Memory Bounds**         | `with_memory_limit` (`8 MiB` floor, V8 heap + `4 MiB` grace)    | Exact `js_malloc` (`64 KiB` floor) + `with_max_stack_size`      | Exact `js_malloc` (`64 KiB` floor) + `with_max_stack_size`             | Exact `js_malloc` + `256 KiB` Wasm stack cap                                                                           |
| **Loop Budget**           | Process / host supervision                                      | `with_interrupt_budget(ticks)` (VM opcode poll counter)         | `with_interrupt_budget(ticks)` (VM opcode poll counter)                | `with_interrupt_budget(ticks)`                                                                                         |
| **Best Fit**              | Full Node/HTTP/DB parity, JIT throughput, messaging brokers     | Small CLI/embedded automation, zero-Tokio footprint             | Tokio apps embedding QuickJS with shared runtime + `vael:db`           | Browser / Wasm sandboxes (`vaeljs-playground-wasm`)                                                                    |

## 2. Basic Single-Shot Embedding

Add `vaeljs-lite-core` or `vaeljs-core` from [crates.io](https://crates.io/crates/vaeljs-lite-core). `0.0.0-alpha.20` is published for all 18 workspace crates:

```toml
[dependencies]
vaeljs-lite-core = "0.0.0-alpha.20"
# Or, for the V8 runtime:
# vaeljs-core = "0.0.0-alpha.20"
```

```rust
use vaeljs_lite_core::Runtime;

fn main() -> Result<(), vaeljs_lite_core::Error> {
    let mut runtime = Runtime::new()?;
    runtime.run_file("examples/hello.js")
}
```

Run the included workspace QuickJS example:

```sh
cargo run --locked -p vaeljs-lite-core --example embed -- examples/hello.js
```

### In-Memory Modules (`run_source`) & Test Suites (`run_tests`)

Use `run_source(name, source)` to evaluate an in-memory ES module without reading the entry from disk (`name` sets the module identity and base directory for relative imports):

```rust
use vaeljs_lite_core::Runtime;

fn main() -> Result<(), vaeljs_lite_core::Error> {
    let mut runtime = Runtime::new()?;
    runtime.run_source(
        "/app/main.ts",
        r#"
        import { v4 } from "vael:uuid";
        console.log("job id:", v4());
        "#,
    )
}
```

Register tests in JS/TS with `vael:test` and retrieve structured counts via `Runtime::run_tests()`:

```rust
use vaeljs_lite_core::Runtime;

fn main() -> Result<(), vaeljs_lite_core::Error> {
    let mut runtime = Runtime::new()?;
    runtime.run_file("example.test.ts")?;
    let report = runtime.run_tests()?;
    assert!(report.all_passed(), "failures: {:?}", report.failures);
    Ok(())
}
```

`TestReport` exposes `total`, `passed`, `failed`, `skipped` (added in `0.0.0-alpha.16` for skipped, filtered, or todo managed `node:test` cases), `pending`, `unhandled`, `unsettled`, `failures: Vec<String>`, and `all_passed()` (requires the `vael-test` feature). When constructing or pattern-matching `TestReport` in Rust, initialize `skipped: 0` (or `..Default::default()`) and match with `..`.

### `RuntimeOptions`, Remote, `npm:`, and `vael.jsonc` Manifests

`Runtime::new()` keeps **remote fetches disabled (`remote = None`)**, performs **zero implicit `vael.jsonc` discovery**, and enables `node:*` (`node-compat`) and local/CAS `npm:` resolution (`npm`) when compiled in:

- **Web and Node globals (`node-compat` feature):** Native embeddings enable Web/WinterCG globals by default, including streaming WHATWG `fetch`, WebCrypto, streams, URLs, and timers. `RuntimeOptions::with_node_globals(true)` adds only `global`, `process`, `Buffer`, `setImmediate`, and `clearImmediate` (default `false`; CLI equivalent `--node-globals`). Disabling `node-compat` suppresses `node:*`, Node globals, npm CJS, and extra WinterCG globals while keeping native `TextEncoder`, `TextDecoder`, WHATWG `URL`/`URLSearchParams`, and the WebCrypto subset (Lite requires `vael-crypto` or `node-compat` for WebCrypto). Global `fetch` allows private/loopback endpoints; `vael:fetch` retains SSRF-hardened defaults and download/progress helpers. Lite timers require `timers`.
- **Blocking stdin & local CJS root:** `RuntimeOptions::with_stdin(Arc<Mutex<R>>)` supplies process stdin to `vael:stdio` (default unavailable; not inherited by workers; Lite requires default `vael-stdio`). `RuntimeOptions::with_local_cjs_root(dir)` enables confined `createRequire()` for local ESM scripts when `node-compat` is active (not inherited by workers or `node:vm`).

- **Remote & JSR (`remote` feature):** Opt in with `Runtime::with_remote(RemoteOptions::new())` or `RuntimeOptions::with_remote(...)`, and execute remote entrypoints via `Runtime::run_url(url)` (`https:`, `gh:`/`github:`, `jsr:`). Calling `run_url` without `with_remote` fails closed with `Error::RemoteDisabled`.
- **`npm:` & `package.json` (`npm` feature):** Configure `NpmOptions` (`with_enabled`, `with_frozen_lockfile`, `with_offline`, `with_cache_dir`, `with_registry_origin`) via `RuntimeOptions::with_npm(...)` or shortcuts (`without_npm()`, `with_frozen_lockfile(...)`, `with_offline(...)`, `with_npm_cache_dir(...)`). Online registry fetches require `with_remote(...)` as well.
- **`vael.jsonc` & Workspaces (`manifest` feature on `vaeljs-lite-core`):** Opt in with `RuntimeOptions::with_import_resolver(...)` (or `Runtime::with_import_resolver(...)`).

```rust
use vaeljs_lite_core::{
    ImportResolver, NpmOptions, RemoteOptions, Runtime, RuntimeOptions,
};
use vaeljs_manifest::{Workspace, discover_manifest};

fn run_configured() -> Result<(), Box<dyn std::error::Error>> {
    let mut options = RuntimeOptions::new()
        .with_node_compat(false)
        .with_remote(RemoteOptions::new())
        .with_npm(NpmOptions::new().with_frozen_lockfile(true));

    if let Some(found) = discover_manifest(".", None)? {
        let resolver = if found.manifest.workspaces.is_empty() {
            ImportResolver::from_manifest(&found)
        } else {
            let ws = Workspace::load(&found.path)?;
            let active = ws.member_for_path("main.ts")?.map(|m| m.name());
            ImportResolver::from_workspace(&ws, active)?
        };
        options = options.with_import_resolver(resolver);
    }

    let mut runtime = Runtime::with_options(options)?;
    runtime.run_file("main.ts")?;
    if let Some(code) = runtime.exit_code() {
        println!("script requested exit code {code}");
    }
    Ok(())
}
```

## 3. Shared Embedder Host Plugin API

All host plugin types live in `vaeljs_module_policy::host` (`#![forbid(unsafe_code)]`, zero external dependencies) and are re-exported identically at the crate root and `::host` module of both `vaeljs_core` and `vaeljs_lite_core`:

- `HostModule` — declarative ESM module builder (`new`, `with_sync_fn`, `with_async_fn`, `with_esm_wrapper`, `allow_override_builtin`).
- `HostValue` & `HostBigInt` — engine-neutral value boundary.
- `HostError` — structured JS error (`Error`, `VaelError`, `TypeError`, `RangeError`) with optional `code` and `meta`.
- `HostCallContext` — invocation metadata (`module_specifier()`, `op_name()`, `marshal_limits()`).
- `HostMarshalLimits` — symmetric structural caps across JS ↔ Rust conversions.
- `JsFunctionHandle` — opaque non-zero token referencing a captured JS function inside one `Runtime`.
- `HostModuleValidationError` — specifier, op-name, duplicate, and built-in collision errors.

### Defining Host Modules & ESM Wrappers

```rust
use std::collections::BTreeMap;
use std::sync::{Arc, Mutex};
// Swap `vaeljs_core` <-> `vaeljs_lite_core` with zero changes to HostModule code:
use vaeljs_core::{HostError, HostModule, HostValue, JsFunctionHandle};

#[derive(Clone, Debug)]
struct TaskDef {
    name: String,
    run_cb: JsFunctionHandle,
}

fn build_tasks_module(tasks: Arc<Mutex<Vec<TaskDef>>>) -> HostModule {
    HostModule::new("vael:tasks")
        .with_sync_fn("registerTask", move |_ctx, args| {
            let Some(HostValue::Object(spec)) = args.into_iter().next() else {
                return Err(HostError::with_code("TASK_INVALID", "expected object"));
            };
            let Some(HostValue::String(name)) = spec.get("name").cloned() else {
                return Err(HostError::with_code("TASK_INVALID", "missing task.name"));
            };
            let Some(HostValue::Function(run_cb)) = spec.get("run").cloned() else {
                return Err(HostError::with_code("TASK_INVALID", "missing task.run"));
            };
            tasks.lock().unwrap().push(TaskDef { name, run_cb });
            Ok(HostValue::Undefined)
        })
        .with_async_fn("execTool", |ctx, args| {
            let op = ctx.op_name().to_owned();
            async move {
                let cmd = args
                    .first()
                    .and_then(HostValue::as_str)
                    .ok_or_else(|| HostError::type_error(format!("{op} requires a string")))?;
                let mut out = BTreeMap::new();
                out.insert("cmd".to_owned(), HostValue::String(cmd.to_owned()));
                out.insert("code".to_owned(), HostValue::Int(0));
                Ok(HostValue::Object(out))
            }
        })
        .with_esm_wrapper(
            r#"
            import * as native from "vael-host-native:vael:tasks";

            export function defineTask(spec) {
                native.registerTask(spec);
            }

            export async function runTool(cmd) {
                return await native.execTool(cmd);
            }
            "#,
        )
}
```

Key registration rules enforced by `vaeljs_module_policy::host::validate_host_modules`:

- **Specifier validation:** Accepts `vael:<name>` (lowercase `[a-z0-9-]+` segments) or custom `<scheme>:<path>` (such as `"hearth:tools"`). Reserved schemes (`file:`, `http:`, `https:`, `data:`, `blob:`, `npm:`, `jsr:`, `gh:`, `github:`, `node:`, and `vael-host-native:`) are rejected.
- **Internal bridge isolation:** `"vael-host-native:<specifier>"` is resolvable **only** by the `with_esm_wrapper` module for `<specifier>`. User scripts or third-party imports attempting to import `vael-host-native:*` fail closed.
- **Fail-closed built-in overrides:** Registering a `HostModule` whose specifier collides with an active built-in (for example `"vael:cron"` on `vaeljs-core`) fails runtime construction (`Error::HostModule(HostModuleValidationError::BuiltinCollision { .. })`) unless `.allow_override_builtin(true)` is set explicitly.
- **`Vael` introspection parity:** Canonical `vael:*` host modules (including overridden built-ins) appear in `Vael.getBuiltInModulesList()` and `Vael.getBuiltInModule(specifier)`. Custom non-`vael:` schemes (such as `"hearth:tools"`) remain importable via ESM `import` while staying excluded from `Vael.getBuiltInModulesList()`.

### `HostValue`, `HostBigInt`, `HostError`, and `HostMarshalLimits`

| `HostValue` Variant                   | JS Representation    | Boundary Rules & Limits                                                                                                                                                               |
|:--------------------------------------|:---------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `Undefined` / `Null`                  | `undefined` / `null` | Distinguishes omitted optional properties from `null`.                                                                                                                                |
| `Bool(bool)`                          | `boolean`            | Exact.                                                                                                                                                                                |
| `Int(i64)`                            | `number`             | JS integers in `±(2^53 - 1)` (`HostValue::MAX_SAFE_INTEGER`) marshal as `Int`. Rust `Int` outside `±(2^53 - 1)` fails marshaling rather than silently losing precision; use `BigInt`. |
| `Float(f64)`                          | `number`             | Non-integer finite floats, `NaN`, `±Infinity`, and out-of-range integers.                                                                                                             |
| `BigInt(HostBigInt)`                  | `bigint`             | Canonical signed decimal representation (`HostBigInt::from_i64`, `from_u64`, `from_i128`, `from_u128`, `parse_decimal`). Capped at `1,024` decimal digits across the boundary.        |
| `String(String)`                      | `string`             | UTF-8 string counted toward `max_bytes`.                                                                                                                                              |
| `Bytes(Vec<u8>)`                      | `Uint8Array`         | Accepts `Uint8Array` / `ArrayBuffer` (excluding `SharedArrayBuffer` and detached buffers) on JS → Rust; fresh `Uint8Array` copy on Rust → JS.                                         |
| `Array(Vec<HostValue>)`               | `Array`              | Dense indexed elements `0..len` (missing holes become `Undefined`).                                                                                                                   |
| `Object(BTreeMap<String, HostValue>)` | Plain `Object`       | Reads own enumerable data properties only. **Rejects `Proxy` objects, own accessor descriptors (`get`/`set`), and cycles** so marshaling never invokes untrusted JS traps or getters. |
| `Function(JsFunctionHandle)`          | `Function`           | Captures JS function into the runtime's callback registry (`max_captured_functions`) or resolves an active handle back to JS. Fails if released or from another `Runtime`.            |

`HostMarshalLimits` defaults:

- `max_depth`: `64`
- `max_values`: `65_536`
- `max_bytes`: `16 * 1024 * 1024` (16 MiB)
- `max_object_keys`: `16_384`
- `max_captured_functions`: `65_536`

`HostError` conversions:

- `HostError::new("msg")` → JS `Error`
- `HostError::with_code("CODE", "msg")` → JS `Error` with `err.name = "VaelError"` and `err.code = "CODE"` (matching `hasCode` / `formatError` from `"vael:error"`)
- `HostError::type_error("msg")` / `HostError::range_error("msg")` → JS `TypeError` / `RangeError`
- `.with_name(...)`, `.with_meta(...)`, `.with_meta_entry(k, v)` → sets `err.name` and `err.meta`

### Multi-Turn Sessions, Callback Invocation & Re-Entrancy Safety

Both `vaeljs_core::Runtime` and `vaeljs_lite_core::Runtime` expose matching multi-turn session methods alongside single-shot `run_*`:

- `load_file(&mut self, path)` / `load_file_async(&mut self, path)` → `Result<LoadedModule, Error>`
- `load_source(&mut self, name, source)` / `load_source_async(&mut self, name, source)` → `Result<LoadedModule, Error>`
- `call_function(&mut self, handle: JsFunctionHandle, args: Vec<HostValue>)` / `call_function_async(...)` → `Result<HostValue, Error>`
- `call_export(&mut self, module: &LoadedModule, export_name: &str, args: Vec<HostValue>)` / `call_export_async(...)` → `Result<HostValue, Error>`
- `release_function(&mut self, handle: JsFunctionHandle) -> bool`
- `exit_code(&self) -> Option<i32>`

Single-shot (`run_*`) and multi-turn session (`load_*` / `call_*`) lifecycles are mutually exclusive on a given `Runtime`: calling `run_*` after `load_*` (or vice versa after `run_*`) returns `Error::RuntimeConsumed`.

**Borrow & re-entrancy invariants:**

1. `HostCallContext` deliberately omits `&mut Runtime` so synchronous host ops cannot re-enter JS while an engine frame/borrow is active.
2. When JS calls `await` on an async host op inside `call_function` or `call_function_async`, JS suspends cleanly at the `await` boundary, the runtime awaits the `Send + 'static` Rust future, and JS resumes once the Promise settles.
3. Calling a synchronous blocking method (`run_file`, `load_file`, `load_source`, `call_function`, `call_export`) from inside an active Tokio runtime returns `Error::BlockingInAsyncContext` — use its `*_async` counterpart with `.await`.

### `RuntimeOptions` Stream & Resource Controls

Both crates share `with_host_module`, `with_host_modules`, `with_marshal_limits`, `with_stdout`, `with_stderr`, `with_force_tty`, and `with_memory_limit`:

- **Unified stream writer signature:** Both `vaeljs_core::RuntimeOptions` and `vaeljs_lite_core::RuntimeOptions` share the exact same `with_stdout<W: io::Write + Send + 'static>(writer: Arc<Mutex<W>>)` and `with_stderr<W: io::Write + Send + 'static>(writer: Arc<Mutex<W>>)` signatures. Both intercept `console`, `vael:test`, `vael:fmt`, `vael:ansi`, `vael:stdio` (where enabled), and `node:process` / `node:console` / `node:tty`. When a custom stdout/stderr sink is installed and `with_force_tty` is unset, TTY detection defaults to `false`.
- **`vaeljs-core` (`with_memory_limit`):** Bounds V8's managed JS heap (`heap_limits`) with a **non-aborting** `near_heap_limit_callback` (`+4 MiB` emergency unwind grace) that terminates JS execution and returns `Error::MemoryLimitExceeded`. Values below **8 MiB** are clamped up to 8 MiB so V8 snapshots can initialize. Does **not** account for Rust heap allocations inside host ops or Tokio buffers; a single monolithic JS allocation much larger than `bytes + 4 MiB` (such as a huge `Uint8Array`) can still trigger V8's internal OOM handler before the callback fires.
- **`vaeljs-lite-core` (`with_memory_limit`, `with_max_stack_size`, `with_interrupt_budget`):** QuickJS intercepts every `js_malloc` allocation byte-accurately down to a **64 KiB** floor, enforces deterministic VM stack bounds (`16 KiB` floor; `256 KiB` cap on `wasm32`), and supports `with_interrupt_budget(ticks)` for deterministic loop bounding without OS timer threads.

## 4. Opt-In Tokio & `vael:db` Hooks on `vaeljs-lite-core` / `vjs-lite`

By default, `vaeljs-lite-core` and the `vjs-lite` CLI compile with **zero Tokio** (`HostReactor` + `std::sync::{Mutex, Condvar}` + bounded `WorkerPool` + zero-Tokio `TimerQueue`). This preserves `vjs-lite`'s small footprint and `Engine Graph Isolation` CI guarantees while still supporting full async `vael:fetch`, `vael:ssh`, `vael:archive`, `vael:crypto`, `vael:exec` + `ChildProcess`, `vael:test { timeout }`, and async `node:*` modules.

Embedders that already run on Tokio or want `vael:db` / `vael:db/migrate` on QuickJS (or source-built `vjs-lite` binaries via `--features vael-db` / `--features vael-db-all`) can opt in via off-by-default Cargo features on `vaeljs-lite-core` / `vaeljs-lite` (all automatically compiled out on `wasm32`):

| Feature            | Implies                                                          | What It Enables on Non-`wasm32` Targets                                                                                   |
|:-------------------|:-----------------------------------------------------------------|:--------------------------------------------------------------------------------------------------------------------------|
| `tokio-reactor`    | `dep:tokio`                                                      | `RuntimeOptions::with_tokio_handle(tokio::runtime::Handle)` and Tokio-backed async `HostModule` dispatch (`HostReactor`). |
| `vael-db`          | `tokio-reactor`, `vaeljs-dbapi` (`sqlite`), `vaeljs-builtins/db` | `vael:db` (`openSqlite`, `open({ driver: "sqlite", ... })`) and `vael:db/migrate`.                                        |
| `vael-db-postgres` | `vael-db`, `vaeljs-dbapi/postgres`                               | Adds PostgreSQL driver to `vael:db`.                                                                                      |
| `vael-db-mysql`    | `vael-db`, `vaeljs-dbapi/mysql`                                  | Adds MySQL driver to `vael:db`.                                                                                           |
| `vael-db-mariadb`  | `vael-db`, `vaeljs-dbapi/mariadb`                                | Adds MariaDB driver to `vael:db`.                                                                                         |
| `vael-db-mssql`    | `vael-db`, `vaeljs-dbapi/mssql`                                  | Adds Microsoft SQL Server driver to `vael:db`.                                                                            |
| `vael-db-all`      | All 5 SQL drivers                                                | Enables SQLite + PostgreSQL + MySQL + MariaDB + MSSQL on `vael:db`.                                                       |

```toml
[dependencies]
tokio = { version = "1", features = ["rt-multi-thread", "macros"] }
vaeljs-lite-core = { version = "0.0.0-alpha.20", features = ["vael-db-all"] }
```

```rust
use vaeljs_lite_core::{HostModule, HostValue, Runtime, RuntimeOptions};

async fn run_with_shared_tokio() -> Result<(), vaeljs_lite_core::Error> {
    let handle = tokio::runtime::Handle::current();

    let host_mod = HostModule::new("hearth:tools").with_async_fn("pingAsync", |_ctx, _args| async {
        tokio::time::sleep(std::time::Duration::from_millis(5)).await;
        Ok(HostValue::String("pong".to_owned()))
    });

    let opts = RuntimeOptions::new()
        .with_tokio_handle(handle)
        .with_host_module(host_mod);

    let mut rt = Runtime::with_options(opts)?;
    let loaded = rt
        .load_source_async(
            "main.ts",
            r#"
            import { pingAsync } from "hearth:tools";
            import { openSqlite } from "vael:db";

            export async function run(): Promise<string> {
                const db = await openSqlite(":memory:");
                const rows = await db.query("SELECT 1 AS n");
                await db.close();
                return `${await pingAsync()}:${rows[0].n}`;
            }
            "#,
        )
        .await?;

    let result = rt.call_export_async(&loaded, "run", vec![]).await?;
    assert_eq!(result, HostValue::String("pong:1".to_owned()));
    Ok(())
}
```

When `tokio-reactor` is enabled and `with_tokio_handle(...)` is **not** called, `vaeljs-lite-core` lazily creates a single internal Tokio runtime for `vael:db` and async `HostModule` futures; passing `with_tokio_handle(Handle::current())` avoids spawning any extra Tokio runtime.

## 5. Standalone Reference Examples (`examples/embed-v8/` & `examples/embed-lite-tokio/`)

Two unshipped standalone examples live in the `vaelworks/vaeljs` repository under `examples/` (excluded from the root Cargo workspace and marked `publish = false`):

- **[`examples/embed-v8/`](https://github.com/vaelworks/vaeljs/tree/dev/examples/embed-v8)** (`cargo run --manifest-path examples/embed-v8/Cargo.toml`): Vaelhearth-inspired task runner embedding `vaeljs-core` (V8) from plain synchronous `fn main()`, demonstrating `HostModule` (`vael:tasks` with ESM wrapper, `vael:tools` sync + async ops, `vael:cron` built-in override via `.allow_override_builtin(true)`), `JsFunctionHandle` capture/call/release, `with_stdout`/`with_stderr`, `with_memory_limit`, and `vael:db` SQLite inside `tasks.ts`.
- **[`examples/embed-lite-tokio/`](https://github.com/vaelworks/vaeljs/tree/dev/examples/embed-lite-tokio)** (`cargo run --manifest-path examples/embed-lite-tokio/Cargo.toml`): Standalone example targeting `vaeljs-lite-core` with `tokio-reactor` / `vael-db` (swappable to `vael-db-all`) and `RuntimeOptions::with_tokio_handle`, composing `vael:results` + `vael:db` + custom `HostModule` ops.

## 6. Granular Cargo Feature Flags (`vaeljs-lite-core`)

With `default-features = false`, `vaeljs-lite-core` omits all `vaeljs-builtins`, `vaeljs-std`, `vaeljs-node-core`, `vaeljs-remote`, `vaeljs-npm`, and `deno_ast` (`typescript`) dependencies—leaving `Vael.getBuiltInModulesList()` as an empty frozen array and keeping only a minimal `console.{log,error}` shim (`vaeljs-std` itself has `default = []` and 20 opt-in subsystem features: `archive`, `crypto`, `darwin`, `darwin-plist`, `dotenv`, `env`, `exec`, `fetch`, `freebsd`, `fs`, `html`, `http`, `linux`, `os`, `platform-facades`, `ssh`, `template`, `unix`, `win32`, `win32-pe`).

| Feature                    | Default                       | Enables                                                                                                                                                                                                     |
|----------------------------|-------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `timers`                   | Yes (native; off on `wasm32`) | Zero-Tokio native `TimerQueue` backing `vael:concurrency` (`sleep`, `timeout`), `vael:resilience`, `vael:test` (`{ timeout }`), and `node:timers*`                                                          |
| `vael-ansi`                | Yes                           | `vael:ansi` terminal ANSI escape codes, styling, and color detection (`vaeljs-builtins/ansi`)                                                                                                               |
| `vael-archive`             | Yes                           | `vael:archive` hardened sync + `HostReactor`-backed async `tar`, `tar.gz`, `tar.zst`, `zip` ops (`vaeljs-std/archive`)                                                                                      |
| `vael-assert`              | Yes                           | `vael:assert` + Promise observation hooks                                                                                                                                                                   |
| `vael-chars`               | Yes                           | `vael:chars` Unicode character predicates                                                                                                                                                                   |
| `vael-concurrency`         | Yes                           | `vael:concurrency` structured concurrency (`Scope`, `Task`, `CancellationSource`, `Semaphore`, `Mutex`, `Latch`, `Queue`; requires `vael-error`, `vael-results`; native `sleep`/`timeout` require `timers`) |
| `vael-console`             | Yes                           | `vael:console` and formatted `console.{log,debug,info,warn,error}`                                                                                                                                          |
| `vael-crypto`              | Yes                           | `vael:crypto` 18 sync + 7 `*Async` (`HostReactor`) cryptographic exports (`vaeljs-std/crypto`)                                                                                                              |
| `vael-darwin-plist`        | Yes (via `vael-darwin`)       | Pure-Rust XML and binary `bplist00` property list codec (`vael:darwin/plist`; `wasm32`-safe)                                                                                                                |
| `vael-darwin`              | Yes                           | All 3 `vael:darwin/*` modules (`keychain`, `plist`, `launchd`; implies `vael-darwin-plist`)                                                                                                                 |
| `vael-dotenv`              | Yes                           | `vael:dotenv` pure zero-I/O dotenv parser, document builder, and expansion (`vaeljs-std/dotenv`; `wasm32`-safe)                                                                                             |
| `vael-env`                 | Yes                           | `vael:env` process/store environment, `PATH`, expansion, and reversible `EnvDiff` (`vaeljs-std/env`; `MemoryEnvStore` on `wasm32`)                                                                          |
| `vael-error`               | Yes                           | `vael:error` typed errors (`VaelError`, `TaggedError`, `Panic`, `causeChain`, `matchError`, `formatError`)                                                                                                  |
| `vael-exec`                | Yes                           | `vael:exec` argv-only sync + async `exec`/`run`/`spawn`/`ChildProcess`, `PATH` lookup, and advisory file locking (`vaeljs-std/exec`)                                                                        |
| `vael-fetch`               | Yes                           | `vael:fetch` SSRF-guarded sync + async `fetch`/`download` with `AbortSignal` & progress (`vaeljs-std/fetch`)                                                                                                |
| `vael-fmt`                 | Yes                           | `vael:fmt` (`vael:fmt`, `vael:fmt/bytes`, `vael:fmt/duration`, `vael:fmt/inspect`, `vael:fmt/printf`, `vael:fmt/strip-ansi-code`)                                                                           |
| `vael-freebsd`             | Yes                           | Both `vael:freebsd/*` modules (`jails`, `rc`; `vaeljs-std/freebsd`)                                                                                                                                         |
| `vael-fs`                  | Yes                           | Async-first `vael:fs` with `*Sync` variants, plus native `vael:fs/acl` (`vaeljs-std/fs`) |
| `vael-html`                | Yes                           | `vael:html` synchronous pure-Rust `dom_query` HTML5 parser, CSS selectors, and DOM mutations (`vaeljs-std/html`; `wasm32`-safe)                                                                             |
| `vael-keepass`             | Yes                           | `vael:keepass` headless KDBX 3/4 vaults (`vaeljs-std/keepass`, `neotales-keepass`). Native only; absent on `wasm32`.                                                                                        |
| `vael-linux`               | Yes                           | All 4 `vael:linux/*` modules (`keyring`, `libsecret`, `mounts`, `systemd`; `vaeljs-std/linux`)                                                                                                              |
| `vael-os`                  | Yes                           | `vael:os` pure constants, `vael:os/dirs`, and native `vael:os/{release,user,signals,sysinfo,proc}` (`vaeljs-builtins/os`, `vaeljs-std/os`)                                                                  |
| `vael-os-facades`          | Yes                           | Cross-platform OS service and credential keyring facades (`vael:os/service`, `vael:os/keyring`; `vaeljs-std/platform-facades`)                                                                              |
| `vael-path`                | Yes                           | `vael:path` lexical path helpers                                                                                                                                                                            |
| `vael-resilience`          | Yes                           | `vael:resilience` & `vael:resilience/http` (`Policy`, `Pipeline`, `CircuitBreaker`, `Bulkhead`, `RateLimiter`, `retry`; requires `vael-error`, `vael-results`, `vael-concurrency`)                          |
| `vael-results`             | Yes                           | `vael:results` typed `Result`/`Ok`/`Fail`, `tryCatch`, `gen`/`step`, `all`, `allSettled`, `partition` (requires `vael-error`)                                                                               |
| `vael-slices`              | Yes                           | `vael:slices` (`Slice`, `CharSlice`; implies `vael-chars`)                                                                                                                                                  |
| `vael-ssh`                 | Yes                           | `vael:ssh` async-first (`connect`, `exec`, `close`, `sftp.*`) and `*Sync` ops (`vaeljs-std/ssh`)                                                                                                            |
| `vael-stdio`               | Yes (native)                  | `vael:stdio` synchronous `Readable`, `Writable`, `stdin`/`stdout`/`stderr` byte streams (`RuntimeOptions::with_stdin`; absent on `wasm32`)                                                                |
| `vael-strings`             | Yes                           | `vael:strings` Unicode 16.0 case-folding & trimming                                                                                                                                                         |
| `vael-template`            | Yes                           | `vael:template` Go `text/template` + Sprig (`vaeljs-std/template`)                                                                                                                                          |
| `vael-test`                | Yes                           | `vael:test` + `Runtime::run_tests()`                                                                                                                                                                        |
| `vael-unix`                | Yes                           | All 3 `vael:unix/*` POSIX modules (`rlimit`, `signals`, `user`; `vaeljs-std/unix`)                                                                                                                          |
| `vael-uuid`                | Yes                           | `vael:uuid`, `vael:uuid/v4`, `vael:uuid/v7`                                                                                                                                                                 |
| `vael-win32-pe`            | Yes (via `vael-win32`)        | Pure-Rust PE `VS_VERSIONINFO` byte parser (`vael:win32/pe` `parseVersionInfo`; `wasm32`-safe)                                                                                                               |
| `vael-win32`               | Yes                           | All 8 `vael:win32/*` modules (`accounts`, `cred`, `env`, `pe`, `registry`, `scheduler`, `service`, `shortcut`; implies `vael-win32-pe`)                                                                     |
| `node-compat`              | Yes                           | `50` core sync & `HostReactor`-backed async `node:*` compatibility modules (`48` without `timers`, incl. zero-Tokio `net`/`tls`/`dns`/`http`/`https`/`dgram`, confined `node:vm`, `node:test*`, `node:repl`, `node:sea`; `vaeljs-node-core`) |
| `node-ffi`                 | Yes (native)                  | Native `node:ffi` C ABI bridge backed by `vaeljs-ffi` (implies `node-compat`; absent on `wasm32`)                                                                                                          |
| `node-http2`               | Yes (native)                  | Zero-Tokio `simoom-h2 0.2.0` HTTP/2 client & server wire transport for `node:http2` (implies `node-compat`; absent on `wasm32`)                                                                             |
| `node-quic`                | Yes (native)                  | Transport-only Phase 1 `node:quic` on the shared sans-I/O `quinn-proto` engine (implies `node-compat`; absent on `wasm32`)                                                                                 |
| `node-sqlite`              | Yes (native)                  | Zero-Tokio synchronous `node:sqlite` backed by `vaeljs-sqlite` (implies `node-compat`; absent on `wasm32`)                                                                                                  |
| `typescript`               | Yes                           | Erasable `.ts`/`.mts`/`.vts` stripping (`vaeljs-module-policy/typescript` / `deno_ast`). `.vjs` is ESM JavaScript and does not require this feature.                                                        |
| `remote`                   | Yes                           | `https:`, `gh:`/`github:`, `jsr:` loading via `vaeljs-remote` (`ureq` + `rustls`, zero Tokio/hyper), `RemoteOptions`, `Runtime::with_remote`, `Runtime::run_url`                                            |
| `npm`                      | Yes                           | `npm:`, `package.json`, `vael.lock`, `.npmrc` CAS resolution (`vaeljs-npm`, implies `remote`), `NpmOptions`, `RuntimeOptions::with_npm`                                                                     |
| `manifest`                 | No                            | `vaeljs-manifest` `ImportResolver` + `Runtime::with_import_resolver`                                                                                                                                        |
| `virtual-fs`               | No                            | Bounded in-memory module loading and async/sync `vael:fs` I/O when configured on `RuntimeOptions`; native-only operations such as advisory locks are unsupported |
| `tokio-reactor`            | No                            | Opt-in Tokio async host reactor (`RuntimeOptions::with_tokio_handle`) on non-`wasm32` targets                                                                                                               |
| `vael-db` .. `vael-db-all` | No                            | Opt-in `vael:db` & `vael:db/migrate` (`sqlite` via `vael-db`, plus `postgres`/`mysql`/`mariadb`/`mssql` or `vael-db-all`; implies `tokio-reactor`; compiled out on `wasm32`)                                |

```toml
# Minimal footprint: pure ES module evaluation + only vael:fs and vael:template
# (omits vaeljs-remote, vaeljs-npm, node-compat, timers, and typescript)
[dependencies]
vaeljs-lite-core = { version = "0.0.0-alpha.20", default-features = false, features = ["vael-fs", "vael-template"] }
```

:::caution[Compile-Time Surface Selection, Not a Sandbox]
Cargo features control which modules and dependencies are linked into your binary. They are additive across the dependency graph and are **not** a security sandbox—script code retains the host process's authority unless isolated via `virtual-fs` or a `wasm32` Web Worker sandbox.
:::

## 7. Wasm (`wasm32`) Compatibility Matrix

| Capability / Feature                                                                                                                                                                                                                                                                                                                                                                     |  `vaeljs-core` (V8 Native)   | `vaeljs-lite-core` Native Default (Zero-Tokio) | `vaeljs-lite-core` Native + `tokio-reactor` / `vael-db-all` | `vaeljs-lite-core` (`wasm32-unknown-unknown`, e.g. `vaeljs-playground-wasm`) | Notes & Constraints                                                                                                                                                                               |
|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:----------------------------:|:----------------------------------------------:|:-----------------------------------------------------------:|:----------------------------------------------------------------------------:|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **`HostModule` + `with_sync_fn`**                                                                                                                                                                                                                                                                                                                                                        |             Yes              |                      Yes                       |                             Yes                             |                                     Yes                                      | Pure sync host ops work on all targets, including browser Wasm.                                                                                                                                   |
| **`HostModule::with_esm_wrapper` & `vael-host-native:*`**                                                                                                                                                                                                                                                                                                                                |             Yes              |                      Yes                       |                             Yes                             |                                     Yes                                      | ESM wrappers and `vael:error` integration work identically.                                                                                                                                       |
| **`HostModule::allow_override_builtin(true)`**                                                                                                                                                                                                                                                                                                                                           |             Yes              |                      Yes                       |                             Yes                             |                                     Yes                                      | Opt-in built-in overrides work uniformly.                                                                                                                                                         |
| **Multi-turn session (`load_source`, `call_export`)**                                                                                                                                                                                                                                                                                                                                    |             Yes              |                      Yes                       |                             Yes                             |                                     Yes                                      | Keep a QuickJS VM open across calls in browser Wasm or native hosts.                                                                                                                              |
| **`HostValue::Function(JsFunctionHandle)` + `call_function`**                                                                                                                                                                                                                                                                                                                            |             Yes              |                      Yes                       |                             Yes                             |                                     Yes                                      | Callback capture, invocation, and `release_function` work on Wasm.                                                                                                                                |
| **`HostModule::with_async_fn`**                                                                                                                                                                                                                                                                                                                                                          |             Yes              |       Yes (`HostReactor` / `WorkerPool`)       |                     Yes (Tokio handle)                      |                                **Ready-only**                                | On `wasm32`, futures that return `Poll::Ready` on initial poll succeed; futures that suspend (`Poll::Pending`) reject because Wasm has no Tokio/OS threads.                                       |
| **`tokio-reactor` / `RuntimeOptions::with_tokio_handle`**                                                                                                                                                                                                                                                                                                                                |      N/A (always Tokio)      |                 Off by default                 |                             Yes                             |                               **Compiled out**                               | `tokio` and `vaeljs-dbapi` sit behind `[target.'cfg(not(target_arch = "wasm32"))']`.                                                                                                              |
| **`with_stdout` / `with_stderr` / `with_force_tty`**                                                                                                                                                                                                                                                                                                                                     |             Yes              |                      Yes                       |                             Yes                             |                                     Yes                                      | Used by `vaeljs-playground-wasm` for in-browser output capture.                                                                                                                                   |
| **`with_memory_limit`**                                                                                                                                                                                                                                                                                                                                                                  | Yes (`8 MiB` floor, caveats) |            Yes (exact `js_malloc`)             |                   Yes (exact `js_malloc`)                   |                           Yes (exact `js_malloc`)                            | QuickJS bounds every allocation down to `64 KiB`; V8 has an `8 MiB` floor and monolithic allocation caveat.                                                                                       |
| **`with_interrupt_budget` / `with_max_stack_size`**                                                                                                                                                                                                                                                                                                                                      |              No              |                      Yes                       |                             Yes                             |                          Yes (`256 KiB` stack cap)                           | Deterministic loop/recursion protection without OS threads on `wasm32`.                                                                                                                           |
| **`load_file` / `run_file` / `virtual-fs`**                                                                                                                                                                                                                                                                                                                                              |       Physical FS only       |           Physical FS + `virtual-fs`           |                 Physical FS + `virtual-fs`                  |                            **`virtual-fs` only**                             | Physical `std::fs` is unavailable on `wasm32`; `with_virtual_fs` runs `vael:fs` in memory.                                                                                                        |
| **32 Wasm-compatible `vael:*` modules** (`ansi`, `assert`, `chars`, `concurrency`, `console`, `crypto` sync, `darwin/plist` [XML + `bplist00`], `dotenv`, `env` [`MemoryEnvStore`, no `$(cmd)`], `error`, `fmt/*`, VFS `fs`, `html`, `os` [constants], `os/dirs`, `path`, `resilience/*`, `results`, `slices`, `strings`, `template`, `test`, `uuid/*`, `win32/pe` [`parseVersionInfo`]) |             Yes              |                      Yes                       |                             Yes                             |                                     Yes                                      | Matches `vaeljs-playground-wasm` (`timers`/`vael:test { timeout }`, `env` `$(cmd)`, and `darwin/plist` FS helpers fail deterministically on `wasm32`).                                            |
| **Native-only host OS & platform built-ins** (`vael:os/{release,user,signals,sysinfo,proc,service,keyring}`, `vael:win32/{accounts,cred,env,registry,scheduler,service,shortcut}`, `vael:unix/*`, `vael:linux/*`, `vael:darwin/{keychain,launchd}`, `vael:freebsd/*`)                                                                                                                    |             Yes              |                      Yes                       |                             Yes                             |                                    **No**                                    | Host OS probes, user/group lookups, signal hooks, system services, keyrings, registries, jails, and systemd/launchd are compiled out on `wasm32-unknown-unknown` (`not(target_arch = "wasm32")`). |
| **Native I/O built-ins** (`timers`, `vael:fs` host, `vael:fs/acl`, `vael:exec`, `vael:fetch`, `vael:ssh`, `vael:stdio`, `vael:archive`, `vael:keepass`)                                                                                                                                                                                                                                                |             Yes              |              Yes (feature-gated)               |                             Yes                             |                                    **No**                                    | OS threads, sockets, processes, disk I/O, and KDBX file helpers are unavailable on `wasm32-unknown-unknown`. `vael:keepass` is native V8 + native QuickJS only.                                   |
| **`node:*` compatibility (`node-compat`)**                                                                                                                                                                                                                                                                                                                                               |      Yes (`54` modules)      |      Yes (`54` modules; `52` without `timers`) |            Yes (`54` modules; `52` without `timers`)        |                         **`node:sea` only** (if built)                       | `vaeljs-node-core` requires native OS/filesystem/process surfaces (`node:http2`, `node:quic`, `node:ffi`, `node:sqlite`, and `node:repl` are native-only).                                         |
| **`vael:db` & `vael:db/migrate`**                                                                                                                                                                                                                                                                                                                                                        |    Yes (`sqlite`..`all`)     |            Off (zero-Tokio default)            |               Yes (`vael-db`..`vael-db-all`)                |                                    **No**                                    | Requires Tokio + SQLite/network drivers; compiled out on `wasm32`.                                                                                                                                |
| **Native-only V8 modules** (`vael:age`, `vael:cron`, `vael:http`, `vael:{redis,nats,amqp}`)                                                                                                                                                                                                                                                                                              |             Yes              |                       No                       |                             No                              |                                    **No**                                    | Require V8, Tokio, Hyper, or `vaeljs-messaging-core`.                                                                                                                                             |
| **Dependencies (`tokio`, `deno_core`, `v8`)**                                                                                                                                                                                                                                                                                                                                            |          Tokio + V8          |               **0 Tokio, 0 V8**                |                   **Opt-in Tokio, 0 V8**                    |                              **0 Tokio, 0 V8**                               | Preserves `vjs-lite` and Wasm isolation invariants.                                                                                                                                               |

## 8. Runtime Lifecycle & Guards

- **Single-use per entry vs multi-turn sessions:** Preflight failures (`Error::Entry`, `Error::UnsupportedEntry`, `Error::TypeScript`, `Error::RemoteDisabled`, `Error::RemoteEntry`, `Error::RemoteTypeScript`) leave the `Runtime` unused. Once `run_*` evaluation begins, the runtime is consumed and a second `run_*` or `load_*` returns `Error::RuntimeConsumed`. Conversely, `load_file` / `load_source` opens a multi-turn session where `call_function` / `call_export` / `release_function` can run repeatedly, while subsequent `run_*` calls return `Error::RuntimeConsumed`.
- **Bounded job drain:** After evaluation settles, QuickJS drains queued jobs up to `100,000` jobs (`Error::NonConvergingJobs`) and reports remaining unhandled promise rejections (`Error::UnhandledRejection`).

## 9. When to Embed `vaeljs-core` Instead

Choose **`vaeljs-core`** (V8 + Tokio + Hyper) over `vaeljs-lite-core` when your host application needs:

- Native-only V8 modules (`vael:http` Hyper server, `vael:cron`, `vael:age`, opt-in `vael:{redis,nats,amqp}`, and opt-in `native-addons` `.node` addons via `vaeljs-napi`).
- Default `vael:db` / `vael:db/migrate` without opting into `vael-db*` features on `vaeljs-lite-core`.
- V8 JIT throughput for CPU-heavy JavaScript workloads.
