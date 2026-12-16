---
title: VaelJS v0.0.0-alpha.20 — S3, configuration, observability, and dynamic musl
description: VaelJS alpha.20 adds S3, layered configuration, logging, tracing, metrics, dynamic musl binaries, and XDG-aware installers.
date: 2026-12-16
authors:
  - neotales
excerpt: "VaelJS v0.0.0-alpha.20 adds six standard-library modules, dynamic musl releases, and safer XDG-aware installers."
---

**VaelJS `v0.0.0-alpha.20` is live.** It supersedes the crates-only `v0.0.0-alpha.19` release with the Alpine 3.21 smoke-runner passwd fix and V8 on-heap GC churn fixes.

## Standard library

Six modules are added: [`vael:s3`](/modules/vael-s3/) for S3-compatible object storage, [`vael:config`](/modules/vael-config/) and its native-only KeePass source [`vael:config/keepass`](/modules/vael-config-keepass/), plus [`vael:log`](/modules/vael-log/), [`vael:trace`](/modules/vael-trace/), and [`vael:metrics`](/modules/vael-metrics/). The logging, tracing, metrics, and core configuration APIs are wasm32-safe; S3 and KeePass configuration are native-only on `vjs` and `vjs-lite`.

The release updates `vael:fetch` to `ureq 3.6.0`, and pins `deno_core 0.414.0` with `rusty_v8 v158.1.0`.

## Installers and targets

Installers use shared XDG bin locations (`~/.local/bin` and `%LOCALAPPDATA%\Programs\bin`), with data under `XDG_DATA_HOME/vaeljs`. `VAEL_INSTALL_DIR` overrides the install location. Existing `~/.vael/bin` installs should be migrated by reinstalling with the current installer. `--check` verifies installation and `--self-test` runs a smoke test. `ARCH`, `VAEL_ARCH`, and `VAEL_LIBC` select architecture and libc; root installation is refused by default.

Dynamic musl binaries are available for `linux-amd64-musl` and `linux-arm64-musl`, including `node:ffi` `dlopen()` support. On Alpine, install runtime libraries with `apk add --no-cache libgcc libstdc++`.

The release provides eight targets: `linux-{amd64,arm64}-glibc`, `linux-{amd64,arm64}-musl`, `macos-{amd64,arm64}`, and `windows-{amd64,arm64}`. It includes 34 release assets and four attestations. All 18 workspace crates are published at `0.0.0-alpha.20`.
