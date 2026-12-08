---
title: VaelJS v0.0.0-alpha.11 — vael:keepass, Post-Quantum age/ssh, and .vjs/.vts
date: 2026-12-08
authors:
  - neotales
tags:
  - release
  - stdlib
  - security
  - typescript
excerpt: "VaelJS v0.0.0-alpha.11 adds native vael:keepass, flips vael:age to ML-KEM-768+X25519 by default, pins OpenSSH composite host keys, and accepts .vjs/.vts across both engines and Wasm. vjs is 111 modules (108 default); vjs-lite is 93 default; wasm32 stays at 32."
---

Today we are releasing **VaelJS `v0.0.0-alpha.11`**, the full binary and 15-crate release for everything that landed after `v0.0.0-alpha.9`. `vjs` is now **111 built-in modules** (`72 vael:*` — 69 default + 3 opt-in messaging — and `39 node:*`, **108 default**). `vjs-lite` is **93 default modules** (`63 vael:*` + `30 node:*`). The browser Wasm playground stays at **32 `vael:*` modules**.

:::note[Partial `v0.0.0-alpha.10` superseded]
`v0.0.0-alpha.10` published crates 1–11 to `crates.io`, then crate #12 (`vaeljs-lite-core`) failed tarball verification on a cross-crate `include_str!`. That GitHub Release was cancelled. **`v0.0.0-alpha.11`** moves the shared `vael:keepass` JS facade into `vaeljs-std` so `vaeljs-lite-core` packages standalone, and `eng/package-preflight.py` now rejects cross-crate `include_str!` / `include_bytes!` escapes. There are no public API changes from the cancelled tag. The tag-triggered `@neotales/types-vaeljs` npm workflow remains paused pending npm Trusted Publishing setup; `vjs types` still emits declarations.
:::

## `vael:keepass`: Headless KDBX 3/4

[`vael:keepass`](/modules/vael-keepass/) is a pure-Rust vault module backed by `neotales-keepass 0.0.0-alpha.6`. It is enabled by default on native `vjs` and native `vjs-lite`, and it is absent on `wasm32` and from `vaeljs-playground-wasm`.

- New databases write **KDBX 4.1** with **Argon2id**, **AES-256-CBC**, and **GZip**. Opened databases keep their captured writer settings unless you pass `preset: "recommended"`.
- Passwords, protected fields, OTP seeds, and key-file bytes are never snapshot fields. `revealPassword`, `revealField`, and `revealAttachment` are the only reads. `close()` zeroizes the Rust document. JavaScript strings cannot be wiped; the copy you reveal is yours.
- OTP helpers cover TOTP and HOTP (`parseOtpUri`, `totp`, `hotp`, `verifyTotp`, `verifyHotp`). Attachment compaction, recycle/purge, and merge are on the same handle.
- File helpers use the same host filesystem authority as `vael:fs`. Writes are symlink-safe and atomic at `0o600`. In `virtual-fs` mode the byte helpers still work and the file helpers throw `VAEL_KEEPASS_UNSUPPORTED`.

```ts
import { create } from "vael:keepass";

const db = create();
const bytes = db.saveSync({ password: "correct horse battery staple" });
db.close();
void bytes;
```

Argon2 runs on the calling thread, so the synchronous methods block the isolate for the whole KDF.

## Post-Quantum `vael:age` and `vael:ssh`

**Breaking:** [`vael:age`](/modules/vael-age/) `generateIdentity()` with no arguments now returns a post-quantum hybrid **ML-KEM-768 + X25519** identity (`AGE-SECRET-KEY-PQ-1...` / `age1pq1...`), via `neotales-age 0.0.0-alpha.6`. Ciphertext for those recipients cannot be decrypted by `age < 1.3`. Pass `{ algorithm: "x25519" }` for the previous classical pair.

`identityToRecipient()`, `encrypt()`, and `decrypt()` accept both algorithms. `inspect(ciphertext)` parses the header **without verifying the header MAC** — unauthenticated metadata, not a substitute for `decrypt()`. The suite accounts for all **147/147** C2SP/CCTV vectors, including **17** PQ hybrid vectors. `vael:age` remains `vjs`-only.

[`vael:ssh`](/modules/vael-ssh/) (`neotales-ssh 0.0.0-alpha.5`, `neotales-x509 0.0.0-alpha.6`) pins host keys by canonical wire blob, so OpenSSH 10.6 composite ML-DSA keys (`ssh-mldsa44-ed25519`, `ssh-mldsa87-p384`) and the RFC 10042 ML-KEM NIST hybrid key exchanges work without a new pin type. `MAX_HOST_KEY_BYTES` is now `16384`. During `knownHosts` negotiation, an untrusted composite host certificate fails closed even when a raw `ssh-ed25519` line is present.

```ts
import { generateIdentity } from "vael:age";

const pq = generateIdentity();
const legacy = generateIdentity({ algorithm: "x25519" });
console.log(pq.recipient.startsWith("age1pq1"));
console.log(legacy.recipient.startsWith("age1") && !legacy.recipient.startsWith("age1pq1"));
```

## `.vjs` and `.vts`

`.vjs` is VaelJS ESM JavaScript. `.vts` is VaelJS ESM erasable TypeScript. Both are first-class across `vjs`, `vjs-lite`, `vjs lsp`, `vael.jsonc` `exports`/`imports`, `npm:` (unconditionally ESM, regardless of the nearest `package.json` `"type"`), and the Wasm playground. `.d.vts` declaration files are rejected. `.vjs` still runs when the Lite `typescript` feature is off.

## Updated `neotales-*` dependencies

- `neotales-dbapi`, `neotales-dbapi-{sqlite,postgres,mysql,mariadb,mssql}`, and `neotales-migration{,-sqlite,-postgres,-mysql,-mariadb,-mssql}` moved from `0.0.0-alpha.2` to **`0.0.0-alpha.3`** (additive `Executor` / `ToRow`, plus `OUTPUT INSERTED` for MSSQL `INSERT … RETURNING`).
- `neotales-resilience` and `neotales-retry` moved from `0.0.0-alpha.1` to **`0.0.0-alpha.2`** (additive GCRA rate limiting).

## Interactive docs in the Playground

[`/playground/`](/playground/) now has an in-page documentation viewer over `docs-index.json`: globals plus the **32** Wasm `vael:*` modules, with search, copy, and import insert. `vael:keepass` is not in that index. The rebuilt Wasm artifact accepts `.vjs` and `.vts` entries and still rejects `.d.vts`.

Install or update via [Installation](/getting-started/installation/), compare engines in [vjs vs vjs-lite](/getting-started/vjs-vs-vjs-lite/), or browse all 111 modules in the [Modules Overview](/modules/overview/).
