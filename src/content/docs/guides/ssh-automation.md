---
title: "SSH Automation, Agents & File Transfer"
description: How to use vael:ssh securely with pinned host keys, ssh-agent or encrypted private keys, persistent connections, and clean file upload/download patterns.
---

[`vael:ssh`](/modules/vael-ssh/) provides synchronous SSH-2 command execution across both **`vjs`** and **`vjs-lite`** without spawning a shell or reading implicit user config files. Every connection enforces explicit host-key pinning, bounded payloads, and deterministic timeouts.

:::note[Native SFTP & Explicit Agent Sockets Planned]
Native SFTP (`upload()`, `download()`, `stat()`, `readDir()`, `mkdir()`, `remove()`), explicit `agentSocket` overrides, and Windows OpenSSH named-pipe agent support are tracked in [Proposed Modules & API Contracts (`vael:ssh` v2)](/roadmap/proposed-modules/#vaelssh-v2). Until then, the patterns below work reliably in both `vjs` and `vjs-lite` today.
:::

## Mandatory Host-Key Pinning

`connect()` **never reads `~/.ssh/known_hosts` or `~/.ssh/config`**. Implicit trust-on-first-use or ambient user config files break reproducibility across CI runners, containers, and service accounts. Instead, you must supply **exactly one** of:

- **`knownHosts`:** An in-memory string of `known_hosts` records (commonly loaded explicitly from a repository-pinned file using `readTextFile` from [`vael:fs`](/modules/vael-fs/)).
- **`hostKey`:** An explicit SSH-format Ed25519 host public-key blob as a `Uint8Array`.

Omitting both throws `VAEL_SSH_HOST_KEY_REQUIRED`, and providing both throws `TypeError`.

```ts
import { readTextFile } from "vael:fs";
import { connect } from "vael:ssh";

// Explicitly load a project-pinned known_hosts file (max 64 KiB)
const pinnedHosts = readTextFile("./ops/ssh/known_hosts", { maxBytes: 65_536 });

const conn = connect({
  host: "app-01.internal",
  port: 22,
  username: "deploy",
  knownHosts: pinnedHosts,
  agent: true,
});

try {
  const res = conn.exec("uname -srm");
  console.log("Exit status:", res.status);
} finally {
  conn.close();
}
```

## Authentication: `ssh-agent`, Private Keys, and `vael:age`

`connect()` requires **exactly one** authentication method: `agent: true`, `privateKey` (with optional `passphrase`), or `password`.

### 1. Unix `ssh-agent` (`agent: true`)

Passing `agent: true` connects to the Unix domain socket at `SSH_AUTH_SOCK`:

- **Verified after host-key pinning:** `vael:ssh` completes and verifies the server host key *before* querying `ssh-agent` or offering identities.
- **Bounded identity sweep:** Tries up to **16 identities** from the agent.
- **No agent forwarding:** `vael:ssh` never forwards your local agent socket to the remote host.
- **Unix only:** On Windows or when `SSH_AUTH_SOCK` is unset, `agent: true` fails with `VAEL_SSH_AGENT`.

### 2. Custom Key Files, CI, and Windows (`privateKey`)

When running in CI, on Windows, or with dedicated deploy keys outside an agent, read the key bytes explicitly with [`readFile`](/modules/vael-fs/#readfile) (`vael:fs`) and pass `privateKey`:

```ts
import { readFile, readTextFile } from "vael:fs";
import { connect } from "vael:ssh";
import { env } from "node:process";

const conn = connect({
  host: "app-01.internal",
  username: "deploy",
  knownHosts: readTextFile("./ops/ssh/known_hosts", { maxBytes: 65_536 }),
  // Supports unencrypted PKCS#8 DER/PEM or OpenSSH (openssh-key-v1 / PEM) bytes
  privateKey: readFile(env.DEPLOY_KEY_PATH ?? "./ops/ssh/deploy_ed25519", {
    maxBytes: 65_536,
  }),
  passphrase: env.DEPLOY_KEY_PASSPHRASE,
});

try {
  console.log(conn.exec("id").status);
} finally {
  conn.close();
}
```

### 3. Age-Encrypted Key Custody (`vael:age`, `vjs` only)

In `vjs`, you can keep deploy private keys encrypted at rest in version control using [`vael:age`](/modules/vael-age/) and decrypt them in memory right before dialing:

```ts
import { decrypt } from "vael:age";
import { readFile, readTextFile } from "vael:fs";
import { connect } from "vael:ssh";
import { env } from "node:process";

const ageIdentity = env.VAEL_AGE_IDENTITY;
if (!ageIdentity) {
  throw new Error("VAEL_AGE_IDENTITY is required");
}

const encryptedKey = readFile("./ops/secrets/deploy_ed25519.age", {
  maxBytes: 65_536,
});
const privateKey = decrypt(ageIdentity, encryptedKey);

const conn = connect({
  host: "app-01.internal",
  username: "deploy",
  knownHosts: readTextFile("./ops/ssh/known_hosts", { maxBytes: 65_536 }),
  privateKey,
});

try {
  console.log(conn.exec("systemctl is-active myapp").status);
} finally {
  conn.close();
}
```

## Managing `SshConnection` Sessions Correctly

An `SshConnection` holds one authenticated SSH transport session:

- **Always close in `finally`:** Wrap every session in `try { ... } finally { conn.close(); }`. `close()` is idempotent; subsequent `exec()` calls throw `VAEL_SSH_CLOSED`.
- **Reuse one connection across commands:** Performing TCP + SSH handshake + authentication once and calling `conn.exec(...)` multiple times avoids repeated key-exchange overhead.
- **Each `exec()` opens a fresh non-interactive channel:** Shell state such as `cd /srv/app` or `export FOO=bar` **does not persist** from one `conn.exec(...)` call to the next. Pass full paths or combine dependent steps inside one command (`cd /srv/app && ./migrate.sh`).
- **Configure timeouts explicitly:** `connectTimeoutMs` defaults to `15_000` ms (`1..=120_000`) and `execTimeoutMs` defaults to `30_000` ms (`1..=600_000`). Fatal transport, timeout, or output-limit errors close the connection automatically; pre-flight argument errors leave it open.
- **Respect payload caps and exit status:** Commands are capped at `MAX_COMMAND_BYTES` (**64 KiB**) and captured stdout at `MAX_OUTPUT_BYTES` (**8 MiB**). Remote `stderr` is discarded by the session channel, so check `res.status !== 0` explicitly (or redirect `2>&1` inside a remote command when diagnostics are needed).

```ts
import { Buffer } from "node:buffer";
import { readTextFile } from "vael:fs";
import { connect, MAX_OUTPUT_BYTES } from "vael:ssh";

const conn = connect({
  host: "app-01.internal",
  username: "deploy",
  knownHosts: readTextFile("./ops/ssh/known_hosts", { maxBytes: 65_536 }),
  agent: true,
  connectTimeoutMs: 10_000,
  execTimeoutMs: 60_000,
});

function runChecked(command: string): string {
  const res = conn.exec(command);
  if (res.status !== 0) {
    throw new Error(`Remote command exited ${res.status}: ${command}`);
  }
  if (res.stdout.byteLength >= MAX_OUTPUT_BYTES) {
    throw new Error("Remote output reached 8 MiB MAX_OUTPUT_BYTES cap");
  }
  return Buffer.from(res.stdout).toString("utf8");
}

try {
  const release = runChecked("cat /etc/os-release");
  const disk = runChecked("df -h /srv/app");
  console.log(release.trim(), "\n", disk.trim());
} finally {
  conn.close();
}
```

## Uploading & Downloading Files Cleanly Today

Until native SFTP ships in [`vael:ssh` v2](/roadmap/proposed-modules/#vaelssh-v2), choose between two clean patterns depending on artifact size.

### Pattern A: Small Configs & Artifacts (`<=` a few MiB, zero external binaries)

Use `conn.exec(...)` + [`Buffer`](/modules/node-buffer/) (`node:buffer`) + [`writeFileAtomic`](/modules/vael-fs/#writefileatomic) (`vael:fs`) + SHA-256 verification via [`createHash`](/modules/vael-crypto/#createhash) (`vael:crypto`). This runs purely inside `vjs` and `vjs-lite` with no `scp` binary required.

> **Important:** Stay well under `MAX_OUTPUT_BYTES` (8 MiB) for downloads and `MAX_COMMAND_BYTES` (64 KiB) per command when uploading base64 payloads inline.

```ts
import { Buffer } from "node:buffer";
import { createHash } from "vael:crypto";
import { readFile, readTextFile, writeFileAtomic } from "vael:fs";
import { connect } from "vael:ssh";

function shQuote(value: string): string {
  return `'${value.replaceAll("'", `'\\''`)}'`;
}

const conn = connect({
  host: "app-01.internal",
  username: "deploy",
  knownHosts: readTextFile("./ops/ssh/known_hosts", { maxBytes: 65_536 }),
  agent: true,
});

try {
  // 1. Download a remote config and verify its SHA-256 digest before atomic write
  const remotePath = "/etc/myapp/config.json";
  const digestRes = conn.exec(`sha256sum ${shQuote(remotePath)}`);
  if (digestRes.status !== 0) {
    throw new Error(`Failed to hash remote file (${digestRes.status})`);
  }
  const expectedSha = Buffer.from(digestRes.stdout)
    .toString("utf8")
    .trim()
    .split(/\s+/)[0];

  const catRes = conn.exec(`cat ${shQuote(remotePath)}`);
  if (catRes.status !== 0) {
    throw new Error(`Failed to read remote file (${catRes.status})`);
  }
  const actualSha = createHash("sha256").update(catRes.stdout).digest("hex");
  if (actualSha !== expectedSha) {
    throw new Error(`SHA-256 mismatch: expected ${expectedSha}, got ${actualSha}`);
  }
  writeFileAtomic("./downloaded-config.json", catRes.stdout, {
    sync: true,
    overwrite: true,
  });

  // 2. Upload a small local file via base64 + remote sha256sum verification
  const localBytes = readFile("./nginx.conf", { maxBytes: 32_768 });
  const localSha = createHash("sha256").update(localBytes).digest("hex");
  const b64 = Buffer.from(localBytes).toString("base64");
  const target = "/etc/nginx/conf.d/myapp.conf";

  const uploadCmd = [
    `printf '%s' ${shQuote(b64)} | base64 -d > ${shQuote(target + ".tmp")}`,
    `printf '%s  %s\\n' ${shQuote(localSha)} ${shQuote(target + ".tmp")} | sha256sum -c -`,
    `mv -f ${shQuote(target + ".tmp")} ${shQuote(target)}`,
  ].join(" && ");

  const upRes = conn.exec(uploadCmd);
  if (upRes.status !== 0) {
    throw new Error(`Upload failed with status ${upRes.status}`);
  }
} finally {
  conn.close();
}
```

### Pattern B: Large Files & Directories (System `scp` / `sftp` without a Shell)

For release tarballs, database backups, or directory trees exceeding `MAX_COMMAND_BYTES` / `MAX_OUTPUT_BYTES`, invoke system `scp` or `sftp` via [`execFileSync`](/modules/node-child-process/#execfilesync) (`node:child_process`). Because `execFileSync` executes `scp` directly from an argv array with no shell, filenames cannot trigger shell injection, and passing explicit `-o` flags preserves strict host-key pinning:

```ts
import { execFileSync } from "node:child_process";

const knownHostsPath = "./ops/ssh/known_hosts";

// Upload a directory recursively with pinned known_hosts and strict host checking
execFileSync(
  "scp",
  [
    "-r",
    "-P",
    "22",
    "-o",
    `UserKnownHostsFile=${knownHostsPath}`,
    "-o",
    "GlobalKnownHostsFile=/dev/null",
    "-o",
    "StrictHostKeyChecking=yes",
    "-o",
    "BatchMode=yes",
    "./dist/",
    "deploy@app-01.internal:/srv/app/releases/2026-11-26/",
  ],
  { encoding: "utf8", timeout: 120_000 },
);
```

Set `GlobalKnownHostsFile=/dev/null` and `UserKnownHostsFile=<pinned path>` together with `StrictHostKeyChecking=yes` so `scp` uses the same explicit trust anchor as `vael:ssh` and fails closed on unknown or changed host keys.
