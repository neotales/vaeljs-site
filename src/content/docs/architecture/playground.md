---
title: Interactive Playground
description: Architecture for the live vaeljs.com/playground — client-side Track A Wasm (vael-lite / QuickJS-NG) on Cloudflare $0/mo Static Assets, plus optional server-side V8 upgrade path.
---

The [playground](/playground/) lets you write, strip, run, and test erasable TypeScript (`.ts`, `.mts`, `.vts`) and ECMAScript (`.js`, `.mjs`, `.vjs`) against **35 `vael:*` standard library modules** in the browser. It includes **8 curated presets**, shareable `#code=` snippets, and an API documentation viewer. The Wasm runtime (`vaeljs-playground-wasm` `0.0.0-alpha.20`, powered by `vaeljs-rquickjs-core@0.0.0-alpha.0`) and API index are updated for `v0.0.0-alpha.20` (including the `cp`/`utimes`/`isDir`/`isFile` [`vael:fs`](/modules/vael-fs/) renames and standalone `URL`/`URLSearchParams` globals). `node:*`, `vael:stdio`, and `vael:keepass` remain native-only. `vael:config` is not bundled in this artifact; it is available in builds enabling `vael-config`.

## Shipped Architecture: Track A (100% Client-Side Wasm)

**Track A compiles `vaeljs-lite-core` (`vael-lite`, QuickJS-NG) to `wasm32-unknown-unknown` and executes 100% client-side inside a Dedicated Web Worker.**

`vaeljs.com` remains purely static on **Cloudflare's $0/mo Free tier** (Workers Static Assets):

- **$0 compute cost:** Static Wasm (`vaeljs-playground-wasm`, `wasm32-unknown-unknown`) and ES module assets are served from edge cache with unlimited free requests; every user script executes on the visitor's own CPU.
- **Dedicated Web Worker isolation:** `worker.js` initializes the Wasm module off the UI thread, enforces a 5,000 ms wall-clock watchdog (`worker.terminate()` on timeout), and automatically terminates and respawns on any Wasm trap or host exception.
- **Strict Content Security Policy:** `/playground/` ships with `default-src 'none'; script-src 'self' 'wasm-unsafe-eval' https://static.cloudflareinsights.com; worker-src 'self'; connect-src 'self' https://cloudflareinsights.com; style-src 'self'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'`, zero inline `<script>` tags, zero `eval` / `blob:` URLs, and a DOM-only ANSI renderer (`textContent`, never `innerHTML`).
- **Shared TypeScript pipeline:** Uses the exact `deno_ast` erasable TypeScript stripping and module resolution pipeline from `vaeljs-lite-core`, including first-class `.vjs` (always ESM) and `.vts` (erasable TypeScript) entries. `.d.vts` declaration files are rejected. `.vts` files share the 64 KiB TypeScript ceiling; `.vjs` uses the JavaScript per-file cap.
- **In-playground documentation viewer:** The output pane's Docs tab loads `docs-index.json` (globals + the 35 Wasm modules) and can search, copy, and insert imports without leaving the editor. `vael:keepass`, `vael:s3`, `vael:config`, and `vael:config/keepass` are not bundled in this artifact. `vael:s3` and `vael:config/keepass` require native targets; `vael:config` is available in native and Wasm builds that enable `vael-config`.

### Track A Virtual Module & Filesystem Surface (35 Modules)

Inside `/playground/`:

- **35 enabled Wasm modules:** `vael:ansi`, `vael:assert`, `vael:chars`, `vael:concurrency`, `vael:console`, `vael:crypto` (pure-Rust crypto + `getrandom` backed by Web Crypto CSPRNG), `vael:darwin/plist` (pure-Rust XML + `bplist00` codec; FS helpers reject with `VAEL_UNSUPPORTED_PLATFORM`), `vael:dotenv`, `vael:os/env` (isolated `MemoryEnvStore`; `$(cmd)` command substitution rejected fail-closed), `vael:error`, `vael:fmt`, `vael:fmt/bytes`, `vael:fmt/duration`, `vael:fmt/inspect`, `vael:fmt/printf`, `vael:fmt/strip-ansi-code`, `vael:fs`, `vael:html` (pure-Rust `dom_query` HTML5 parser, CSS selector queries, DOM mutations, `resolveUrl()`, `ownText`), `vael:log`, `vael:metrics`, `vael:os` (12 pure compile-time constants), `vael:os/dirs`, `vael:path`, `vael:resilience`, `vael:resilience/http`, `vael:results`, `vael:slices`, `vael:strings`, `vael:template`, `vael:test`, `vael:trace`, `vael:uuid`, `vael:uuid/v4`, `vael:uuid/v7`, and `vael:win32/pe` (`parseVersionInfo`; Windows Authenticode verification rejected on `wasm32`).
- **Timerless concurrency & resilience in Wasm:** `vael:concurrency` reports `hasTimers === false` in browser Wasm (`sleep`, `timeout`, and timer-backed `Policy.timeout` / `Policy.hedge` reject explicitly with `VAEL_CONCURRENCY_NO_TIMER`), while `Scope`, `Semaphore`, `Mutex`, `Queue`, `Latch`, `CancellationSource`, and `Policy` / `Pipeline` with `ManualClock` and custom sleepers run fully in-browser.
- **Virtual in-memory FS (`vael:fs`):** Backed by a bounded per-run memory VFS prefilled from the multi-file editor tabs (including **8 curated presets**), returning created, modified, and binary files to the Virtual Files inspector without host disk access.
- **Explicitly unavailable in browser Wasm:** Host networking, databases, subprocesses, native `vael:os/*` probes/facades (`release`, `user`, `signals`, `sysinfo`, `proc`, `service`, `keyring`), host OS bindings under `vael:{win32,unix,linux,darwin,freebsd}/*` (other than pure-Rust `vael:win32/pe` and `vael:darwin/plist`), and native-only modules (`vael:keepass`, `vael:stdio`, `vael:http`, `vael:db`, `vael:exec`, `vael:fetch`, `vael:ssh`, `vael:archive`, `vael:fs/acl`, `vael:cron`, `vael:age`, `vael:s3`, `vael:config`, `vael:config/keepass`, `node:*`) require native `vjs` or `vjs-lite`. `vael:keepass` ships on native V8 and native QuickJS only (see the [Wasm Compatibility Matrix](/guides/embedding-vaeljs-lite/#7-wasm-wasm32-compatibility-matrix)).

```text
Browser Tab (/playground/)
  ├── Multi-File Editor (8 Curated Presets) + Shareable #code=<base64url> State
  ├── Dedicated Web Worker (/playground/worker.js) -> 5s Watchdog + Auto-Respawn
  │     └── vael-lite (QuickJS-NG · wasm32-unknown-unknown)
  │           ├── deno_ast erasable TS stripping
  │           ├── In-memory VFS (vael:fs) + isolated MemoryEnvStore (vael:os/env)
  │           └── 35 Wasm-compatible vael:* modules (vael:results, vael:resilience, vael:html, vael:os/env, vael:dotenv, vael:win32/pe, vael:darwin/plist, ...)
  └── Safe ANSI-to-DOM stdout/stderr · TestReport Cards · Virtual Files Inspector
```

## Optional Future Upgrade: Track B (Cloudflare Containers / Sandbox)

If full server-side **`vjs` (V8)** execution is ever desired later — specifically for live `vael:http` (`ServeMux` + `router.fetch()`), `vael:db` (SQLite), `vael:cron`, `vael:age`, or `npm:` CAS testing — `wrangler.jsonc` can add a Worker entrypoint (`"main": "src/worker.ts"`) routing `/playground/api/*` to **Cloudflare Containers / Sandbox**.

Track B is **not** needed for launch: it requires a paid Workers/Containers plan and strict per-session CPU, memory, and egress quotas, whereas Track A delivers interactive `vael:*` + `vael:test` execution at **$0/mo**.
