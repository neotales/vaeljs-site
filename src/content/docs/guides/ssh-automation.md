---
title: "SSH Automation, Agents & SFTP (vael:ssh)"
description: Practical guide to vael:ssh — async-first and *Sync parity across vjs and native vjs-lite, mandatory host-key pinning, Unix/Windows OpenSSH ssh-agent & agentSocket, encrypted private keys, VAEL_SSH_BUSY concurrency, and native SFTP transfers.
---

[`vael:ssh`](/modules/vael-ssh/) provides async-first and synchronous SSH-2 command execution and native SFTP v3 (`conn.sftp`) across both **`vjs`** (V8) and native **`vjs-lite`** (QuickJS) without spawning a shell or reading implicit user config files (`~/.ssh/config` or `~/.ssh/known_hosts`).

:::note[Runtime Profiles (`vjs`, `vjs-lite` & `wasm32`)]
- **Both `vjs` (V8) and native `vjs-lite` (QuickJS):** Expose the full async-first surface (`connect`, `conn.exec`, `conn.close`, `conn.sftp.*`, `[Symbol.asyncDispose]()`) via worker pools (`HostReactor` on `vjs-lite`, zero Tokio) alongside `*Sync` counterparts (`connectSync`, `conn.execSync`, `conn.closeSync`, `conn.sftp.*Sync`, `[Symbol.dispose]()`).
- **`wasm32`:** `vael:ssh` requires native TCP/socket/agent I/O and is unavailable on `wasm32-unknown-unknown`.
:::

## 1. Mandatory Host-Key Pinning

`connect()` and `connectSync()` **never read `~/.ssh/known_hosts` or `~/.ssh/config`**. You must supply **exactly one** of:

- **`knownHosts`:** An in-memory string of `known_hosts` records (commonly loaded explicitly from a repository-pinned file using `readTextFile` from [`vael:fs`](/modules/vael-fs/)).
- **`hostKey`:** An explicit SSH-format Ed25519 host public-key blob as a `Uint8Array`.

Omitting both throws `VAEL_SSH_HOST_KEY_REQUIRED`, and providing both throws `TypeError`.

### Async-First (`vjs` & native `vjs-lite` with `await using`)

```ts
import { readTextFile } from "vael:fs";
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "app-01.internal",
  port: 22,
  username: "deploy",
  knownHosts: await readTextFile("./ops/ssh/known_hosts", { maxBytes: 65_536 }),
  agent: true,
});

const res = await conn.exec("uname -srm");
console.log("Exit status:", res.status);
```

### Synchronous (`*Sync` with `using`)

```ts
import { readTextFileSync } from "vael:fs";
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "app-01.internal",
  port: 22,
  username: "deploy",
  knownHosts: readTextFileSync("./ops/ssh/known_hosts", { maxBytes: 65_536 }),
  agent: true,
});

const res = conn.execSync("uname -srm");
console.log("Exit status:", res.status);

const up = conn.sftp.uploadSync("./dist/app.tar.gz", "/tmp/app.tar.gz", {
  overwrite: true,
});
console.log("Uploaded bytes:", up.bytesTransferred);
```

## 2. Authentication: SSH Agents (`agent` / `agentSocket`), Keys & `vael:age`

`connect()` / `connectSync()` require **exactly one** authentication method: SSH agent (`agent: true` and/or `agentSocket`), `privateKey` (with optional `passphrase`), or `password`.

### Unix `ssh-agent` & Windows OpenSSH Named Pipe (`agent` / `agentSocket`)

`vael:ssh` supports SSH agent authentication on both Unix and Windows:

- **Default agent discovery (`agent: true`):** Uses `$SSH_AUTH_SOCK` on Unix, or the Windows OpenSSH agent named pipe (`\\.\pipe\openssh-ssh-agent`) on Windows.
- **Explicit socket / pipe override (`agentSocket`):** Pass a Unix domain socket path or Windows named pipe (`max 4096 bytes`) to target a specific agent socket without mutating process environment variables (`agent: true` is optional when `agentSocket` is set; `agent: false` is rejected).
- **Verified before querying identities:** Host-key verification completes *before* `vael:ssh` contacts the agent and tries up to **16 identities** (and never forwards your local agent socket to the remote host).

```ts
import { readTextFile } from "vael:fs";
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "app-01.internal",
  username: "deploy",
  knownHosts: await readTextFile("./ops/ssh/known_hosts", { maxBytes: 65_536 }),
  // Explicit Unix socket or Windows named pipe (e.g. "\\\\.\\pipe\\openssh-ssh-agent")
  agent: true,
  agentSocket: "/run/user/1000/openssh_agent",
});
console.log((await conn.exec("id -un")).status);
```

### Private Key Files (`privateKey`) & `vael:age` Custody

For CI runners or dedicated deploy keys, read the key bytes explicitly with [`readFile`](/modules/vael-fs/#readfile) (`vael:fs`). In `vjs`, you can also store the private key encrypted with [`vael:age`](/modules/vael-age/) and decrypt it in memory right before dialing:

```ts
import { decrypt } from "vael:age";
import { readFile, readTextFile } from "vael:fs";
import { connect } from "vael:ssh";
import { env } from "node:process";

const ageIdentity = env.VAEL_AGE_IDENTITY;
if (!ageIdentity) {
  throw new Error("VAEL_AGE_IDENTITY is required");
}

const privateKey = decrypt(
  ageIdentity,
  await readFile("./ops/secrets/deploy_ed25519.age", { maxBytes: 65_536 }),
);

await using conn = await connect({
  host: "app-01.internal",
  username: "deploy",
  knownHosts: await readTextFile("./ops/ssh/known_hosts", { maxBytes: 65_536 }),
  privateKey,
});

console.log((await conn.exec("systemctl is-active myapp")).status);
```

## 3. Managing `SshConnection` Sessions, Concurrency & Disposal

- **Dispose explicitly with `await using` / `using` or `close()` / `closeSync()`:** Closing is idempotent and does not send a graceful SSH disconnect packet. Calling `close()`, `closeSync()`, or exiting an `await using` / `using` block **immediately aborts any in-flight operation** on that connection with `VAEL_SSH_CLOSED`. Subsequent calls also fail with `VAEL_SSH_CLOSED`.
- **Per-connection serialization (`VAEL_SSH_BUSY`):** A single `SshConnection` executes one operation at a time. Starting a concurrent operation on the same connection — either async+async or a `*Sync` call while an async operation is still in flight — fails closed with non-fatal **`VAEL_SSH_BUSY`** while keeping `conn.closed === false`.
- **Concurrent multi-host fan-out:** Independent `SshConnection` instances run concurrently on a dedicated bounded worker pool without stalling the JS event loop:

```ts
import { readTextFile } from "vael:fs";
import { connect } from "vael:ssh";
import { Buffer } from "node:buffer";

const knownHosts = await readTextFile("./ops/ssh/known_hosts", { maxBytes: 65_536 });
const hosts = ["app-01.internal", "app-02.internal", "app-03.internal"];

const results = await Promise.all(
  hosts.map(async (host) => {
    await using conn = await connect({
      host,
      username: "deploy",
      knownHosts,
      agent: true,
    });
    const res = await conn.exec("uname -n");
    return { host, status: res.status, out: Buffer.from(res.stdout).toString("utf8").trim() };
  }),
);
console.log(results);
```

- **Each `exec()` / `execSync()` opens a fresh non-interactive channel:** Shell state such as `cd /srv/app` or `export FOO=bar` does not persist across calls.
- **Explicit timeouts & bounds:** `connectTimeoutMs` defaults to `15_000` ms (`1..=120_000`), `execTimeoutMs` defaults to `30_000` ms (`1..=600_000`), and `sftpTimeoutMs` defaults to `60_000` ms (`1..=600_000`).
- **Command & output caps (`v0.0.0-alpha.16`+):** Commands are capped at `MAX_COMMAND_BYTES` (**64 KiB**). `exec()` and `execSync()` capture both `res.stdout` and `res.stderr` separately (up to `MAX_OUTPUT_BYTES` = **8 MiB** per stream, failing and closing the connection if either stream exceeds the cap) and provide `res.text()` and `res.stderrText()` UTF-8 helpers.

## 4. Native SFTP (`conn.sftp`)

`conn.sftp` exposes an SFTP v3 client scoped to the authenticated `SshConnection` — both async methods and `*Sync` counterparts are available in `vjs` and native `vjs-lite`:

| Async (`vjs` & `vjs-lite`) | Sync (`vjs` & `vjs-lite`) | Purpose & Options |
| --- | --- | --- |
| `conn.sftp.stat(remotePath)` | `conn.sftp.statSync(remotePath)` | Query metadata (`size`, `isFile`, `isDir`, `isSymlink`, `permissions`, `uid`, `gid`, `atime`, `mtime`), following symlinks. |
| `conn.sftp.readDir(remotePath, opts?)` | `conn.sftp.readDirSync(remotePath, opts?)` | List entries (`name`, `longName`, `stat`), excluding `.` and `..` (`maxEntries` default `100_000`). |
| `conn.sftp.mkdir(remotePath, opts?)` | `conn.sftp.mkdirSync(remotePath, opts?)` | Create a remote directory with optional POSIX `mode` (`0..=0o7777`). |
| `conn.sftp.remove(remotePath)` | `conn.sftp.removeSync(remotePath)` | Remove a remote file or symlink. |
| `conn.sftp.rmdir(remotePath)` | `conn.sftp.rmdirSync(remotePath)` | Remove an empty remote directory. |
| `conn.sftp.upload(localPath, remotePath, opts?)` | `conn.sftp.uploadSync(localPath, remotePath, opts?)` | Stream local file (`maxBytes` default `64 MiB`, max `512 MiB`; `overwrite` default `true`; `mode`; `followSymlinks` default `false`). Returns `{ bytesTransferred }`. |
| `conn.sftp.download(remotePath, localPath, opts?)` | `conn.sftp.downloadSync(remotePath, localPath, opts?)` | Stream remote file to a temp file and atomically commit to `localPath` (`maxBytes` default `64 MiB`, max `512 MiB`; `overwrite` default `true`). Returns `{ bytesTransferred }`. |
| `conn.sftp.readFile(remotePath, opts?)` / `readTextFile` | `conn.sftp.readFileSync` / `readTextFileSync` | Bounded in-memory remote file reads (`maxBytes` default/max `64 MiB`; strict UTF-8 `VAEL_SSH_INVALID_UTF8` for text helpers; `v0.0.0-alpha.16`+). |
| `conn.sftp.writeFile(remotePath, bytes, opts?)` / `writeTextFile` | `conn.sftp.writeFileSync` / `writeTextFileSync` | Bounded in-memory remote file writes (`maxBytes` default/max `64 MiB`, `overwrite` default `true`, optional `mode`; `v0.0.0-alpha.16`+). |

Pre-flight validation errors, `"VAEL_SSH_BUSY"`, and SFTP protocol status errors (`"VAEL_SSH_SFTP"`) leave `conn` open; fatal transport, session, or `sftpTimeoutMs` errors close `conn`.

```ts
import { readTextFile } from "vael:fs";
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "app-01.internal",
  username: "deploy",
  knownHosts: await readTextFile("./ops/ssh/known_hosts", { maxBytes: 65_536 }),
  agent: true,
  sftpTimeoutMs: 120_000,
});

// Ensure remote release directory exists
const releaseDir = "/srv/app/releases/2026-11-29";
try {
  await conn.sftp.stat(releaseDir);
} catch {
  await conn.sftp.mkdir(releaseDir, { mode: 0o755 });
}

// Stream upload with explicit byte bound & mode
const up = await conn.sftp.upload("./dist/server.tar.gz", `${releaseDir}/server.tar.gz`, {
  overwrite: true,
  mode: 0o644,
  maxBytes: 128 * 1024 * 1024,
});
console.log("Uploaded bytes:", up.bytesTransferred);

// List remote directory entries
for (const entry of await conn.sftp.readDir(releaseDir, { maxEntries: 100 })) {
  console.log(entry.name, entry.stat.size, entry.stat.isFile);
}

// Atomic streaming download
const dl = await conn.sftp.download(`${releaseDir}/server.tar.gz`, "./tmp/server.tar.gz", {
  overwrite: true,
});
console.log("Downloaded bytes:", dl.bytesTransferred);
```

See the full [`vael:ssh` API Reference](/modules/vael-ssh/) for all `SshErrorCode` values and options.
