---
title: Installation
description: Install vjs and vjs-lite with a checksum-verified one-liner, or download prebuilt archives and build from source.
---

VaelJS ships two standalone CLI binaries on [GitHub Releases](https://github.com/neotales/vaeljs/releases): **`vjs`** (V8) and **`vjs-lite`** (QuickJS). Each archive includes the binary, `LICENSE.md`, and a profile-matched `types/` declaration directory.

## Quick Install

The installers download a release archive over HTTPS (TLS 1.2 or newer), verify it against `SHA256SUMS.txt`, and install into `~/.vael` (`%USERPROFILE%\.vael` on Windows). They do not call the GitHub API. An omitted version is the one-line tag at `https://raw.githubusercontent.com/neotales/vaeljs/dev/latest.txt`, then [`https://vaeljs.com/latest.txt`](https://vaeljs.com/latest.txt) if that fetch fails. A script executed as a file reads `latest.txt` beside itself only when both of those fail.

:::note[Installer default is `v0.0.0-alpha.16`]
Hosted `latest.txt` names **`v0.0.0-alpha.16`**. An omitted version installs that tag. See the [alpha.16 release notes](/blog/release-v0-0-0-alpha-16/) (and if upgrading from alpha.14 or earlier with `vael:fs`, review the [alpha.15 migration guide](/blog/release-v0-0-0-alpha-15/#breaking-changes-and-migration-guide)).
:::

### Linux, macOS, and Windows Git Bash

`install.sh` runs on Linux, macOS, and Windows Git Bash / MSYS2 / Cygwin (bash 3.2 or newer). Linux and macOS install the `.tar.gz` archives. Windows Git Bash installs the `.zip` archives.

```sh
curl -fsSL https://vaeljs.com/install.sh | bash
```

Install only `vjs-lite`, both binaries, or a specific tag:

```sh
curl -fsSL https://vaeljs.com/install.sh | bash -s -- --lite
curl -fsSL https://vaeljs.com/install.sh | bash -s -- --all
curl -fsSL https://vaeljs.com/install.sh | bash -s -- --version v0.0.0-alpha.16
```

`VAEL_VERSION`, `VAEL_BIN` (`vjs`, `vjs-lite`, or `all`), and `VAEL_INSTALL_DIR` set the same choices. The script never edits shell profiles. If `~/.vael/bin` is not on `PATH`, it prints the `export` line (and, on Git Bash, the Windows directory to add to the user `Path` by hand). `--no-modify-path` (or `VAEL_NO_MODIFY_PATH=1`) skips that hint. A checksum mismatch exits before extract. An archive member that is a symlink, a hardlink (`link to` or `->` in the tar listing, including a bsdtar line whose mode is still `-`), a path escape (`..`, a rooted path, a drive letter, or a backslash that leaves the extract root), or over the 256 MiB cap is rejected before extract. On Windows Git Bash, `Unblock-File` is best-effort and runs only after the checksum matches, when `powershell.exe` or `pwsh` is available.

### PowerShell

`install.ps1` runs on Windows PowerShell 5.1 and PowerShell 7+, and on Linux and macOS with PowerShell 7+.

```powershell
irm https://vaeljs.com/install.ps1 | iex
```

```powershell
& ([scriptblock]::Create((irm https://vaeljs.com/install.ps1))) -Lite
& ([scriptblock]::Create((irm https://vaeljs.com/install.ps1))) -All
& ([scriptblock]::Create((irm https://vaeljs.com/install.ps1))) -Version v0.0.0-alpha.16
```

On Windows, the installer computes the SHA-256 of the zip and compares it to `SHA256SUMS.txt` before it does anything else with the file. Only after that match does it call `Unblock-File` on the verified zip, extract it (rejecting entries that would escape the temp directory, and refusing a tree whose bytes on disk exceed 256 MiB or that contains a reparse point or symlink), and call `Unblock-File` again on the installed `.exe`. A mismatch throws and does not extract. Unless `-NoModifyPath` or `VAEL_NO_MODIFY_PATH=1` is set, it adds the resolved `bin` directory to the current user's `Path` without duplicating an existing entry. That directory is `%USERPROFILE%\.vael\bin` expanded to an absolute path, or `<InstallDir>\bin` when `-InstallDir` or `VAEL_INSTALL_DIR` is set. It does not modify the system `Path` or rewrite unexpanded `%VAR%` entries.

On Linux and macOS, `install.ps1` downloads the `.tar.gz`, verifies SHA-256, and rejects a non-regular member, a hardlink (`link to` or `->` in the tar listing), a path escape, or an archive over the 256 MiB cap before extract. It does not edit `~/.bashrc` or `~/.zshrc`. If `bin` is not on `PATH`, it prints an `export` line. `Unblock-File` is Windows-only and is not called on Linux or macOS.

Binaries land in `~/.vael/bin` (`<bin>.exe` on Windows), bundled declarations in `~/.vael/types/<bin>/`, and `LICENSE.md` in `~/.vael/LICENSE.md`.

## Prebuilt Release Binaries

Release archives are built for 6 targets across Linux, macOS, and Windows:

| Target Slug     | Rust Target Triple          | `vjs` Archive                               | `vjs-lite` Archive                               |
|-----------------|-----------------------------|---------------------------------------------|--------------------------------------------------|
| `linux-amd64`   | `x86_64-unknown-linux-gnu`  | `vjs-<tag>-linux-amd64.tar.gz` / `.tar.zst` | `vjs-lite-<tag>-linux-amd64.tar.gz` / `.tar.zst` |
| `linux-arm64`   | `aarch64-unknown-linux-gnu` | `vjs-<tag>-linux-arm64.tar.gz` / `.tar.zst` | `vjs-lite-<tag>-linux-arm64.tar.gz` / `.tar.zst` |
| `macos-arm64`   | `aarch64-apple-darwin`      | `vjs-<tag>-macos-arm64.tar.gz` / `.tar.zst` | `vjs-lite-<tag>-macos-arm64.tar.gz` / `.tar.zst` |
| `macos-amd64`   | `x86_64-apple-darwin`       | `vjs-<tag>-macos-amd64.tar.gz` / `.tar.zst` | `vjs-lite-<tag>-macos-amd64.tar.gz` / `.tar.zst` |
| `windows-amd64` | `x86_64-pc-windows-msvc`    | `vjs-<tag>-windows-amd64.zip`               | `vjs-lite-<tag>-windows-amd64.zip`               |
| `windows-arm64` | `aarch64-pc-windows-msvc`   | `vjs-<tag>-windows-arm64.zip`               | `vjs-lite-<tag>-windows-arm64.zip`               |

:::note[Release Archive Count]
The release workflow (`.github/workflows/release.yml`) published [`v0.0.0-alpha.16`](https://github.com/neotales/vaeljs/releases/tag/v0.0.0-alpha.16): **24 release assets** (**20 archives** — `.tar.gz` and `.tar.zst` on Linux/macOS, `.zip` on Windows for both `vjs` and `vjs-lite` — **3 SBOMs**, and **`SHA256SUMS.txt`**), plus SLSA build provenance and SPDX / CycloneDX attestations, and **15/15** workspace crates (`0.0.0-alpha.16`) on [crates.io](https://crates.io/crates/vaeljs-lite-core). Hosted `latest.txt` names this tag. TypeScript declarations can be emitted with `vjs types`. The tag-triggered `@neotales/types-vaeljs` npm workflow is removed until npm setup exists.
:::

## Verify Checksums (`SHA256SUMS.txt`)

Every GitHub Release includes `SHA256SUMS.txt` covering all release archives and SBOMs (20 archives + 3 SBOMs). Always verify the download before extracting it onto your `PATH`.

```sh
# v0.0.0-alpha.16 on Linux amd64.
curl -LO https://github.com/neotales/vaeljs/releases/download/v0.0.0-alpha.16/vjs-v0.0.0-alpha.16-linux-amd64.tar.gz
curl -LO https://github.com/neotales/vaeljs/releases/download/v0.0.0-alpha.16/SHA256SUMS.txt

sha256sum --ignore-missing -c SHA256SUMS.txt
```

On macOS, use `shasum -a 256 -c SHA256SUMS.txt` (filtering to the downloaded archive) or `Get-FileHash` on Windows PowerShell.

## Archive Layout & Bundled `types/`

The release archives contain `vjs` (or `vjs-lite`), `LICENSE.md`, and `types/` directly at the archive root without a wrapping directory, so extract into a dedicated directory:

```sh
mkdir -p vjs && tar -xzf vjs-<tag>-linux-amd64.tar.gz -C vjs
```

```text
vjs/
├── vjs           # (or vjs.exe on Windows; vjs-lite / vjs-lite.exe for Lite)
├── LICENSE.md
└── types/
    ├── index.d.ts
    ├── globals.d.ts
    ├── vael/*.d.ts
    └── node/*.d.ts
```

Place `vjs` (or `vjs-lite`) on your `PATH`, and copy `types/` into your project, or regenerate it anytime with `vjs types --out-dir ./types`. The `@neotales/types-vaeljs` npm package is not published yet.

## Symlink `argv[0]` Behavior

Both `vjs` and `vjs-lite` read their invoked binary name from `argv[0]` (stripping a trailing `.exe` on Windows). If you symlink `vjs` to another name on your `PATH`, `--help`, usage examples, and error prefixes adapt automatically:

```sh
ln -s /usr/local/bin/vjs /usr/local/bin/vael
vael --help
# Usage:
#   vael <file>                    run one module
#   ...
```

If `argv[0]` is empty or contains whitespace or control characters, the CLI falls back to `vjs` or `vjs-lite`.

## Building from Source

Building from source requires Rust **`1.100.0`** (pinned in `Cargo.toml` and `eng/size/toolchain`):

```sh
# Build the V8 runtime (default workspace)
cargo build --release --locked -p vaeljs --bin vjs

# Build the QuickJS Lite runtime (opt-in package; zero Tokio by default)
cargo build --release --locked -p vaeljs-lite --bin vjs-lite

# Optional: build vjs-lite with vael:db (SQLite) or all 5 SQL drivers
cargo build --release --locked -p vaeljs-lite --bin vjs-lite --features vael-db
cargo build --release --locked -p vaeljs-lite --bin vjs-lite --features vael-db-all

# Or install locally to ~/.cargo/bin
cargo install --locked --path vaeljs
cargo install --locked --path vaeljs-lite
```

The default `cargo build` builds only the V8 workspace crates so QuickJS (`rquickjs`) never enters the default dependency graph unless requested with `-p`. Prebuilt `vjs-lite` binaries keep `vael:db` disabled to preserve the zero-Tokio default footprint; enable `--features vael-db` or `--features vael-db-all` when building `vaeljs-lite` from source if you need SQL drivers in `vjs-lite`.
