---
title: "vael:ssh"
description: "Async-first and synchronous SSH command execution and native SFTP (`conn.sftp.*`) with mandatory host-key verification."
---

Async-first and synchronous SSH command execution and native SFTP
(`conn.sftp.*`) with mandatory host-key verification.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`)
with both async worker-pool methods and `*Sync` counterparts; not available
on `wasm32`. Enforces explicit
host-key pinning via `hostKey` or in-memory `knownHosts`, supports password,
in-memory private-key, and explicit SSH agent authentication (including
`agentSocket` for Unix sockets and Windows OpenSSH named pipes such as
`\\.\pipe\openssh-ssh-agent`), and never reads user `~/.ssh/` configuration
or identity files.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:ssh"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-ssh</code> (default) in <code>vaeljs-lite-core</code> (backed by <code>vaeljs-std/ssh</code>)</div>
  <div class="vael-api-note">Both async-first (<code>connect</code>, <code>conn.exec</code>, <code>conn.close</code>, <code>[Symbol.asyncDispose]</code>, <code>conn.sftp.*</code>) and <code>*Sync</code> counterparts run on <code>vjs</code> and native <code>vjs-lite</code> (<code>HostReactor</code>); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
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

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#connect"><div class="vael-api-toc-name"><code>connect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.4</span></span></div><div class="vael-api-toc-desc">Asynchronously dial, verify host identity, authenticate, and return an <code>SshConnection</code> without blocking the V8 event loop.</div></a>
<a class="vael-api-toc-item" href="#connectsync"><div class="vael-api-toc-name"><code>connectSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.4</span></span></div><div class="vael-api-toc-desc">Synchronously dial, verify host identity, authenticate, and return an <code>SshConnection</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (12)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sshexecresult"><div class="vael-api-toc-name"><code>SshExecResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Result returned by <code>SshConnection.exec(command)</code> and <code>SshConnection.execSync(command)</code>.</div></a>
<a class="vael-api-toc-item" href="#sftpstat"><div class="vael-api-toc-name"><code>SftpStat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Remote file or directory metadata returned by <code>SshSftp.stat</code> / <code>statSync</code> and <code>SshSftp.readDir</code> / <code>readDirSync</code>.</div></a>
<a class="vael-api-toc-item" href="#sftpdirentry"><div class="vael-api-toc-name"><code>SftpDirEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">One directory entry returned by <code>SshSftp.readDir</code> and <code>SshSftp.readDirSync</code>.</div></a>
<a class="vael-api-toc-item" href="#sftpreaddiroptions"><div class="vael-api-toc-name"><code>SftpReadDirOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>SshSftp.readDir</code> and <code>SshSftp.readDirSync</code>.</div></a>
<a class="vael-api-toc-item" href="#sftpmkdiroptions"><div class="vael-api-toc-name"><code>SftpMkdirOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>SshSftp.mkdir</code> and <code>SshSftp.mkdirSync</code>.</div></a>
<a class="vael-api-toc-item" href="#sftpuploadoptions"><div class="vael-api-toc-name"><code>SftpUploadOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>SshSftp.upload</code> and <code>SshSftp.uploadSync</code>.</div></a>
<a class="vael-api-toc-item" href="#sftpdownloadoptions"><div class="vael-api-toc-name"><code>SftpDownloadOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>SshSftp.download</code> and <code>SshSftp.downloadSync</code>.</div></a>
<a class="vael-api-toc-item" href="#sftptransferresult"><div class="vael-api-toc-name"><code>SftpTransferResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Summary returned by <code>SshSftp.upload</code>, <code>SshSftp.uploadSync</code>, <code>SshSftp.download</code>, and <code>SshSftp.downloadSync</code>.</div></a>
<a class="vael-api-toc-item" href="#sftpreadoptions"><div class="vael-api-toc-name"><code>SftpReadOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Options for in-memory SFTP reads.</div></a>
<a class="vael-api-toc-item" href="#sftpwriteoptions"><div class="vael-api-toc-name"><code>SftpWriteOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Options for in-memory SFTP writes.</div></a>
<a class="vael-api-toc-item" href="#sshsftp"><div class="vael-api-toc-name"><code>SshSftp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">SFTP v3 client scoped to an authenticated <code>SshConnection</code>, providing async worker-pool methods and <code>*Sync</code> counterparts.</div></a>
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
<a class="vael-api-toc-item" href="#max_command_bytes"><div class="vael-api-toc-name"><code>MAX_COMMAND_BYTES</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Maximum command byte length accepted by <code>SshConnection.exec</code> and <code>SshConnection.execSync</code> (32 KiB / 32,768 bytes). A longer command is re...</div></a>
<a class="vael-api-toc-item" href="#max_output_bytes"><div class="vael-api-toc-name"><code>MAX_OUTPUT_BYTES</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Maximum captured byte length per stream (8 MiB each for stdout and stderr). If either stream exceeds the limit after the exec channel is...</div></a>
<a class="vael-api-toc-item" href="#default_connect_timeout_ms"><div class="vael-api-toc-name"><code>DEFAULT_CONNECT_TIMEOUT_MS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default TCP/handshake connect timeout in milliseconds (<code>15_000</code>).</div></a>
<a class="vael-api-toc-item" href="#default_exec_timeout_ms"><div class="vael-api-toc-name"><code>DEFAULT_EXEC_TIMEOUT_MS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default per-command execution timeout in milliseconds (<code>30_000</code>).</div></a>
</div></div>
</div>

## Functions

### connect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connect(options: <a class="vael-type-link" href="#sshconnectoptions">SshConnectOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sshconnection">SshConnection</a>&gt;;</code></pre>

Asynchronously dial, verify host identity, authenticate, and return an
`SshConnection` without blocking the V8 event loop.

Never reads `ssh_config`, identity files, or `~/.ssh/known_hosts`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sshconnectoptions">SshConnectOptions</a></code></td><td>Connection, mandatory host-trust, and authentication options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sshconnection">SshConnection</a>&gt;</code> — Promise resolving to an authenticated <code>SshConnection</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity, unknown option keys, or invalid option types.</li><li><code>RangeError</code> — when <code>port</code> (<code>1..=65535</code>) or timeout fields (<code>connectTimeoutMs</code>, <code>execTimeoutMs</code>, <code>sftpTimeoutMs</code>) are out of range.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_HOST_KEY_REQUIRED&quot;</code>, <code>&quot;VAEL_SSH_HOST_KEY&quot;</code>, <code>&quot;VAEL_SSH_KNOWN_HOSTS&quot;</code>, <code>&quot;VAEL_SSH_AUTH_METHOD&quot;</code>, <code>&quot;VAEL_SSH_CREDENTIAL&quot;</code>, <code>&quot;VAEL_SSH_AGENT&quot;</code>, <code>&quot;VAEL_SSH_CONNECT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_HANDSHAKE&quot;</code>, <code>&quot;VAEL_SSH_AUTH&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "127.0.0.1",
  port: 2222,
  username: "deploy",
  knownHosts: "[127.0.0.1]:2222 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
console.log((await conn.exec("uptime")).status);
```

```ts
import { readFile } from "vael:fs";
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "10.0.0.15",
  username: "ci",
  hostKey: "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIExampleOnlyNotARealKey comment",
  privateKey: readFile("./id_ed25519"),
  connectTimeoutMs: 5_000,
});
console.log((await conn.sftp.stat("/etc/hostname")).size);
```

### connectSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connectSync(options: <a class="vael-type-link" href="#sshconnectoptions">SshConnectOptions</a>): <a class="vael-type-link" href="#sshconnection">SshConnection</a>;</code></pre>

Synchronously dial, verify host identity, authenticate, and return an
`SshConnection`.

Never reads `ssh_config`, identity files, or `~/.ssh/known_hosts`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sshconnectoptions">SshConnectOptions</a></code></td><td>Connection, mandatory host-trust, and authentication options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sshconnection">SshConnection</a></code> — Authenticated <code>SshConnection</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity, unknown option keys, or invalid option types.</li><li><code>RangeError</code> — when <code>port</code> (<code>1..=65535</code>) or timeout fields (<code>connectTimeoutMs</code>, <code>execTimeoutMs</code>, <code>sftpTimeoutMs</code>) are out of range.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_HOST_KEY_REQUIRED&quot;</code>, <code>&quot;VAEL_SSH_HOST_KEY&quot;</code>, <code>&quot;VAEL_SSH_KNOWN_HOSTS&quot;</code>, <code>&quot;VAEL_SSH_AUTH_METHOD&quot;</code>, <code>&quot;VAEL_SSH_CREDENTIAL&quot;</code>, <code>&quot;VAEL_SSH_AGENT&quot;</code>, <code>&quot;VAEL_SSH_CONNECT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_HANDSHAKE&quot;</code>, <code>&quot;VAEL_SSH_AUTH&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agentSocket: "/run/user/1000/ssh-agent.sock",
});
console.log(conn.execSync("hostname").status);
```

```ts
import { readFile } from "vael:fs";
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "10.0.0.15",
  username: "ci",
  knownHosts: "10.0.0.15 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  privateKey: readFile("./id_ed25519"),
});
console.log(conn.sftp.readDirSync("/tmp").length);
```

## Interfaces

### SshExecResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SshExecResult {
  stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  status: <span class="vael-tok-kw">number</span>;
  signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  text(): <span class="vael-tok-kw">string</span>;
  stderrText(): <span class="vael-tok-kw">string</span>;
}</code></pre>

Result returned by `SshConnection.exec(command)` and `SshConnection.execSync(command)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>stdout</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Captured remote stdout bytes (at most <code>MAX_OUTPUT_BYTES</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>stderr</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Captured remote stderr bytes (at most <code>MAX_OUTPUT_BYTES</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>status</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Remote exit status code. <code>128</code> when the peer sent only <code>exit-signal</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>signal</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Signal name from an RFC 4254 <code>exit-signal</code> request, without a <code>SIG</code> prefix. <code>null</code> when the peer reported a normal exit status. Signal termination does not close the connection.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### SshExecResult.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>text(): <span class="vael-tok-kw">string</span>;</code></pre>

Decode the stdout snapshot captured when this result was created, replacing
malformed sequences with U+FFFD. Later mutation of `stdout` does not
change the value. V8 and Lite both snapshot.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { SshExecResult } from "vael:ssh";
function printOutput(result: SshExecResult) {
  console.log(result.text());
}
```

#### SshExecResult.stderrText

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>stderrText(): <span class="vael-tok-kw">string</span>;</code></pre>

Decode the stderr snapshot captured when this result was created, replacing
malformed sequences with U+FFFD. Later mutation of `stderr` does not
change the value. V8 and Lite both snapshot.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { SshExecResult } from "vael:ssh";
function printDiagnostics(result: SshExecResult) {
  console.error(result.stderrText());
}
```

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

Remote file or directory metadata returned by `SshSftp.stat` / `statSync`
and `SshSftp.readDir` / `readDirSync`.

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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum bytes allowed to transfer (<code>1..=536_870_912</code>, default <code>536_870_912</code>). An explicit lower <code>maxBytes</code> is an opt-in guard.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>overwrite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether an existing remote file may be overwritten (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional POSIX permission bits (<code>0..=0o7777</code>) applied to the remote file.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>followSymlinks</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether symbolic links are followed on the local source path (default <code>false</code>). This flag does not inspect the remote destination. Upload opens that path directly; SFTP v3 has no <code>O_NOFOLLOW</code> and this method does not <code>lstat</code> it.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SftpDownloadOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SftpDownloadOptions {
  maxBytes?: <span class="vael-tok-kw">number</span>;
  overwrite?: <span class="vael-tok-kw">boolean</span>;
  mode?: <span class="vael-tok-kw">number</span>;
  followSymlinks?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `SshSftp.download` and `SshSftp.downloadSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum bytes allowed to transfer (<code>1..=536_870_912</code>, default <code>536_870_912</code>). An explicit lower <code>maxBytes</code> is an opt-in guard.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>overwrite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether an existing local destination file may be overwritten (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>POSIX mode for the downloaded file. Rejected on non-Unix platforms. Remote symlink following is advisory because SFTP v3 has no <code>O_NOFOLLOW</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>followSymlinks</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SftpTransferResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SftpTransferResult {
  <span class="vael-tok-kw">readonly</span> bytesTransferred: <span class="vael-tok-kw">number</span>;
}</code></pre>

Summary returned by `SshSftp.upload`, `SshSftp.uploadSync`,
`SshSftp.download`, and `SshSftp.downloadSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bytesTransferred</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total number of payload bytes transferred.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SftpReadOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SftpReadOptions {
  maxBytes?: <span class="vael-tok-kw">number</span>;
  followSymlinks?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options for in-memory SFTP reads.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Payload byte limit in <code>1..=64 MiB</code> (default 64 MiB), not a bound on total memory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>followSymlinks</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether a remote symbolic link is followed (default <code>false</code>, matching <code>download</code>). SFTP v3 has no <code>O_NOFOLLOW</code>; <code>false</code> is an advisory <code>lstat</code> refusal.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### SftpWriteOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SftpWriteOptions {
  maxBytes?: <span class="vael-tok-kw">number</span>;
  overwrite?: <span class="vael-tok-kw">boolean</span>;
  mode?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options for in-memory SFTP writes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Payload byte limit in <code>1..=64 MiB</code> (default 64 MiB), not a bound on total memory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>overwrite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Replace existing contents (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>POSIX creation permissions in <code>0..=0o7777</code>, subject to server policy.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### SshSftp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SshSftp {
  readFile(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpreadoptions">SftpReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  readFileSync(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpreadoptions">SftpReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  readTextFile(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpreadoptions">SftpReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  readTextFileSync(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpreadoptions">SftpReadOptions</a>): <span class="vael-tok-kw">string</span>;
  writeFile(remotePath: <span class="vael-tok-kw">string</span>, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, options?: <a class="vael-type-link" href="#sftpwriteoptions">SftpWriteOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  writeFileSync(remotePath: <span class="vael-tok-kw">string</span>, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, options?: <a class="vael-type-link" href="#sftpwriteoptions">SftpWriteOptions</a>): <span class="vael-tok-kw">void</span>;
  writeTextFile(remotePath: <span class="vael-tok-kw">string</span>, text: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpwriteoptions">SftpWriteOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  writeTextFileSync(remotePath: <span class="vael-tok-kw">string</span>, text: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpwriteoptions">SftpWriteOptions</a>): <span class="vael-tok-kw">void</span>;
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

SFTP v3 client scoped to an authenticated `SshConnection`, providing
async worker-pool methods and `*Sync` counterparts.

Pre-flight validation errors, `"VAEL_SSH_BUSY"`, and SFTP protocol status
operation status errors (`"VAEL_SSH_SFTP"`) leave the parent `SshConnection`
open if cleanup succeeds. Unconfirmed handle or channel close and fatal
transport, session, or `sftpTimeoutMs` deadline errors close the connection.
In-memory file methods resolve paths on the server, including symlinks.

<div class="vael-api-sublabel">Methods</div>

#### SshSftp.readFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>readFile(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpreadoptions">SftpReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Read a remote file into memory using the connection's SFTP deadline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpreadoptions">SftpReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — rejection for wrong argument types or unsupported options.</li><li><code>RangeError</code> — rejection if <code>maxBytes</code> is not an integer in <code>1..=64 MiB</code>.</li><li><code>Error</code> — rejection (<code>name = &quot;SshError&quot;</code>) for an empty, NUL-containing, invalid Unicode, or over-4096-UTF-8-byte path (<code>VAEL_SSH_ARGUMENT</code>), an exceeded byte limit (<code>VAEL_SSH_LIMIT</code>), or an SFTP or connection failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { SshSftp } from "vael:ssh";
async function readConfig(sftp: SshSftp) {
  return await sftp.readFile("config.bin", { maxBytes: 4096 });
}
```

#### SshSftp.readFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>readFileSync(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpreadoptions">SftpReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Block while reading a remote file into memory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpreadoptions">SftpReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for wrong argument types or unsupported options.</li><li><code>RangeError</code> — if <code>maxBytes</code> is not an integer in <code>1..=64 MiB</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) for an empty, NUL-containing, invalid Unicode, or over-4096-UTF-8-byte path (<code>VAEL_SSH_ARGUMENT</code>), an exceeded byte limit (<code>VAEL_SSH_LIMIT</code>), or an SFTP or connection failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { SshSftp } from "vael:ssh";
function readConfig(sftp: SshSftp) {
  return sftp.readFileSync("config.bin", { maxBytes: 4096 });
}
```

#### SshSftp.readTextFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>readTextFile(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpreadoptions">SftpReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Read a remote UTF-8 file into memory without replacing invalid sequences.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpreadoptions">SftpReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — rejection for wrong argument types or unsupported options.</li><li><code>RangeError</code> — rejection if <code>maxBytes</code> is not an integer in <code>1..=64 MiB</code>.</li><li><code>Error</code> — rejection (<code>name = &quot;SshError&quot;</code>) for an empty, NUL-containing, invalid Unicode, or over-4096-UTF-8-byte path (<code>VAEL_SSH_ARGUMENT</code>), an exceeded byte limit (<code>VAEL_SSH_LIMIT</code>), invalid file UTF-8 (<code>VAEL_SSH_INVALID_UTF8</code>), or an SFTP or connection failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { SshSftp } from "vael:ssh";
async function readConfig(sftp: SshSftp) {
  return await sftp.readTextFile("config.toml");
}
```

#### SshSftp.readTextFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>readTextFileSync(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpreadoptions">SftpReadOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Block while reading a remote file and decoding strict UTF-8.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpreadoptions">SftpReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for wrong argument types or unsupported options.</li><li><code>RangeError</code> — if <code>maxBytes</code> is not an integer in <code>1..=64 MiB</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) for an empty, NUL-containing, invalid Unicode, or over-4096-UTF-8-byte path (<code>VAEL_SSH_ARGUMENT</code>), an exceeded byte limit (<code>VAEL_SSH_LIMIT</code>), invalid file UTF-8 (<code>VAEL_SSH_INVALID_UTF8</code>), or an SFTP or connection failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { SshSftp } from "vael:ssh";
function readConfig(sftp: SshSftp) {
  return sftp.readTextFileSync("config.toml");
}
```

#### SshSftp.writeFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>writeFile(remotePath: <span class="vael-tok-kw">string</span>, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, options?: <a class="vael-type-link" href="#sftpwriteoptions">SftpWriteOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Write a copy of `data` to the remote file without local staging. Not atomic:
failure may leave partial data. Success confirms close, not fsync.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpwriteoptions">SftpWriteOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — rejection for wrong argument types, unsupported options, or a detached, out-of-bounds, or shared byte view.</li><li><code>RangeError</code> — rejection for non-integers or values outside <code>1..=64 MiB</code> (<code>maxBytes</code>) or <code>0..=0o7777</code> (<code>mode</code>).</li><li><code>Error</code> — rejection (<code>name = &quot;SshError&quot;</code>) for an empty, NUL-containing, invalid Unicode, or over-4096-UTF-8-byte path (<code>VAEL_SSH_ARGUMENT</code>), data exceeding <code>maxBytes</code> (<code>VAEL_SSH_LIMIT</code>), or an SFTP or connection failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { SshSftp } from "vael:ssh";
async function writeConfig(sftp: SshSftp, data: Uint8Array) {
  await sftp.writeFile("config.bin", data, { overwrite: false });
}
```

#### SshSftp.writeFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>writeFileSync(remotePath: <span class="vael-tok-kw">string</span>, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, options?: <a class="vael-type-link" href="#sftpwriteoptions">SftpWriteOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Block while writing bytes to the remote file. Not atomic: failure may
leave partial data. Success confirms close, not fsync.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpwriteoptions">SftpWriteOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for wrong argument types, unsupported options, or a detached, out-of-bounds, or shared byte view.</li><li><code>RangeError</code> — for non-integers or values outside <code>1..=64 MiB</code> (<code>maxBytes</code>) or <code>0..=0o7777</code> (<code>mode</code>).</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) for an empty, NUL-containing, invalid Unicode, or over-4096-UTF-8-byte path (<code>VAEL_SSH_ARGUMENT</code>), data exceeding <code>maxBytes</code> (<code>VAEL_SSH_LIMIT</code>), or an SFTP or connection failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { SshSftp } from "vael:ssh";
function writeConfig(sftp: SshSftp, data: Uint8Array) {
  sftp.writeFileSync("config.bin", data, { overwrite: false });
}
```

#### SshSftp.writeTextFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>writeTextFile(remotePath: <span class="vael-tok-kw">string</span>, text: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpwriteoptions">SftpWriteOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Encode UTF-8 and write text to the remote file. Not atomic: failure may
leave partial data. Success confirms close, not fsync.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpwriteoptions">SftpWriteOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — rejection for wrong argument types or unsupported options.</li><li><code>RangeError</code> — rejection for non-integers or values outside <code>1..=64 MiB</code> (<code>maxBytes</code>) or <code>0..=0o7777</code> (<code>mode</code>).</li><li><code>Error</code> — rejection (<code>name = &quot;SshError&quot;</code>) for an empty, NUL-containing, invalid Unicode, or over-4096-UTF-8-byte path or invalid Unicode text (<code>VAEL_SSH_ARGUMENT</code>), encoded text exceeding <code>maxBytes</code> (<code>VAEL_SSH_LIMIT</code>), or an SFTP or connection failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { SshSftp } from "vael:ssh";
async function writeConfig(sftp: SshSftp) {
  await sftp.writeTextFile("config.toml", "enabled = true\n", { mode: 0o600 });
}
```

#### SshSftp.writeTextFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>writeTextFileSync(remotePath: <span class="vael-tok-kw">string</span>, text: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpwriteoptions">SftpWriteOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Block while encoding UTF-8 and writing text to the remote file. Not atomic:
failure may leave partial data. Success confirms close, not fsync.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpwriteoptions">SftpWriteOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for wrong argument types or unsupported options.</li><li><code>RangeError</code> — for non-integers or values outside <code>1..=64 MiB</code> (<code>maxBytes</code>) or <code>0..=0o7777</code> (<code>mode</code>).</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) for an empty, NUL-containing, invalid Unicode, or over-4096-UTF-8-byte path or invalid Unicode text (<code>VAEL_SSH_ARGUMENT</code>), encoded text exceeding <code>maxBytes</code> (<code>VAEL_SSH_LIMIT</code>), or an SFTP or connection failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { SshSftp } from "vael:ssh";
function writeConfig(sftp: SshSftp) {
  sftp.writeTextFileSync("config.toml", "enabled = true\n", { mode: 0o600 });
}
```

#### SshSftp.stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>stat(remotePath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftpstat">SftpStat</a>&gt;;</code></pre>

Asynchronously query metadata (following symbolic links) for a remote path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote file or directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftpstat">SftpStat</a>&gt;</code> — Promise resolving to remote metadata attributes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or non-string <code>remotePath</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
const info = await conn.sftp.stat("/etc/os-release");
console.log(info.isFile, info.size);
```

#### SshSftp.statSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>statSync(remotePath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#sftpstat">SftpStat</a>;</code></pre>

Synchronously query metadata (following symbolic links) for a remote path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote file or directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sftpstat">SftpStat</a></code> — Remote metadata attributes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or non-string <code>remotePath</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
const info = conn.sftp.statSync("/etc/os-release");
console.log(info.size);
```

#### SshSftp.readDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>readDir(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpreaddiroptions">SftpReadDirOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#sftpdirentry">SftpDirEntry</a>[]&gt;;</code></pre>

Asynchronously list directory entries at `remotePath` (excluding `"."` and `".."`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpreaddiroptions">SftpReadDirOptions</a></code></td><td>Optional directory listing limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#sftpdirentry">SftpDirEntry</a>[]&gt;</code> — Promise resolving to directory entries and their metadata.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or invalid argument/option types.</li><li><code>RangeError</code> — when <code>options.maxEntries</code> is outside <code>1..=100_000</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
const entries = await conn.sftp.readDir("/var/log", { maxEntries: 500 });
console.log(entries.map((e) => e.name));
```

#### SshSftp.readDirSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>readDirSync(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpreaddiroptions">SftpReadDirOptions</a>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#sftpdirentry">SftpDirEntry</a>[];</code></pre>

Synchronously list directory entries at `remotePath` (excluding `"."` and `".."`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpreaddiroptions">SftpReadDirOptions</a></code></td><td>Optional directory listing limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#sftpdirentry">SftpDirEntry</a>[]</code> — Array of directory entries and their metadata.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or invalid argument/option types.</li><li><code>RangeError</code> — when <code>options.maxEntries</code> is outside <code>1..=100_000</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
const entries = conn.sftp.readDirSync("/tmp");
console.log(entries.length);
```

#### SshSftp.mkdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>mkdir(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpmkdiroptions">SftpMkdirOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously create a remote directory at `remotePath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpmkdiroptions">SftpMkdirOptions</a></code></td><td>Optional POSIX directory permissions.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or invalid argument/option types.</li><li><code>RangeError</code> — when <code>options.mode</code> is outside <code>0..=0o7777</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
await conn.sftp.mkdir("/tmp/releases", { mode: 0o755 });
```

#### SshSftp.mkdirSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>mkdirSync(remotePath: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sftpmkdiroptions">SftpMkdirOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously create a remote directory at `remotePath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpmkdiroptions">SftpMkdirOptions</a></code></td><td>Optional POSIX directory permissions.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or invalid argument/option types.</li><li><code>RangeError</code> — when <code>options.mode</code> is outside <code>0..=0o7777</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
conn.sftp.mkdirSync("/tmp/releases", { mode: 0o755 });
```

#### SshSftp.remove

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>remove(remotePath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously remove a remote file or symbolic link at `remotePath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote file or symlink path (non-empty, max 4096 bytes, no NUL bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or non-string <code>remotePath</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
await conn.sftp.remove("/tmp/old-artifact.tar.gz");
```

#### SshSftp.removeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>removeSync(remotePath: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously remove a remote file or symbolic link at `remotePath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote file or symlink path (non-empty, max 4096 bytes, no NUL bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or non-string <code>remotePath</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
conn.sftp.removeSync("/tmp/old-artifact.tar.gz");
```

#### SshSftp.rmdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>rmdir(remotePath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously remove an empty remote directory at `remotePath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or non-string <code>remotePath</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
await conn.sftp.rmdir("/tmp/empty-staging");
```

#### SshSftp.rmdirSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>rmdirSync(remotePath: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously remove an empty remote directory at `remotePath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote directory path (non-empty, max 4096 bytes, no NUL bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or non-string <code>remotePath</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
conn.sftp.rmdirSync("/tmp/empty-staging");
```

#### SshSftp.upload

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>upload(
  localPath: <span class="vael-tok-kw">string</span>,
  remotePath: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#sftpuploadoptions">SftpUploadOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>&gt;;</code></pre>

Asynchronously upload a local file to `remotePath` over SFTP.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>localPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local source file path.</td></tr><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote destination file path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpuploadoptions">SftpUploadOptions</a></code></td><td>Optional transfer size, overwrite, mode, and symlink settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>&gt;</code> — Promise resolving to transfer summary containing <code>bytesTransferred</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or invalid argument/option types.</li><li><code>RangeError</code> — when <code>options.maxBytes</code> (<code>1..=536_870_912</code>) or <code>options.mode</code> (<code>0..=0o7777</code>) is out of range.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
const res = await conn.sftp.upload("./app.tar.gz", "/tmp/app.tar.gz", {
  overwrite: true,
  mode: 0o644,
});
console.log(res.bytesTransferred);
```

#### SshSftp.uploadSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>uploadSync(
  localPath: <span class="vael-tok-kw">string</span>,
  remotePath: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#sftpuploadoptions">SftpUploadOptions</a>,
): <a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>;</code></pre>

Synchronously upload a local file to `remotePath` over SFTP.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>localPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local source file path.</td></tr><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote destination file path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpuploadoptions">SftpUploadOptions</a></code></td><td>Optional transfer size, overwrite, mode, and symlink settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a></code> — Transfer summary containing <code>bytesTransferred</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or invalid argument/option types.</li><li><code>RangeError</code> — when <code>options.maxBytes</code> (<code>1..=536_870_912</code>) or <code>options.mode</code> (<code>0..=0o7777</code>) is out of range.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
const res = conn.sftp.uploadSync("./app.tar.gz", "/tmp/app.tar.gz", { overwrite: true });
console.log(res.bytesTransferred);
```

#### SshSftp.download

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>download(
  remotePath: <span class="vael-tok-kw">string</span>,
  localPath: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#sftpdownloadoptions">SftpDownloadOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>&gt;;</code></pre>

Asynchronously download a remote file at `remotePath` to `localPath` over SFTP.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote source file path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>localPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local destination file path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpdownloadoptions">SftpDownloadOptions</a></code></td><td>Optional transfer size and overwrite settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>&gt;</code> — Promise resolving to transfer summary containing <code>bytesTransferred</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or invalid argument/option types.</li><li><code>RangeError</code> — when <code>options.maxBytes</code> is outside <code>1..=536_870_912</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
const res = await conn.sftp.download("/var/log/app.log", "./app.log", { overwrite: true });
console.log(res.bytesTransferred);
```

#### SshSftp.downloadSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>downloadSync(
  remotePath: <span class="vael-tok-kw">string</span>,
  localPath: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#sftpdownloadoptions">SftpDownloadOptions</a>,
): <a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a>;</code></pre>

Synchronously download a remote file at `remotePath` to `localPath` over SFTP.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>remotePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote source file path (non-empty, max 4096 bytes, no NUL bytes).</td></tr><tr><td><code>localPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local destination file path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sftpdownloadoptions">SftpDownloadOptions</a></code></td><td>Optional transfer size and overwrite settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sftptransferresult">SftpTransferResult</a></code> — Transfer summary containing <code>bytesTransferred</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or invalid argument/option types.</li><li><code>RangeError</code> — when <code>options.maxBytes</code> is outside <code>1..=536_870_912</code>.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_ARGUMENT&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SFTP&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
const res = conn.sftp.downloadSync("/var/log/app.log", "./app.log", { overwrite: true });
console.log(res.bytesTransferred);
```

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
`connect(options)` or `connectSync(options)`.

Operations serialize per connection (`VAEL_SSH_BUSY` if another operation
is already in flight). Calling `close()`, `closeSync()`, or exiting a
`using` / `await using` block aborts any in-flight operation immediately.
Always dispose connections explicitly via `await using` / `using` or
`close()` / `closeSync()` rather than relying on garbage collection; any
`exec` / `execSync` failure after a channel is opened (including mid-stream
stdout/stderr overflow) or fatal SFTP transport/session failure closes the
connection automatically. Pre-flight `command` length checks
(`command.length > MAX_COMMAND_BYTES`) return `VAEL_SSH_LIMIT` and leave
the connection open.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether this connection is closed and can no longer run commands or SFTP operations.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>sftp</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sshsftp">SshSftp</a></code></td><td>SFTP v3 client bound to this connection.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### SshConnection.exec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>exec(command: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sshexecresult">SshExecResult</a>&gt;;</code></pre>

Asynchronously execute a single command on the remote host without
blocking the JavaScript event loop.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>UTF-8 string or raw bytes (max <code>MAX_COMMAND_BYTES</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sshexecresult">SshExecResult</a>&gt;</code> — Promise resolving to separately captured stdout, stderr, and exit status.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or invalid <code>command</code> type (or detached <code>Uint8Array</code>).</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
const res = await conn.exec("id -un");
console.log(res.status, res.text().trim());
if (res.stderr.length) console.error(res.stderrText());
```

#### SshConnection.execSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>execSync(command: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#sshexecresult">SshExecResult</a>;</code></pre>

Synchronously execute a single command on the remote host.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>UTF-8 string or raw bytes (max <code>MAX_COMMAND_BYTES</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sshexecresult">SshExecResult</a></code> — Separately captured stdout, stderr, and exit status.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or invalid <code>command</code> type (or detached <code>Uint8Array</code>).</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_BUSY&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
const res = conn.execSync("uname -s");
console.log(res.status, res.stdout.byteLength);
```

#### SshConnection.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously close the underlying socket (aborting any in-flight
operation immediately). Idempotent; does not send an SSH disconnect
packet.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:ssh";

const conn = await connect({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
await conn.close();
console.log(conn.closed); // true
```

#### SshConnection.closeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>closeSync(): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously close the underlying socket (aborting any in-flight
operation immediately). Idempotent; does not send an SSH disconnect
packet.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connectSync } from "vael:ssh";

const conn = connectSync({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
conn.closeSync();
console.log(conn.closed); // true
```

#### SshConnection.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the connection asynchronously when disposed via `await using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:ssh";

await using conn = await connect({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
console.log(conn.closed); // false
```

#### SshConnection.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.4</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Close the connection synchronously when disposed via `using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connectSync } from "vael:ssh";

using conn = connectSync({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
console.log(conn.closed); // false
```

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
  <span class="vael-tok-cmt">/** In-memory SFTP text read rejected malformed UTF-8. @since 0.0.0-alpha.16 */</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_INVALID_UTF8&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_INTERNAL&quot;</span>;</code></pre>

Error codes reported on `SshError.code` (`name = "SshError"`).

`"VAEL_SSH_SFTP"` was added in `0.0.0-alpha.2`.
`"VAEL_SSH_BUSY"` was added in `0.0.0-alpha.4`.

### SshHostTrustOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SshHostTrustOptions =
  | {
      <span class="vael-tok-cmt">/**
       * Explicit SSH-format host public-key wire blob, an OpenSSH `.pub` line
       * (`&quot;&lt;alg&gt; &lt;base64&gt;[ comment]&quot;`), or raw standard base64 (max 16 KiB).
       * Certificate (`*-cert-v01@openssh.com`) and security-key (`sk-*`) host
       * keys cannot be pinned here; use `knownHosts`.
       *
       * @since 0.0.0-alpha.0
       */</span>
      hostKey: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-cmt">/** Must be omitted when `hostKey` is provided. @since 0.0.0-alpha.0 */</span>
      knownHosts?: <span class="vael-tok-kw">undefined</span>;
    }
  | {
      <span class="vael-tok-cmt">/** Must be omitted when `knownHosts` is provided. @since 0.0.0-alpha.0 */</span>
      hostKey?: <span class="vael-tok-kw">undefined</span>;
      <span class="vael-tok-cmt">/**
       * In-memory `known_hosts` host-key records.
       *
       * `neotales-ssh 0.0.0-alpha.5` prefers composite PQ host certificates
       * (`ssh-mldsa44-ed25519-cert`, `ssh-mldsa87-p384-cert`) before raw keys
       * during `knownHosts` negotiation. A server that advertises an
       * untrusted composite host certificate therefore fails closed even when
       * a matching raw `ssh-ed25519` line is present in `knownHosts`.
       *
       * @since 0.0.0-alpha.0
       */</span>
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
  <span class="vael-tok-cmt">/**
   * SFTP inactivity timeout in ms (`1..=600_000`, default `60_000`).
   * Re-armed on transfer progress. Metadata ops also use it as a wall-clock
   * cap from enqueue. Transfers cannot outlive `600_000` ms from enqueue.
   * @since 0.0.0-alpha.2
   */</span>
  sftpTimeoutMs?: <span class="vael-tok-kw">number</span>;
} &amp; <a class="vael-type-link" href="#sshhosttrustoptions">SshHostTrustOptions</a> &amp;
  <a class="vael-type-link" href="#sshauthoptions">SshAuthOptions</a>;</code></pre>

Options accepted by `connect(options)` and `connectSync(options)`. Unknown keys throw `TypeError`.

## Constants

### MAX_COMMAND_BYTES

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> MAX_COMMAND_BYTES: <span class="vael-tok-num">32768</span>;</code></pre>

Maximum command byte length accepted by `SshConnection.exec` and
`SshConnection.execSync` (32 KiB / 32,768 bytes). A longer command is
rejected before a channel opens and leaves the connection open.

### MAX_OUTPUT_BYTES

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> MAX_OUTPUT_BYTES: <span class="vael-tok-num">8388608</span>;</code></pre>

Maximum captured byte length per stream (8 MiB each for stdout and stderr).
If either stream exceeds the limit after the exec channel is open, exec
fails, drops the transport, and closes the connection. A pre-flight
`command.length > MAX_COMMAND_BYTES` rejection does not.

### DEFAULT_CONNECT_TIMEOUT_MS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEFAULT_CONNECT_TIMEOUT_MS: <span class="vael-tok-num">15000</span>;</code></pre>

Default TCP/handshake connect timeout in milliseconds (`15_000`).

### DEFAULT_EXEC_TIMEOUT_MS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEFAULT_EXEC_TIMEOUT_MS: <span class="vael-tok-num">30000</span>;</code></pre>

Default per-command execution timeout in milliseconds (`30_000`).
