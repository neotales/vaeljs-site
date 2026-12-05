---
title: "vael:ssh"
description: "Async-first and synchronous SSH command execution and native SFTP (`conn.sftp.*`) with mandatory host-key verification."
---

Async-first and synchronous SSH command execution and native SFTP
(`conn.sftp.*`) with mandatory host-key verification.

Available in `vjs` (`vaeljs`) with both async worker-pool methods (`connect`,
`conn.exec`, `conn.close`, `conn.sftp.*`, `[Symbol.asyncDispose]()`) and
`*Sync` counterparts (`connectSync`, `conn.execSync`, `conn.closeSync`,
`conn.sftp.*Sync`, `[Symbol.dispose]()`). In `vjs-lite` (`vaeljs-lite`),
only the strict synchronous subset (`connectSync`, `execSync`, `closeSync`,
`[Symbol.dispose]()`, `conn.sftp.*Sync`, and constants) is exposed.

Enforces explicit host-key pinning via `hostKey` or in-memory `knownHosts`,
supports password, in-memory private-key, and explicit SSH agent
authentication (including `agentSocket` for Unix sockets and Windows OpenSSH
named pipes such as `\\.\pipe\openssh-ssh-agent`), and never reads user
`~/.ssh/` configuration or identity files.

Operations serialize per connection: concurrent calls on the same
`SshConnection` (both async+async and `*Sync`-during-async) fail closed with
`"VAEL_SSH_BUSY"` while keeping `conn.closed === false`. Independent
connections run concurrently (for example via `Promise.all`) on a dedicated
bounded blocking pool in `vjs`. Calling `close()`, `closeSync()`, or exiting
an `await using` / `using` block aborts any in-flight operation on that
connection immediately with `"VAEL_SSH_CLOSED"`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:ssh"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-ssh</code> (default) in <code>vaeljs-lite-core</code> (backed by <code>vaeljs-std/ssh</code>)</div>
  <div class="vael-api-note">Async worker-pool APIs (<code>connect</code>, <code>SshConnection.exec</code>, <code>SshConnection.close</code>, <code>[Symbol.asyncDispose]</code>, and async <code>conn.sftp.*</code>) are V8-only (<code>vjs</code>). <code>vjs-lite</code> exposes the synchronous subset only (<code>connectSync</code>, <code>execSync</code>, <code>closeSync</code>, <code>[Symbol.dispose]</code>, <code>conn.sftp.*Sync</code>, and constants).</div>
</div>

## Example

```ts
// vjs (V8): async-first with await using
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "127.0.0.1",
  port: 2222,
  username: "deploy",
  knownHosts: "[127.0.0.1]:2222 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
const res = await conn.exec("uname -a");
console.log(res.status, res.stdout.byteLength);
const entries = await conn.sftp.readDir("/tmp");
console.log(entries.length);
```

```ts
// vjs & vjs-lite: synchronous subset with using
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "127.0.0.1",
  port: 2222,
  username: "deploy",
  knownHosts: "[127.0.0.1]:2222 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
const res = conn.execSync("uname -a");
console.log(res.status, res.stdout.byteLength);
const entries = conn.sftp.readDirSync("/tmp");
console.log(entries.length);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#connect"><div class="vael-api-toc-name"><code>connect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.4</span></span></div><div class="vael-api-toc-desc">Asynchronously dial, verify host identity, authenticate, and return an <code>SshConnection</code> without blocking the V8 event loop.</div></a>
<a class="vael-api-toc-item" href="#connectsync"><div class="vael-api-toc-name"><code>connectSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.4</span></span></div><div class="vael-api-toc-desc">Synchronously dial, verify host identity, authenticate, and return an <code>SshConnection</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sshexecresult"><div class="vael-api-toc-name"><code>SshExecResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Result returned by <code>SshConnection.exec(command)</code> and <code>SshConnection.execSync(command)</code>.</div></a>
<a class="vael-api-toc-item" href="#sftpstat"><div class="vael-api-toc-name"><code>SftpStat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Remote file or directory metadata returned by <code>SshSftp.stat</code> / <code>statSync</code> and <code>SshSftp.readDir</code> / <code>readDirSync</code>.</div></a>
<a class="vael-api-toc-item" href="#sftpdirentry"><div class="vael-api-toc-name"><code>SftpDirEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">One directory entry returned by <code>SshSftp.readDir</code> and <code>SshSftp.readDirSync</code>.</div></a>
<a class="vael-api-toc-item" href="#sftpreaddiroptions"><div class="vael-api-toc-name"><code>SftpReadDirOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>SshSftp.readDir</code> and <code>SshSftp.readDirSync</code>.</div></a>
<a class="vael-api-toc-item" href="#sftpmkdiroptions"><div class="vael-api-toc-name"><code>SftpMkdirOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>SshSftp.mkdir</code> and <code>SshSftp.mkdirSync</code>.</div></a>
<a class="vael-api-toc-item" href="#sftpuploadoptions"><div class="vael-api-toc-name"><code>SftpUploadOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>SshSftp.upload</code> and <code>SshSftp.uploadSync</code>.</div></a>
<a class="vael-api-toc-item" href="#sftpdownloadoptions"><div class="vael-api-toc-name"><code>SftpDownloadOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>SshSftp.download</code> and <code>SshSftp.downloadSync</code>.</div></a>
<a class="vael-api-toc-item" href="#sftptransferresult"><div class="vael-api-toc-name"><code>SftpTransferResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Summary returned by <code>SshSftp.upload</code>, <code>uploadSync</code>, <code>download</code>, and <code>downloadSync</code>.</div></a>
<a class="vael-api-toc-item" href="#sshsftp"><div class="vael-api-toc-name"><code>SshSftp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">SFTP v3 client scoped to an authenticated <code>SshConnection</code> (async + <code>*Sync</code> on <code>vjs</code>; <code>*Sync</code> only on <code>vjs-lite</code>).</div></a>
<a class="vael-api-toc-item" href="#sshconnection"><div class="vael-api-toc-name"><code>SshConnection</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Authenticated SSH command-execution and SFTP connection returned by <code>connect(options)</code> or <code>connectSync(options)</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#ssherrorcode"><div class="vael-api-toc-name"><code>SshErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error codes reported on <code>SshError.code</code> (<code>name = &quot;SshError&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#sshhosttrustoptions"><div class="vael-api-toc-name"><code>SshHostTrustOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Mandatory host-trust pin: supply <strong>exactly one</strong> of <code>hostKey</code> or <code>knownHosts</code>.</div></a>
<a class="vael-api-toc-item" href="#sshauthoptions"><div class="vael-api-toc-name"><code>SshAuthOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Authentication method: supply <strong>exactly one</strong> of <code>password</code>, <code>privateKey</code>, or SSH agent (<code>agent: true</code> and/or <code>agentSocket</code>).</div></a>
<a class="vael-api-toc-item" href="#sshconnectoptions"><div class="vael-api-toc-name"><code>SshConnectOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>connect(options)</code> and <code>connectSync(options)</code>. Unknown keys throw <code>TypeError</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#max_command_bytes"><div class="vael-api-toc-name"><code>MAX_COMMAND_BYTES</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Maximum command byte length accepted by <code>SshConnection.exec</code> and <code>SshConnection.execSync</code> (64 KiB).</div></a>
<a class="vael-api-toc-item" href="#max_output_bytes"><div class="vael-api-toc-name"><code>MAX_OUTPUT_BYTES</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Maximum captured stdout byte length returned by <code>SshConnection.exec</code> and <code>SshConnection.execSync</code> (8 MiB).</div></a>
<a class="vael-api-toc-item" href="#default_connect_timeout_ms"><div class="vael-api-toc-name"><code>DEFAULT_CONNECT_TIMEOUT_MS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default TCP/handshake connect timeout in milliseconds (<code>15_000</code>).</div></a>
<a class="vael-api-toc-item" href="#default_exec_timeout_ms"><div class="vael-api-toc-name"><code>DEFAULT_EXEC_TIMEOUT_MS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default per-command execution timeout in milliseconds (<code>30_000</code>).</div></a>
</div></div>
</div>

## Functions

### connect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connect(options: <a class="vael-type-link" href="#sshconnectoptions">SshConnectOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sshconnection">SshConnection</a>&gt;;</code></pre>

Asynchronously dial, verify host identity, authenticate, and return an
`SshConnection` without blocking the V8 event loop.

Available in `vjs` (`vaeljs`) only; use `connectSync` in `vjs-lite`. Never
reads `ssh_config`, identity files, or `~/.ssh/known_hosts`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sshconnectoptions">SshConnectOptions</a></code></td><td>Connection, mandatory host-trust, and authentication options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sshconnection">SshConnection</a>&gt;</code> — Promise resolving to an authenticated <code>SshConnection</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid options or unknown option keys.</li><li><code>RangeError</code> — on out-of-range port or timeout values.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code: SshErrorCode</code>.</li></ul></div>

```ts
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "10.0.0.5",
  username: "ops",
  hostKey: new Uint8Array(32),
  privateKey: new Uint8Array(64),
});
```

### connectSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connectSync(options: <a class="vael-type-link" href="#sshconnectoptions">SshConnectOptions</a>): <a class="vael-type-link" href="#sshconnection">SshConnection</a>;</code></pre>

Synchronously dial, verify host identity, authenticate, and return an
`SshConnection`.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`). Never reads
`ssh_config`, identity files, or `~/.ssh/known_hosts`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sshconnectoptions">SshConnectOptions</a></code></td><td>Connection, mandatory host-trust, and authentication options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sshconnection">SshConnection</a></code> — Authenticated <code>SshConnection</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid options or unknown option keys.</li><li><code>RangeError</code> — on out-of-range port or timeout values.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code: SshErrorCode</code>.</li></ul></div>

```ts
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "10.0.0.5",
  username: "ops",
  hostKey: new Uint8Array(32),
  privateKey: new Uint8Array(64),
});
```

## Interfaces

### SshExecResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SshExecResult {
  stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  status: <span class="vael-tok-kw">number</span>;
}</code></pre>

Result returned by `SshConnection.exec(command)` and `SshConnection.execSync(command)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>stdout</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Captured remote stdout bytes (at most <code>MAX_OUTPUT_BYTES</code>). Remote stderr is discarded.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>status</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Remote exit status code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### SftpStat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SftpStat {
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> isFile: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> isDir: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> isSymlink: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> permissions: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> uid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> gid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> atime: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> mtime: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Remote file or directory metadata returned by `SshSftp.stat` / `statSync` and
`SshSftp.readDir` / `readDirSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>File size in bytes (<code>0</code> when omitted by the server).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>isFile</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether POSIX mode bits indicate a regular file.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>isDir</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether POSIX mode bits indicate a directory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>isSymlink</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether POSIX mode bits indicate a symbolic link.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>permissions</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Raw POSIX <code>st_mode</code> permissions word when provided by the server, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>uid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Owning user ID when provided by the server, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>gid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Owning group ID when provided by the server, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>atime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Last access timestamp (Unix seconds) when provided by the server, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mtime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Last modification timestamp (Unix seconds) when provided by the server, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SftpDirEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SftpDirEntry {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> longName: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> stat: <a class="vael-type-link" href="#sftpstat">SftpStat</a>;
}</code></pre>

One directory entry returned by `SshSftp.readDir` and `SshSftp.readDirSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Entry name (excluding <code>&quot;.&quot;</code> and <code>&quot;..&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>longName</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Long listing string supplied by the SFTP server.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stat</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpstat">SftpStat</a></code></td><td>Entry metadata attributes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SftpReadDirOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SftpReadDirOptions {
  maxEntries?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `SshSftp.readDir` and `SshSftp.readDirSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxEntries</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of directory entries to return (<code>1..=100_000</code>, default <code>100_000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SftpMkdirOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SftpMkdirOptions {
  mode?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `SshSftp.mkdir` and `SshSftp.mkdirSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>POSIX permission bits (<code>0..=0o7777</code>) applied to the new directory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SftpUploadOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SftpUploadOptions {
  maxBytes?: <span class="vael-tok-kw">number</span>;
  overwrite?: <span class="vael-tok-kw">boolean</span>;
  mode?: <span class="vael-tok-kw">number</span>;
  followSymlinks?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `SshSftp.upload` and `SshSftp.uploadSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum bytes allowed to transfer (<code>1..=536_870_912</code>, default <code>67_108_864</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>overwrite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether an existing remote file may be overwritten (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional POSIX permission bits (<code>0..=0o7777</code>) applied to the remote file.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>followSymlinks</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether symbolic links are followed on the local source path (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SftpDownloadOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SftpDownloadOptions {
  maxBytes?: <span class="vael-tok-kw">number</span>;
  overwrite?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `SshSftp.download` and `SshSftp.downloadSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum bytes allowed to transfer (<code>1..=536_870_912</code>, default <code>67_108_864</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>overwrite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether an existing local destination file may be overwritten (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SftpTransferResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SftpTransferResult {
  <span class="vael-tok-kw">readonly</span> bytesTransferred: <span class="vael-tok-kw">number</span>;
}</code></pre>

Summary returned by `SshSftp.upload`, `SshSftp.uploadSync`,
`SshSftp.download`, and `SshSftp.downloadSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bytesTransferred</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total number of payload bytes transferred.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SshSftp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SshSftp {
  stat(remotePath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftpstat">SftpStat</a>&gt;;
  statSync(remotePath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#sftpstat">SftpStat</a>;
  readDir(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpreaddiroptions">SftpReadDirOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#sftpdirentry">SftpDirEntry</a>[]&gt;;
  readDirSync(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpreaddiroptions">SftpReadDirOptions</a>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#sftpdirentry">SftpDirEntry</a>[];
  mkdir(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpmkdiroptions">SftpMkdirOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  mkdirSync(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpmkdiroptions">SftpMkdirOptions</a>): <span class="vael-tok-kw">void</span>;
  remove(remotePath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  removeSync(remotePath: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  rmdir(remotePath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  rmdirSync(remotePath: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  upload(
    localPath: <span class="vael-tok-kw">string</span>,
    remotePath: <span class="vael-tok-kw">string</span>,
    options?: <a class="vael-type-link" href="#sftpuploadoptions">SftpUploadOptions</a>,
  ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>&gt;;
  uploadSync(
    localPath: <span class="vael-tok-kw">string</span>,
    remotePath: <span class="vael-tok-kw">string</span>,
    options?: <a class="vael-type-link" href="#sftpuploadoptions">SftpUploadOptions</a>,
  ): <a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>;
  download(
    remotePath: <span class="vael-tok-kw">string</span>,
    localPath: <span class="vael-tok-kw">string</span>,
    options?: <a class="vael-type-link" href="#sftpdownloadoptions">SftpDownloadOptions</a>,
  ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>&gt;;
  downloadSync(
    remotePath: <span class="vael-tok-kw">string</span>,
    localPath: <span class="vael-tok-kw">string</span>,
    options?: <a class="vael-type-link" href="#sftpdownloadoptions">SftpDownloadOptions</a>,
  ): <a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>;
}</code></pre>

SFTP v3 client scoped to an authenticated `SshConnection`, providing async
worker-pool methods and `*Sync` counterparts in `vjs` (and `*Sync` methods
only in `vjs-lite`).

Pre-flight validation errors, `"VAEL_SSH_BUSY"`, and SFTP protocol status
errors (`"VAEL_SSH_SFTP"`) leave the parent `SshConnection` open. Fatal
transport, session, or `sftpTimeoutMs` deadline errors close the connection.

<div class="vael-api-sublabel">Methods</div>

#### SshSftp.stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code>stat(remotePath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftpstat">SftpStat</a>&gt;;</code></pre>

Asynchronously query metadata (following symbolic links) for a remote path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote file or directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftpstat">SftpStat</a>&gt;</code> — Promise resolving to remote metadata attributes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument count or non-string <code>remotePath</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

#### SshSftp.statSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code>statSync(remotePath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#sftpstat">SftpStat</a>;</code></pre>

Synchronously query metadata (following symbolic links) for a remote path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote file or directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sftpstat">SftpStat</a></code> — Remote metadata attributes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument count or non-string <code>remotePath</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

#### SshSftp.readDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code>readDir(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpreaddiroptions">SftpReadDirOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#sftpdirentry">SftpDirEntry</a>[]&gt;;</code></pre>

Asynchronously list directory entries at `remotePath` (excluding `"."` and `".."`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpreaddiroptions">SftpReadDirOptions</a></code></td><td>Optional directory listing limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#sftpdirentry">SftpDirEntry</a>[]&gt;</code> — Promise resolving to directory entries and their metadata.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unknown option keys.</li><li><code>RangeError</code> — on out-of-range <code>maxEntries</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

#### SshSftp.readDirSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code>readDirSync(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpreaddiroptions">SftpReadDirOptions</a>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#sftpdirentry">SftpDirEntry</a>[];</code></pre>

Synchronously list directory entries at `remotePath` (excluding `"."` and `".."`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpreaddiroptions">SftpReadDirOptions</a></code></td><td>Optional directory listing limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#sftpdirentry">SftpDirEntry</a>[]</code> — Array of directory entries and their metadata.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unknown option keys.</li><li><code>RangeError</code> — on out-of-range <code>maxEntries</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

#### SshSftp.mkdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code>mkdir(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpmkdiroptions">SftpMkdirOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously create a remote directory at `remotePath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpmkdiroptions">SftpMkdirOptions</a></code></td><td>Optional POSIX directory permissions.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unknown option keys.</li><li><code>RangeError</code> — on out-of-range <code>mode</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

#### SshSftp.mkdirSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code>mkdirSync(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpmkdiroptions">SftpMkdirOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously create a remote directory at `remotePath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpmkdiroptions">SftpMkdirOptions</a></code></td><td>Optional POSIX directory permissions.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unknown option keys.</li><li><code>RangeError</code> — on out-of-range <code>mode</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

#### SshSftp.remove

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code>remove(remotePath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously remove a remote file or symbolic link at `remotePath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote file or symlink path (non-empty, max 4096 bytes, no NUL bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument count or non-string <code>remotePath</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

#### SshSftp.removeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code>removeSync(remotePath: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously remove a remote file or symbolic link at `remotePath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote file or symlink path (non-empty, max 4096 bytes, no NUL bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument count or non-string <code>remotePath</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

#### SshSftp.rmdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code>rmdir(remotePath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously remove an empty remote directory at `remotePath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument count or non-string <code>remotePath</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

#### SshSftp.rmdirSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code>rmdirSync(remotePath: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously remove an empty remote directory at `remotePath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument count or non-string <code>remotePath</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

#### SshSftp.upload

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code>upload(
  localPath: <span class="vael-tok-kw">string</span>,
  remotePath: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#sftpuploadoptions">SftpUploadOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>&gt;;</code></pre>

Asynchronously upload a local file to `remotePath` over SFTP.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>localPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local source file path.</td></tr><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote destination file path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpuploadoptions">SftpUploadOptions</a></code></td><td>Optional transfer size, overwrite, mode, and symlink settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>&gt;</code> — Promise resolving to transfer summary containing <code>bytesTransferred</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unknown option keys.</li><li><code>RangeError</code> — on out-of-range <code>maxBytes</code> or <code>mode</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

#### SshSftp.uploadSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code>uploadSync(
  localPath: <span class="vael-tok-kw">string</span>,
  remotePath: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#sftpuploadoptions">SftpUploadOptions</a>,
): <a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>;</code></pre>

Synchronously upload a local file to `remotePath` over SFTP.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>localPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local source file path.</td></tr><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote destination file path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpuploadoptions">SftpUploadOptions</a></code></td><td>Optional transfer size, overwrite, mode, and symlink settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a></code> — Transfer summary containing <code>bytesTransferred</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unknown option keys.</li><li><code>RangeError</code> — on out-of-range <code>maxBytes</code> or <code>mode</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

#### SshSftp.download

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code>download(
  remotePath: <span class="vael-tok-kw">string</span>,
  localPath: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#sftpdownloadoptions">SftpDownloadOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>&gt;;</code></pre>

Asynchronously download a remote file at `remotePath` to `localPath` over SFTP.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote source file path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>localPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local destination file path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpdownloadoptions">SftpDownloadOptions</a></code></td><td>Optional transfer size and overwrite settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>&gt;</code> — Promise resolving to transfer summary containing <code>bytesTransferred</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unknown option keys.</li><li><code>RangeError</code> — on out-of-range <code>maxBytes</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

#### SshSftp.downloadSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code>downloadSync(
  remotePath: <span class="vael-tok-kw">string</span>,
  localPath: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#sftpdownloadoptions">SftpDownloadOptions</a>,
): <a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>;</code></pre>

Synchronously download a remote file at `remotePath` to `localPath` over SFTP.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote source file path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>localPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local destination file path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpdownloadoptions">SftpDownloadOptions</a></code></td><td>Optional transfer size and overwrite settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a></code> — Transfer summary containing <code>bytesTransferred</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unknown option keys.</li><li><code>RangeError</code> — on out-of-range <code>maxBytes</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

### SshConnection

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SshConnection {
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> sftp: <a class="vael-type-link" href="#sshsftp">SshSftp</a>;
  exec(command: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sshexecresult">SshExecResult</a>&gt;;
  execSync(command: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#sshexecresult">SshExecResult</a>;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  closeSync(): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Authenticated SSH command-execution and SFTP connection returned by
`connect(options)` or `connectSync(options)`. In `vjs-lite`, only `closed`,
`sftp` (`*Sync` methods), `execSync`, `closeSync`, and `[Symbol.dispose]` are
present.

Operations serialize per connection (`"VAEL_SSH_BUSY"` if another operation is
already in flight, leaving `conn.closed === false` — applies to both
async+async and `*Sync`-during-async calls). Calling `close()`, `closeSync()`,
or exiting an `await using` / `using` block aborts any in-flight operation
immediately with `"VAEL_SSH_CLOSED"`. Always dispose connections explicitly
via `await using` / `using` or `close()` / `closeSync()` rather than relying
on garbage collection; any `exec` / `execSync` failure (other than pre-flight
validation or `"VAEL_SSH_BUSY"`) or fatal SFTP transport/session failure
closes the connection automatically.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether this connection is closed and can no longer run commands or SFTP operations.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>sftp</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sshsftp">SshSftp</a></code></td><td>SFTP v3 client bound to this connection (async + <code>*Sync</code> on <code>vjs</code>; <code>*Sync</code> only on <code>vjs-lite</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### SshConnection.exec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code>exec(command: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sshexecresult">SshExecResult</a>&gt;;</code></pre>

Asynchronously execute a single command on the remote host without blocking
the V8 event loop.

Resolves once exit status arrives and the session channel closes, or rejects
when `execTimeoutMs` expires. Fatal transport/session/timeout/output-limit
errors close the connection; pre-flight validation errors and `"VAEL_SSH_BUSY"`
leave it open.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>UTF-8 string or raw bytes (max <code>MAX_COMMAND_BYTES</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sshexecresult">SshExecResult</a>&gt;</code> — Promise resolving to <code>{ stdout, status }</code> from the remote command.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument type or arity.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

```ts
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  password: "demo",
});
const res = await conn.exec("id -u");
console.log(res.status);
```

#### SshConnection.execSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code>execSync(command: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#sshexecresult">SshExecResult</a>;</code></pre>

Synchronously execute a single command on the remote host.

Blocks until exit status arrives and the session channel closes, or until
`execTimeoutMs` expires. Fatal transport/session/timeout/output-limit errors
close the connection; pre-flight validation errors and `"VAEL_SSH_BUSY"` leave
it open.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>UTF-8 string or raw bytes (max <code>MAX_COMMAND_BYTES</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sshexecresult">SshExecResult</a></code> — <code>{ stdout, status }</code> result from the remote command.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument type or arity.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

```ts
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  password: "demo",
});
const res = conn.execSync("id -u");
console.log(res.status);
```

#### SshConnection.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously close the underlying socket (aborting any in-flight operation
immediately with `"VAEL_SSH_CLOSED"`). Idempotent; does not send an SSH
disconnect packet. Subsequent `exec`, `execSync`, and `sftp` calls fail with
`VAEL_SSH_CLOSED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

#### SshConnection.closeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code>closeSync(): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously close the underlying socket (aborting any in-flight operation
immediately with `"VAEL_SSH_CLOSED"`). Idempotent; does not send an SSH
disconnect packet. Subsequent `exec`, `execSync`, and `sftp` calls fail with
`VAEL_SSH_CLOSED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

#### SshConnection[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the connection asynchronously when disposed via `await using` (aborting
any in-flight operation immediately).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

#### SshConnection[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Close the connection synchronously when disposed via `using` (aborting any
in-flight operation immediately).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

## Type Aliases

### SshErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SshErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_SSH_ARGUMENT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_HOST_KEY_REQUIRED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_HOST_KEY&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_KNOWN_HOSTS&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_AUTH_METHOD&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_CREDENTIAL&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_AGENT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_CONNECT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_TIMEOUT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_HANDSHAKE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_AUTH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_SESSION&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_CLOSED&quot;</span>
  <span class="vael-tok-cmt">/** Non-fatal concurrent-operation rejection; connection remains open. @since 0.0.0-alpha.4 */</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_BUSY&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_IO&quot;</span>
  <span class="vael-tok-cmt">/** SFTP protocol or remote filesystem error. @since 0.0.0-alpha.2 */</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_SFTP&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_INTERNAL&quot;</span>;</code></pre>

Error codes reported on `SshError.code` (`name = "SshError"`).

- `"VAEL_SSH_SFTP"` was added in `0.0.0-alpha.2`.
- `"VAEL_SSH_BUSY"` was added in `0.0.0-alpha.4`: non-fatal rejection when a second async or `*Sync` operation is started on an `SshConnection` that already has an operation in flight; `conn.closed` stays `false`.

### SshHostTrustOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SshHostTrustOptions =
  | {
      <span class="vael-tok-cmt">/** Explicit SSH-format Ed25519 host public-key blob. @since 0.0.0-alpha.0 */</span>
      hostKey: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
      <span class="vael-tok-cmt">/** Must be omitted when `hostKey` is provided. @since 0.0.0-alpha.0 */</span>
      knownHosts?: <span class="vael-tok-kw">undefined</span>;
    }
  | {
      <span class="vael-tok-cmt">/** Must be omitted when `knownHosts` is provided. @since 0.0.0-alpha.0 */</span>
      hostKey?: <span class="vael-tok-kw">undefined</span>;
      <span class="vael-tok-cmt">/** In-memory `known_hosts` host-key records. @since 0.0.0-alpha.0 */</span>
      knownHosts: <span class="vael-tok-kw">string</span>;
    };</code></pre>

Mandatory host-trust pin: supply **exactly one** of `hostKey` or `knownHosts`.

### SshAuthOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SshAuthOptions =
  | {
      <span class="vael-tok-cmt">/** Password credential. @since 0.0.0-alpha.0 */</span>
      password: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-cmt">/** Must be omitted for password authentication. @since 0.0.0-alpha.0 */</span>
      privateKey?: <span class="vael-tok-kw">undefined</span>;
      <span class="vael-tok-cmt">/** Must be omitted for password authentication. @since 0.0.0-alpha.0 */</span>
      passphrase?: <span class="vael-tok-kw">undefined</span>;
      <span class="vael-tok-cmt">/** Must be omitted or `false` for password authentication. @since 0.0.0-alpha.0 */</span>
      agent?: <span class="vael-tok-kw">false</span>;
      <span class="vael-tok-cmt">/** Must be omitted for password authentication. @since 0.0.0-alpha.2 */</span>
      agentSocket?: <span class="vael-tok-kw">undefined</span>;
    }
  | {
      <span class="vael-tok-cmt">/**
       * In-memory unencrypted PKCS#8 DER/PEM or OpenSSH (`openssh-key-v1`/PEM)
       * private key bytes.
       *
       * @since 0.0.0-alpha.0
       */</span>
      privateKey: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
      <span class="vael-tok-cmt">/** Optional passphrase for encrypted `openssh-key-v1` containers only. @since 0.0.0-alpha.0 */</span>
      passphrase?: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-cmt">/** Must be omitted for key authentication. @since 0.0.0-alpha.0 */</span>
      password?: <span class="vael-tok-kw">undefined</span>;
      <span class="vael-tok-cmt">/** Must be omitted or `false` for key authentication. @since 0.0.0-alpha.0 */</span>
      agent?: <span class="vael-tok-kw">false</span>;
      <span class="vael-tok-cmt">/** Must be omitted for key authentication. @since 0.0.0-alpha.2 */</span>
      agentSocket?: <span class="vael-tok-kw">undefined</span>;
    }
  | {
      <span class="vael-tok-cmt">/**
       * Explicit opt-in to authenticate via the platform SSH agent after
       * host-key verification (tries up to 16 identities).
       *
       * When `agentSocket` is omitted, uses `SSH_AUTH_SOCK` on Unix or the
       * Windows OpenSSH agent named pipe (`\\.\pipe\openssh-ssh-agent`).
       *
       * @since 0.0.0-alpha.0
       */</span>
      agent: <span class="vael-tok-kw">true</span>;
      <span class="vael-tok-cmt">/**
       * Optional explicit Unix socket path or Windows OpenSSH named pipe
       * (`\\.\pipe\openssh-ssh-agent`), max 4096 bytes. Overrides
       * `SSH_AUTH_SOCK` on Unix and the default named pipe on Windows.
       *
       * @since 0.0.0-alpha.2
       */</span>
      agentSocket?: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-cmt">/** Must be omitted for agent authentication. @since 0.0.0-alpha.0 */</span>
      password?: <span class="vael-tok-kw">undefined</span>;
      <span class="vael-tok-cmt">/** Must be omitted for agent authentication. @since 0.0.0-alpha.0 */</span>
      privateKey?: <span class="vael-tok-kw">undefined</span>;
      <span class="vael-tok-cmt">/** Must be omitted for agent authentication. @since 0.0.0-alpha.0 */</span>
      passphrase?: <span class="vael-tok-kw">undefined</span>;
    }
  | {
      <span class="vael-tok-cmt">/**
       * Optional explicit opt-in to authenticate via the platform SSH agent
       * after host-key verification (tries up to 16 identities).
       *
       * When `agentSocket` is supplied, `agent` may be `true` or omitted;
       * `agent: false` is rejected.
       *
       * @since 0.0.0-alpha.0
       */</span>
      agent?: <span class="vael-tok-kw">true</span>;
      <span class="vael-tok-cmt">/**
       * Explicit Unix socket path or Windows OpenSSH named pipe
       * (`\\.\pipe\openssh-ssh-agent`), max 4096 bytes. Overrides
       * `SSH_AUTH_SOCK` on Unix and the default named pipe on Windows.
       *
       * @since 0.0.0-alpha.2
       */</span>
      agentSocket: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-cmt">/** Must be omitted for agent authentication. @since 0.0.0-alpha.0 */</span>
      password?: <span class="vael-tok-kw">undefined</span>;
      <span class="vael-tok-cmt">/** Must be omitted for agent authentication. @since 0.0.0-alpha.0 */</span>
      privateKey?: <span class="vael-tok-kw">undefined</span>;
      <span class="vael-tok-cmt">/** Must be omitted for agent authentication. @since 0.0.0-alpha.0 */</span>
      passphrase?: <span class="vael-tok-kw">undefined</span>;
    };</code></pre>

Authentication method: supply **exactly one** of `password`, `privateKey`,
or SSH agent (`agent: true` and/or `agentSocket`).

### SshConnectOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SshConnectOptions = {
  <span class="vael-tok-cmt">/** Remote hostname or IP address. @since 0.0.0-alpha.0 */</span>
  host: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Remote TCP port (`1..=65535`, default `22`). @since 0.0.0-alpha.0 */</span>
  port?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-cmt">/** SSH username (max 256 bytes). @since 0.0.0-alpha.0 */</span>
  username: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Connect/handshake inactivity timeout in ms (`1..=120_000`, default `15_000`). @since 0.0.0-alpha.0 */</span>
  connectTimeoutMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-cmt">/** Per-command execution timeout in ms (`1..=600_000`, default `30_000`). @since 0.0.0-alpha.0 */</span>
  execTimeoutMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-cmt">/** Per-operation SFTP timeout in ms (`1..=600_000`, default `60_000`). @since 0.0.0-alpha.2 */</span>
  sftpTimeoutMs?: <span class="vael-tok-kw">number</span>;
} &amp; <a class="vael-type-link" href="#sshhosttrustoptions">SshHostTrustOptions</a> &amp;
  <a class="vael-type-link" href="#sshauthoptions">SshAuthOptions</a>;</code></pre>

Options accepted by `connect(options)` and `connectSync(options)`. Unknown keys throw `TypeError`.

## Constants

### MAX_COMMAND_BYTES

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> MAX_COMMAND_BYTES: <span class="vael-tok-num">65536</span>;</code></pre>

Maximum command byte length accepted by `SshConnection.exec` and `SshConnection.execSync` (64 KiB).

### MAX_OUTPUT_BYTES

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> MAX_OUTPUT_BYTES: <span class="vael-tok-num">8388608</span>;</code></pre>

Maximum captured stdout byte length returned by `SshConnection.exec` and `SshConnection.execSync` (8 MiB).

### DEFAULT_CONNECT_TIMEOUT_MS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEFAULT_CONNECT_TIMEOUT_MS: <span class="vael-tok-num">15000</span>;</code></pre>

Default TCP/handshake connect timeout in milliseconds (`15_000`).

### DEFAULT_EXEC_TIMEOUT_MS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEFAULT_EXEC_TIMEOUT_MS: <span class="vael-tok-num">30000</span>;</code></pre>

Default per-command execution timeout in milliseconds (`30_000`).
