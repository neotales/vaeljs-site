---
title: VaelJS v0.0.0-alpha.8 — vael:env, vael:dotenv, OS-Native Namespaces, vael:html, and @neotales/types-vaeljs
date: 2026-12-07
authors:
  - neotales
tags:
  - release
  - stdlib
  - typescript
  - security
excerpt: "VaelJS v0.0.0-alpha.8 expands to 110 V8 modules (92 Lite, 32 Wasm playground) with pure-Rust vael:env and vael:dotenv, pure-constant vael:os + uniform vael:os/* APIs, full-fidelity win32/unix/linux/darwin/freebsd namespaces, vael:html DOM scraping, @neotales/types-vaeljs, 3x faster CI, and 0 open security alerts."
---

Today we are releasing **VaelJS `v0.0.0-alpha.8`**, a major standard-library and tooling milestone that brings `vjs` to **110 built-in modules** (`71 vael:*` — 68 default + 3 opt-in messaging — and `39 node:*`), `vjs-lite` to **92 built-in modules** (`62 vael:*` + `30 node:*`), and the browser Wasm playground to **32 `vael:*` modules**, while cutting CI wall-clock time by nearly 3× and clearing all open CodeQL and Dependabot alerts.

:::note[Binary Release Update — v0.0.0-alpha.9]
`v0.0.0-alpha.8` published all **15/15** workspace crates to `crates.io`, after which `actions/attest@v4.2.2` rejected `cargo-cyclonedx` CycloneDX JSON missing `serialNumber` under `SOURCE_DATE_EPOCH`. **`v0.0.0-alpha.9`** (shipped the same day with zero runtime or API changes) fixes CycloneDX `serialNumber` attestation and carries the matching **24-asset** [GitHub Release](https://github.com/vaelworks/vaeljs/releases/tag/v0.0.0-alpha.9), SLSA build provenance, and SPDX + CycloneDX attestations alongside `0.0.0-alpha.9` crates on `crates.io`.
:::

## `vael:env` & `vael:dotenv`: Pure-Rust Environment & Source-Preserving Dotenv

`vael:env` and `vael:dotenv` are backed by the pure-Rust `neotales-env` and `neotales-dotenv` crates (pulling zero new transitive dependencies beyond workspace `indexmap`, aligned with `@neotales/env` and `@neotales/dotenv`), running across `vjs`, `vjs-lite`, and `wasm32` (where `vael:env` uses an isolated per-runtime store and `$(command)` substitution fails deterministically with `VAEL_UNSUPPORTED_PLATFORM`, while I/O-free `vael:dotenv` runs identically everywhere):

- **`vael:env`:** Process env operations (`get`, `set`, `has`, `remove`, `toObject`, `merge`, `union`, `proxy`, plus `home`, `hostname`, `shell`, `os`, `user`), Bash `${VAR}` / `${VAR:-default}` / `${VAR:=default}` / `${VAR:?msg}` and opt-in Windows `%VAR%` expansion, safe-by-default opt-in `$(command)` substitution (`allowed` prefixes, `timeout`, `maxSize`, and `UnpermittedCommandError`), `expandAsync` with `protocolHandler` for resolving `scheme://...` secret references without shelling out, portable `PATH` helpers (`splitPath`, `joinPath`, `prependPath`, `appendPath`, `hasPath`, `removePath`, `replacePath`), and reversible `EnvDiff` rendering for `sh`, `bash`, `zsh`, `fish`, `powershell`/`pwsh`, and `nushell`/`nu`.
- **`vael:dotenv`:** Pure, zero-I/O parser and editor (`parse`, `parseDocument`, `stringify`, `stringifyDocument`, `expand`, `load`) with `DotenvDocument` preserving source order, blank lines, full-line and inline comments, quoting styles, and `export KEY=value` (`toExports()`).

```ts
import { EnvDiff, expand, expandAsync, prependPath } from "vael:env";
import { load, parseDocument } from "vael:dotenv";

const doc = parseDocument("# service config\nHOST=localhost\nPORT=8080\n");
doc.set("PORT", "9090");
load(doc);

prependPath("/opt/tools/bin");
const dsn = await expandAsync("postgres://${DB_PASS:-dev}@${HOST}:${PORT}", {
  get: (k) => (k === "DB_PASS" ? "vault://db/pass" : undefined),
  protocolHandler: async (url) => (url === "vault://db/pass" ? "secret" : url),
});

const diff = new EnvDiff().set("APP_DSN", dsn).unset("LEGACY_URL");
console.log(diff.render("bash"));
console.log(expand("url=http://${HOST}:${PORT}"));
```

## Pure-Constant `vael:os` & Uniform `vael:os/*` Subpaths

`vael:os` is now **100% pure compile-time target constants** (`platform`, `arch`, `WINDOWS`, `LINUX`, `DARWIN`, `FREEBSD`, `UNIX`, `EOL`, `PATH_SEP`, `DIR_SEP`, `DEV_NULL`, `EXE_EXT`) with zero runtime host probes, making it unconditionally safe on `wasm32`. Live host inspection now lives cleanly under dedicated native subpaths:

- **`vael:os/release`:** Normalized `OsRelease` metadata (`release()`, `parseOsRelease()`, `parseSystemVersionPlist()`) across Linux `/etc/os-release` + `/proc/sys/kernel/osrelease`, macOS `SystemVersion.plist` + `uname`, FreeBSD `uname` + `/bin/freebsd-version`, and Windows `RtlGetVersion` + `GetProductInfo` + Registry `CurrentVersion` + `kernel32.dll` PE `VS_VERSIONINFO`.
- **`vael:os/user`:** Reentrant POSIX `getpw*_r` / `getgr*_r` / `getgroups` / `getgrouplist` / `geteuid` and Win32 access token + SID lookup (`current`, `lookup`, `lookupGroup`, `groups`, `isElevated`) so scripts and `vael:fs/acl` workflows resolve SIDs natively without spawning `whoami` or `id`.
- **`vael:os/signals`, `vael:os/sysinfo`, `vael:os/proc`, `vael:os/service`, & `vael:os/keyring`:** Signal dispatch (`SIGNALS`, `on`, `send`), hardware/memory/disk/network metrics (`cpus`, `memory`, `diskUsage`, `networkInterfaces`), read-only process inspection, and uniform cross-platform facades for services (`vael:os/service`) and OS credential stores (`vael:os/keyring`, dispatching to `vael:win32/cred`, `vael:darwin/keychain`, and `vael:linux/libsecret` with `vael:linux/keyring` fallback).

```ts
import { arch, EOL, EXE_EXT, platform, UNIX } from "vael:os";
import { release } from "vael:os/release";
import { current as currentUser, isElevated } from "vael:os/user";

console.log(`Target ${platform}/${arch} (unix=${UNIX}, exe="${EXE_EXT}", eol=${EOL.length})`);

const host = release();
const me = currentUser();
console.log(`${host.prettyName} [${host.variant}] kernel=${host.kernelVersion}`);
console.log(`user=${me.username} uid=${me.uid} sid=${me.sid} elevated=${isElevated()}`);
```

## Full-Fidelity OS-Native Namespaces

Every OS-native module across `vael:win32/*`, `vael:unix/*`, `vael:linux/*`, `vael:darwin/*`, and `vael:freebsd/*` is statically importable on both native `vjs` and `vjs-lite`, exposes `isAvailable(): boolean`, and fails closed with `code: "VAEL_UNSUPPORTED_PLATFORM"` on other hosts (while pure-Rust byte parsers work everywhere, including `wasm32`):

- **`vael:win32/*`:** `cred` (Credential Manager via `advapi32.dll` with `Zeroizing` scrubbing), `registry` (`RegistryKey` handles with `using` / `[Symbol.dispose]()`, typed `RegValue`, WoW64 views), `env` (persistent User `HKCU\Environment` / Machine `HKLM\...\Environment` + `WM_SETTINGCHANGE`, intentionally skipping Linux `/etc/environment` and `/etc/profile` in favor of `vael:env` `EnvDiff` drop-ins), `pe` (pure-Rust `VS_VERSIONINFO` parser across all OSes + `wasm32`, plus Windows `WinVerifyTrust`), `accounts` (`NetAPI32.dll`), `shortcut` (COM `IShellLinkW`), `service` (SCM), and `scheduler` (Task Scheduler + pure-Rust `buildTaskXml` / `parseTaskXml`).
- **`vael:unix/*`:** `user`, `signals`, and `rlimit` (`getrlimit` / `setrlimit`).
- **`vael:linux/*`:** `libsecret` (lazy runtime `dlopen("libsecret-1.so.0")` with zero compile-time C dependency), `keyring` (kernel `keyctl` syscalls for headless servers), `systemd` (pure-Rust `sd_notify` datagram client + argv-only `systemctl`), and `mounts` (bounded `/proc/self/mountinfo`).
- **`vael:darwin/*` & `vael:freebsd/*`:** `darwin/keychain` (`Security.framework`), `darwin/plist` (pure-Rust XML & binary `bplist00` codec running on all OSes + `wasm32`), `darwin/launchd`, `freebsd/jails`, and `freebsd/rc`.

```ts
import { isAvailable as hasRegistry, openKey } from "vael:win32/registry";
import { parseVersionInfo } from "vael:win32/pe";
import { parse as parsePlist, stringifyXml } from "vael:darwin/plist";
import { getSecretString, isAvailable as hasKeyring, saveSecret } from "vael:os/keyring";

if (hasRegistry()) {
  using key = await openKey("HKCU", "Environment", { rights: "read" });
  console.log(await key.getValue("Path"));
}

if (hasKeyring()) {
  await saveSecret("vael-cli", "release-bot", "token");
  console.log(await getSecretString("vael-cli", "release-bot"));
}

// Pure-Rust parsers run on all OSes and wasm32:
const plistXml = stringifyXml({ Label: "com.example.worker", RunAtLoad: true });
console.log(parsePlist(plistXml), typeof parseVersionInfo);
```

## `vael:html`: Pure-Rust HTML5 DOM Parsing & Scraping

`vael:html` wraps pure-Rust `dom_query` (`html5ever` + `selectors`) with zero Tokio or C dependencies, running identically on `vjs`, `vjs-lite`, and `wasm32`. It exposes synchronous `parse(html, { baseUrl?, maxBytes? })` and `parseFragment(html, opts?)` decoupled from `vael:fetch`, implementing a pragmatic Web DOM subset (`querySelector`, `querySelectorAll`, `getElementById`, `closest`, `matches`, `classList`, `dataset`, `innerHTML`, `outerHTML`, `remove`, `replaceWith`, `append`, `prepend`) with three deliberate improvements:

1. Queries return plain `HtmlElement[]` arrays instead of live `NodeList` / `HTMLCollection`.
2. Elements provide scraping helpers `el.resolveUrl(attr = "href")` (resolving against `<base href>` / `baseUrl`) and `el.ownText`.
3. Parsed documents implement `[Symbol.dispose]()` (`using doc = parse(...)`) for deterministic arena release in bulk scraping loops.

```ts
import { parse } from "vael:html";

using doc = parse(
  `
  <base href="/releases/">
  <ul>
    <li><a class="dl" href="v0.4.2.tar.zst">v0.4.2 <span>(latest)</span></a></li>
    <li><a class="dl" href="v0.4.1.tar.zst">v0.4.1</a></li>
  </ul>
  `,
  { baseUrl: "https://downloads.example.com/pkg/" },
);

for (const link of doc.querySelectorAll("a.dl")) {
  console.log(link.ownText.trim(), link.resolveUrl());
}
```

## `@neotales/types-vaeljs`, ~3× Faster CI, & 0 Open Security Alerts

- **`@neotales/types-vaeljs` ESM Package:** Generated directly from `vaeljs-dts` (`"type": "module"`), providing ambient runtime profiles (`.`, `./v8`, `./lite`, `./vael`, conflict-free `./vael/modules` alongside `@types/node` or DOM `lib`) as well as per-module ESM type exports (`./globals`, `./vael/*`, `./node/*`, `./lite/*`), verified under `tsc --strict --skipLibCheck false` and wired for GitHub OIDC `--provenance` publishing.
- **CI & Release Speedups (Waves A–C):** Cold OIDC crate publishing with zero shared Rust cache, `harden-runner`, `actions/attest` (`v4.2.2`) across all 3 SBOMs (SPDX + V8/Lite CycloneDX), Linux `lld`, `[profile.dev]` `line-tables-only`, `cargo-nextest`, 4-way Lite test parallelization, and a zero-dep `emit_types` generator (`64s` → `~2s`), bringing warm-cache CI from `15m58s` down to `5m25s` (~3× faster).
- **Security Posture:** Audited all 243 CodeQL findings cleanly in code (plus `.github/codeql/codeql-config.yml` test path exclusions) and patched `serde_json` `1.0.154` → `1.0.157` (`RUSTSEC-2026-0649` / `RUSTSEC-2026-0650`), reaching **0 open Code Scanning alerts** and **0 open Dependabot alerts**.

Install or update via [Installation](/getting-started/installation/), try the 32 `vael:*` Wasm modules live in the [Playground](/playground/), or browse all 110 modules in the [Modules Overview](/modules/overview/).
