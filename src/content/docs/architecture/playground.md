---
title: Interactive Playground
description: Architecture for the planned vaeljs.com/playground — primary client-side Wasm (vaeljs-lite-core) on Cloudflare Free tier, plus optional server-side V8 upgrade path.
---

`vaeljs.com/playground` (planned) will let developers write, strip, run, and test erasable TypeScript and `vael:*` modules directly in the browser from documentation examples and shareable snippets.

## Primary Recommended Architecture: Track A (In-Browser Wasm)

**Track A compiles `vaeljs-lite-core` to `wasm32` and runs 100% client-side in the visitor's browser.**

This is the primary recommended path because `vaeljs.com` stays on **Cloudflare's $0/mo Free tier** (Workers Static Assets / Cloudflare Pages) with:

- **$0 compute cost:** Static Wasm + JS assets are served with unlimited free requests; every script executes on the user's own CPU.
- **Zero server sandbox risk:** Untrusted user scripts never touch a server-side host, socket, or filesystem, eliminating SSRF, multi-tenant isolation, and abuse-mitigation overhead.
- **Shared policy & TypeScript fidelity:** Uses the exact `vaeljs-module-policy` and `deno_ast` erasable TypeScript stripping pipeline from `vaeljs-lite-core`.

### Track A Virtual Module & Filesystem Surface

Inside the browser Wasm build:

- **Enabled by default:** `vael:assert`, `vael:chars`, `vael:console`, `vael:os`, `vael:path`, `vael:slices`, `vael:strings`, `vael:template`, `vael:test`, `vael:uuid` (`v4` / `v7`), and `vael:crypto` (pure-Rust crypto + `getrandom` backed by Web Crypto CSPRNG).
- **Virtual in-memory FS (`vael:fs`):** Backed by a bounded per-tab memory VFS (prefilled from playground tabs or `vael.jsonc` snippets) so multi-file module graphs and `vael:fs` examples run deterministically without host disk access.
- **Explicitly unavailable in browser Wasm:** Network sockets (`vael:ssh`, `vael:http` live `serve`), subprocesses (`node:child_process`), and V8-only modules (`vael:db`, `vael:cron`, `vael:age`).

```text
Browser Tab (vaeljs.com/playground)
  ├── Editor + Virtual FS Tabs (main.ts, vael.jsonc, *.test.ts)
  ├── Web Worker -> vaeljs-lite-core (wasm32)
  │     ├── deno_ast erasable TS stripping
  │     ├── In-memory VFS (vael:fs)
  │     └── Pure-Rust stdlib (vael:template, vael:crypto, vael:test, ...)
  └── Captured stdout / stderr / TestReport UI
```

## Optional Future Upgrade: Track B (Cloudflare Containers / Sandbox)

If full server-side **`vjs` (V8)** execution is ever desired later — specifically for live `vael:http` (`ServeMux` + `router.fetch()`), `vael:db` (SQLite), `vael:cron`, `vael:age`, or `npm:` CAS testing — `wrangler.jsonc` can add a Worker entrypoint (`"main": "src/worker.ts"`) routing `/playground/api/*` to **Cloudflare Containers / Sandbox**.

Track B is **not** needed for launch: it requires a paid Workers/Containers plan and strict per-session CPU, memory, and egress quotas, whereas Track A delivers immediate interactive `vael:*` + `vael:test` execution at **$0/mo**.
