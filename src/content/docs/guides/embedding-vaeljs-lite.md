---
title: Embedding vaeljs-lite
description: Embed QuickJS-NG in Rust with vaeljs-lite-core, granular Cargo feature flags, RuntimeOptions, and zero V8/Tokio/Hyper dependencies.
---

**`vaeljs-lite-core`** is the primary interface for VaelJS Lite: a compact, embeddable QuickJS-NG (`rquickjs 0.15.0`) runtime for ECMAScript modules and erasable TypeScript with **zero V8, Tokio, or Hyper dependencies**.

`vaeljs-lite-core` is isolated from the workspace's default V8 members, so normal workspace builds (`cargo build`) never pull QuickJS into the V8 dependency graph.

## Basic Embedding

Add `vaeljs-lite-core` from [crates.io](https://crates.io/crates/vaeljs-lite-core) (all 15 workspace crates are published at `0.0.0-alpha.5`) or as a path/workspace dependency:

```toml
[dependencies]
vaeljs-lite-core = "0.0.0-alpha.5"
```

```rust
use vaeljs_lite_core::Runtime;

fn main() -> Result<(), vaeljs_lite_core::Error> {
    let mut runtime = Runtime::new()?;
    runtime.run_file("examples/hello.js")
}
```

Run the included workspace example:

```sh
cargo run --locked -p vaeljs-lite-core --example embed -- examples/hello.js
```

## Running In-Memory Modules (`run_source`)

Use `run_source(name, source)` to evaluate an in-memory ES module without reading the entry from disk:

```rust
use vaeljs_lite_core::Runtime;

fn main() -> Result<(), vaeljs_lite_core::Error> {
    let mut runtime = Runtime::new()?;
    runtime.run_source(
        "/app/main.js",
        r#"
        import { v4 } from "vael:uuid";
        console.log("job id:", v4());
        "#,
    )
}
```

- `name` sets the module identity and base directory for relative imports (pass an absolute path when the module imports local files).
- The in-memory entry string's own extension is not checked, while any imported files still go through `vaeljs-module-policy`.

## Running Tests from Rust (`run_tests`)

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

`TestReport` exposes `total`, `passed`, `failed`, `pending`, `unhandled`, `unsettled`, `failures: Vec<String>`, and `all_passed()`. Requires the `vael-test` feature.

## `RuntimeOptions`, Remote, `npm:`, and `vael.jsonc` Manifests

`Runtime::new()` keeps **remote fetches disabled (`remote = None`)**, performs **zero implicit `vael.jsonc` discovery**, and enables `node:*` modules when `node-compat` is compiled in (and local/CAS `npm:` resolution when `npm` is compiled in). Customize behavior with `RuntimeOptions`:

- **Remote & JSR (`remote` feature, since `0.0.0-alpha.1`):** Opt in with `Runtime::with_remote(RemoteOptions::new())` or `RuntimeOptions::with_remote(...)`, and execute remote entrypoints via `Runtime::run_url(url)` (`https:`, `gh:`/`github:`, `jsr:`) using blocking `vaeljs-remote` (`ureq` + `rustls`, zero Tokio/hyper). Calling `run_url` without `with_remote` fails closed with `Error::RemoteDisabled`.
- **`npm:` & `package.json` (`npm` feature, since `0.0.0-alpha.1`):** Configure `NpmOptions` (`with_enabled`, `with_frozen_lockfile`, `with_offline`, `with_cache_dir`, `with_registry_origin`) via `RuntimeOptions::with_npm(...)` or the `RuntimeOptions` shortcuts `without_npm()`, `with_frozen_lockfile(...)`, `with_offline(...)`, and `with_npm_cache_dir(...)`. Online registry fetches require `with_remote(...)` as well.
- **`vael.jsonc` & Workspaces (`manifest` feature):** Opt in with `RuntimeOptions::with_import_resolver(...)` (or `Runtime::with_import_resolver(...)`).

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

Or run a remote module directly from Rust:

```rust
use vaeljs_lite_core::{RemoteOptions, Runtime};

fn main() -> Result<(), vaeljs_lite_core::Error> {
    let mut runtime = Runtime::with_remote(RemoteOptions::new())?;
    runtime.run_url("jsr:@scope/pkg@^1.0.0")
}
```

## Granular Cargo Feature Flags

With `default-features = false`, `vaeljs-lite-core` omits all `vaeljs-builtins`, `vaeljs-std`, `vaeljs-node-core`, `vaeljs-remote`, `vaeljs-npm`, and `deno_ast` (`typescript`) dependencies—leaving `Vael.getBuiltInModulesList()` as an empty frozen array and keeping only a minimal `console.{log,error}` shim (`vaeljs-std` itself has `default = []` and 9 opt-in features: `archive`, `crypto`, `exec`, `fetch`, `fs`, `http`, `os`, `ssh`, `template`).

| Feature | Default | Enables |
| --- | --- | --- |
| `vael-ansi` | Yes | `vael:ansi` terminal ANSI escape codes, styling, and color detection (`vaeljs-builtins/ansi`) |
| `vael-archive` | Yes | `vael:archive` hardened synchronous `tar`, `tar.gz`, `tar.zst`, `zip` ops (`vaeljs-std/archive`) |
| `vael-assert` | Yes | `vael:assert` + Promise observation hooks |
| `vael-chars` | Yes | `vael:chars` Unicode character predicates |
| `vael-concurrency` | Yes (since `0.0.0-alpha.5`) | `vael:concurrency` structured concurrency (`Scope`, `Task`, `CancellationSource`, `Semaphore`, `Mutex`, `Latch`, `Queue`; requires `vael-error`, `vael-results`; native `sleep`/`timeout` require `timers`) |
| `vael-console` | Yes | `vael:console` and formatted `console.{log,debug,info,warn,error}` |
| `vael-crypto` | Yes | `vael:crypto` synchronous cryptographic exports (`vaeljs-std/crypto`) |
| `vael-error` | Yes (since `0.0.0-alpha.5`) | `vael:error` typed errors (`VaelError`, `TaggedError`, `Panic`, `causeChain`, `matchError`, `formatError`) |
| `vael-exec` | Yes | `vael:exec` synchronous process execution, `PATH` lookup, and advisory file locking (`vaeljs-std/exec`) |
| `vael-fetch` | Yes | `vael:fetch` synchronous SSRF-guarded HTTP `fetchSync` and `downloadSync` (`vaeljs-std/fetch`) |
| `vael-fmt` | Yes | `vael:fmt` (`vael:fmt`, `vael:fmt/bytes`, `vael:fmt/duration`, `vael:fmt/inspect`, `vael:fmt/printf`, `vael:fmt/strip-ansi-code`) |
| `vael-fs` | Yes | `vael:fs` synchronous filesystem ops (`vaeljs-std/fs`) |
| `vael-os` | Yes | `vael:os` and `vael:os/dirs` (`vaeljs-builtins/os`, `vaeljs-std/os`) |
| `vael-path` | Yes | `vael:path` lexical path helpers |
| `vael-resilience` | Yes (since `0.0.0-alpha.5`) | `vael:resilience` & `vael:resilience/http` (`Policy`, `Pipeline`, `CircuitBreaker`, `Bulkhead`, `RateLimiter`, `retry`; requires `vael-error`, `vael-results`, `vael-concurrency`) |
| `vael-results` | Yes (since `0.0.0-alpha.5`) | `vael:results` typed `Result`/`Ok`/`Fail`, `tryCatch`, `gen`/`step`, `all`, `allSettled`, `partition` (requires `vael-error`) |
| `vael-slices` | Yes | `vael:slices` (`Slice`, `CharSlice`; implies `vael-chars`) |
| `vael-ssh` | Yes | `vael:ssh` synchronous SSH client (`connectSync`, `execSync`, `closeSync`, `sftp.*Sync`, `[Symbol.dispose]`; `vaeljs-std/ssh`) |
| `vael-strings` | Yes | `vael:strings` Unicode 16.0 case-folding & trimming |
| `vael-template` | Yes | `vael:template` Go `text/template` + Sprig (`vaeljs-std/template`) |
| `vael-test` | Yes | `vael:test` + `Runtime::run_tests()` |
| `vael-uuid` | Yes | `vael:uuid`, `vael:uuid/v4`, `vael:uuid/v7` |
| `node-compat` | Yes | 27 sync/pure-JS `node:*` compatibility modules (`vaeljs-node-core`) |
| `timers` | Yes (native; off on `wasm32`) | Zero-Tokio native `TimerQueue` enabling `sleep`, `timeout`, and `CancellationSignal.timeout` in `vael:concurrency` (`hasTimers === true`) and delayed retries/hedges/timeouts in `vael:resilience` |
| `typescript` | Yes | Erasable `.ts`/`.mts` stripping (`vaeljs-module-policy/typescript` / `deno_ast`) |
| `remote` | Yes (since `0.0.0-alpha.1`) | `https:`, `gh:`/`github:`, `jsr:` loading via `vaeljs-remote` (`ureq` + `rustls`, zero Tokio/hyper), `RemoteOptions`, `Runtime::with_remote`, `Runtime::run_url` |
| `npm` | Yes (since `0.0.0-alpha.1`) | `npm:`, `package.json`, `vael.lock`, `.npmrc` CAS resolution (`vaeljs-npm`, implies `remote`), `NpmOptions`, `RuntimeOptions::with_npm` |
| `manifest` | No | `vaeljs-manifest` `ImportResolver` + `Runtime::with_import_resolver` |
| `virtual-fs` | No | Bounded in-memory virtual filesystem for module loading and (when configured on `RuntimeOptions`) a safe synchronous `vael:fs` virtual surface |

```toml
# Minimal footprint: pure ES module evaluation + only vael:fs and vael:template
# (omits vaeljs-remote, vaeljs-npm, node-compat, timers, and typescript)
[dependencies]
vaeljs-lite-core = { version = "0.0.0-alpha.5", default-features = false, features = ["vael-fs", "vael-template"] }
```

:::caution[Compile-Time Surface Selection, Not a Sandbox]
Cargo features control which modules and dependencies are linked into your binary. They are additive across the dependency graph and are **not** a security sandbox—script code retains the host process's authority.
:::

## Runtime Lifecycle & Guards

- **Single-use per entry:** Preflight failures (`Error::Entry`, `Error::UnsupportedEntry`, `Error::TypeScript`, `Error::RemoteDisabled`, `Error::RemoteEntry`, `Error::RemoteTypeScript`) leave the `Runtime` unused. Once evaluation begins, the runtime is consumed and a second `run_file`/`run_url`/`run_source` returns `Error::RuntimeConsumed`.
- **Bounded job drain:** After the entry settles, QuickJS drains queued jobs up to `100,000` jobs (`Error::NonConvergingJobs`) and reports remaining unhandled promise rejections (`Error::UnhandledRejection`).

## When to Embed `vaeljs-core` Instead

Choose **`vaeljs-core`** (V8 + Tokio + Hyper) over `vaeljs-lite-core` when your host application needs:

- Tokio async host I/O, `node:timers`, `vael:test` `{ timeout }`, or servers (`vael:http`, `vael:db`, `vael:cron`, `vael:age`, `vael:stdio`, async `vael:ssh`, `*Async` crypto, `node:fs/promises`, `node:child_process.execFile`).
- `Runtime::run_file_async` polled on an async executor.
- V8 JIT throughput for CPU-heavy JavaScript workloads.
