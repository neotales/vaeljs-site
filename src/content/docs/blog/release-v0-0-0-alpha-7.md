---
title: VaelJS v0.0.0-alpha.7 — Embedder Host API, Lite Async Parity, and OIDC Publishing
date: 2026-12-06
authors:
  - neotales
tags:
  - release
  - architecture
  - embedding
  - wasm
excerpt: "VaelJS v0.0.0-alpha.7 ships an engine-neutral Embedder Host Plugin API across V8 and QuickJS, expands vjs-lite to 62 built-in modules via a zero-Tokio HostReactor (plus opt-in tokio-reactor and vael:db), enforces 100% JSDoc @example coverage, and automates crates.io OIDC Trusted Publishing across all 15 crates."
---

Today we are releasing **VaelJS `v0.0.0-alpha.7`**, bringing engine-neutral Rust host plugins across both `vaeljs-core` (V8) and `vaeljs-lite-core` (QuickJS-NG), full async parity in `vjs-lite` without pulling Tokio into default builds, 100% `@example` JSDoc coverage with explicit `wasm32` compatibility matrices, and automated GitHub OIDC Trusted Publishing across all 15 `crates.io` crates.

> **Note on `v0.0.0-alpha.6` → `v0.0.0-alpha.7`:** `v0.0.0-alpha.6` published all 15 workspace crates to `crates.io` before hitting an isolated `vjs-lite` CycloneDX SBOM workspace-staging failure in `.github/workflows/release.yml`. Preserving that tag immutable, `v0.0.0-alpha.7` fixes the isolated SBOM manifest staging (placing `vaeljs-dbapi` in `workspace.exclude` with materialized fields so `vaeljs-lite-core`'s optional `vael-db` dependency resolves without activating Tokio or DB crates) and delivers matching binaries, SBOMs, attestations, and `crates.io` packages with no runtime or API changes from `alpha.6`.

## Shared Engine-Neutral Embedder Host Plugin API

Until now, embedding VaelJS from Rust meant choosing between V8 and QuickJS before writing host bindings. In `v0.0.0-alpha.7`, the entire host plugin contract lives in [`vaeljs_module_policy::host`](https://github.com/vaelworks/vaeljs/blob/v0.0.0-alpha.7/EMBEDDING.md) (`#![forbid(unsafe_code)]`, zero external dependencies) and is re-exported identically at the crate root and `::host` module of both `vaeljs-core` and `vaeljs-lite-core` with zero `deno_core`, `v8`, or `rquickjs` types in public signatures:

- **`HostModule`:** Declarative sync and async native ops (`with_sync_fn`, `with_async_fn`), `with_esm_wrapper` facades backed by referrer-locked `"vael-host-native:<specifier>"` bridges, opt-in `allow_override_builtin(true)`, and automatic `Vael.getBuiltInModulesList()` / `Vael.getBuiltInModule()` introspection for canonical `vael:*` host modules.
- **`HostValue` & `HostError`:** Covers `Undefined`, `Null`, `Bool`, `Int` (safe integer range `±(2^53 - 1)`), `Float`, `BigInt` (`HostBigInt`, capped at 1,024 decimal digits with `O(1)` magnitude checks), `String`, `Bytes` (`Uint8Array` / attached `ArrayBuffer`), dense `Array`, plain `Object`, and `Function(JsFunctionHandle)` callbacks, alongside structured `HostError` (`Error`, `VaelError`, `TypeError`, `RangeError`) with `.code` and `.meta`.
- **Fail-Closed Boundary Hardening:** Rejects `SharedArrayBuffer` and detached buffers, `Proxy` objects, own accessor descriptors (`get`/`set`), and object cycles across the JS ↔ Rust boundary; preserves NUL-containing keys safely without prototype pollution; rolls back `JsFunctionHandle` captures on partial marshaling errors; and enforces `HostMarshalLimits` defaults (`max_depth: 64`, `max_values: 65_536`, `max_bytes: 16 MiB`, `max_object_keys: 16_384`, `max_captured_functions: 65_536`).
- **Multi-Turn Sessions & Unified Sinks:** Both `Runtime` types expose `load_file`, `load_source`, `call_function`, `call_export`, `release_function`, `exit_code`, and `*_async` counterparts, plus unified `Arc<Mutex<W>>` `with_stdout` / `with_stderr` / `with_force_tty` sinks intercepting `console`, `vael:fmt`, `vael:test`, `vael:stdio` (where enabled), `vael:ansi`, `node:process`, and `node:tty`.
- **Non-Aborting Memory Bounds:** `vaeljs-core` adds `with_memory_limit` using V8's `near_heap_limit_callback` (8 MiB floor + 4 MiB unwind grace returning `Error::MemoryLimitExceeded`), while `vaeljs-lite-core` adds deterministic byte-accurate `MemoryLimitedAllocator` OOM detection (64 KiB floor), `with_max_stack_size`, and `with_interrupt_budget`.

The same `HostModule` code compiles unchanged against either engine crate:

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

Two standalone unshipped reference crates (`examples/embed-v8/` and `examples/embed-lite-tokio/`) alongside [`EMBEDDING.md`](https://github.com/vaelworks/vaeljs/blob/v0.0.0-alpha.7/EMBEDDING.md) walk through multi-turn task runners, callback lifecycle cleanup, and shared host Tokio integration end-to-end.

## QuickJS (`vjs-lite`) Async Parity & Opt-In Tokio / `vael:db`

Default `vjs-lite` and `vaeljs-lite-core` remain strictly **zero-Tokio**, **zero-Hyper**, and **zero-V8**, now driven by a unified stdlib-only `HostReactor` (`std::sync::{Mutex, Condvar}` + bounded `WorkerPool` + `TimerQueue`). That unlocks async parity across `vaeljs-std` (`vael:fetch`, `vael:ssh`, `vael:archive`, `vael:crypto`, `vael:exec` + `ChildProcess`, `vael:test { timeout }`) and Node compatibility (`node:timers`, `node:timers/promises`, `node:fs/promises`, async `node:zlib`, `node:crypto`, and `node:child_process.execFile`).

With those modules unified across both engines, default `vjs-lite` expands to **62 built-in modules (`32 vael:*` + `30 node:*`)** alongside `vjs` at **80 modules (`41 vael:*` + `39 node:*`)**, allowing us to retire all 9 `.lite.d.ts` / `-lite.d.ts` split declaration files.

For Rust embedders who already run on Tokio or want SQLite / Postgres / MySQL / MariaDB / MSSQL inside QuickJS, `vaeljs-lite-core` also introduces off-by-default Cargo features (`tokio-reactor` with `RuntimeOptions::with_tokio_handle`, plus `vael-db`..`vael-db-all`) backed by shared `vaeljs-dbapi/src/ast.rs` validation (with recursive zeroization of transient DSN/config JSON buffers) and shared `vaeljs-builtins/src/db*.js` modules. On `wasm32`, those Tokio and DB features compile out automatically.

## 100% JSDoc `@example` Coverage & Explicit Wasm Matrices

Every exported function, method, constructor, and namespace callable across all `vael:*` and `node:*` TypeScript declarations in `vaeljs-dts` now carries a verified `@example` block, enforced in CI by `every_exported_function_and_method_has_jsdoc_example` and typechecked under `tsc --strict --skipLibCheck false`. All generated module pages on `vaeljs.com` now render these examples directly, and every guide, README, and `EMBEDDING.md` documents explicit `wasm32-unknown-unknown` compatibility (with `vaeljs-playground-wasm` at **27 `vael:*` modules** in `v0.0.0-alpha.7`).

## Automated OIDC Trusted Publishing & Verified Release Artifacts

`v0.0.0-alpha.7` ships all **15 workspace crates** to `crates.io` automatically via `rust-lang/crates-io-auth-action` GitHub OIDC Trusted Publishing (`trustpub_only: true`, zero static API tokens), alongside 6-platform GitHub Release archives (`linux`/`macos`/`windows` × `amd64`/`arm64`), `SHA256SUMS.txt`, SPDX and V8/Lite CycloneDX SBOMs, and SLSA build provenance attestations. We also downgraded transitive `pretty-hex` (`0.4.3` → `0.4.2`) to eliminate a yanked crate from `Cargo.lock`.

Both downloaded Linux release binaries (`vjs` and `vjs-lite` `0.0.0-alpha.7`) passed all 29 shared JS/TS + WPT URL test files (`200/200` on both engines).

Grab the binaries from [Installation](/getting-started/installation/), test the Wasm runtime in the [Playground](/playground/), or read the [Modules Overview](/modules/overview/).
