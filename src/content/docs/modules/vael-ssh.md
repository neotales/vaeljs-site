---
title: "vael:ssh"
description: "Synchronous SSH command execution with mandatory host-key verification."
---

Synchronous SSH command execution with mandatory host-key verification.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Enforces explicit host-key pinning via `hostKey` or in-memory `knownHosts`
and never reads user `~/.ssh/` configuration or identity files.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:ssh"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-ssh</code> (default) in <code>vaeljs-lite-core</code></div>

</div>

## Example

```ts
import { connect } from "vael:ssh";

const conn = connect({
  host: "127.0.0.1",
  port: 2222,
  username: "deploy",
  knownHosts: "[127.0.0.1]:2222 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  agent: true,
});
try {
  const res = conn.exec("uname -a");
  console.log(res.status, res.stdout.byteLength);
} finally {
  conn.close();
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#connect"><div class="vael-api-toc-name"><code>connect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously dial, verify host identity, authenticate, and return an <code>SshConnection</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sshexecresult"><div class="vael-api-toc-name"><code>SshExecResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Result returned by <code>SshConnection.exec(command)</code>.</div></a>
<a class="vael-api-toc-item" href="#sshconnection"><div class="vael-api-toc-name"><code>SshConnection</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronous, authenticated SSH command-execution connection returned by <code>connect(options)</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#ssherrorcode"><div class="vael-api-toc-name"><code>SshErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error codes reported on <code>SshError.code</code> (<code>name = &quot;SshError&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#sshhosttrustoptions"><div class="vael-api-toc-name"><code>SshHostTrustOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Mandatory host-trust pin: supply <strong>exactly one</strong> of <code>hostKey</code> or <code>knownHosts</code>.</div></a>
<a class="vael-api-toc-item" href="#sshauthoptions"><div class="vael-api-toc-name"><code>SshAuthOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Authentication method: supply <strong>exactly one</strong> of <code>password</code>, <code>privateKey</code>, or <code>agent: true</code>.</div></a>
<a class="vael-api-toc-item" href="#sshconnectoptions"><div class="vael-api-toc-name"><code>SshConnectOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>connect(options)</code>. Unknown keys throw <code>TypeError</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#max_command_bytes"><div class="vael-api-toc-name"><code>MAX_COMMAND_BYTES</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Maximum command byte length accepted by <code>SshConnection.exec</code> (64 KiB).</div></a>
<a class="vael-api-toc-item" href="#max_output_bytes"><div class="vael-api-toc-name"><code>MAX_OUTPUT_BYTES</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Maximum captured stdout byte length returned by <code>SshConnection.exec</code> (8 MiB).</div></a>
<a class="vael-api-toc-item" href="#default_connect_timeout_ms"><div class="vael-api-toc-name"><code>DEFAULT_CONNECT_TIMEOUT_MS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default TCP/handshake connect timeout in milliseconds (<code>15_000</code>).</div></a>
<a class="vael-api-toc-item" href="#default_exec_timeout_ms"><div class="vael-api-toc-name"><code>DEFAULT_EXEC_TIMEOUT_MS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default per-command execution timeout in milliseconds (<code>30_000</code>).</div></a>
</div></div>
</div>

## Functions

### connect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connect(options: <a class="vael-type-link" href="#sshconnectoptions">SshConnectOptions</a>): <a class="vael-type-link" href="#sshconnection">SshConnection</a>;</code></pre>

Synchronously dial, verify host identity, authenticate, and return an
`SshConnection`.

Never reads `ssh_config`, identity files, or `~/.ssh/known_hosts`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sshconnectoptions">SshConnectOptions</a></code></td><td>Connection, mandatory host-trust, and authentication options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sshconnection">SshConnection</a></code> — Authenticated <code>SshConnection</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid options or unknown option keys.</li><li><code>RangeError</code> — on out-of-range port or timeout values.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code: SshErrorCode</code>.</li></ul></div>

```ts
import { connect } from "vael:ssh";

const conn = connect({
  host: "10.0.0.5",
  username: "ops",
  hostKey: new Uint8Array(32),
  privateKey: new Uint8Array(64),
});
conn.close();
```

## Interfaces

### SshExecResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SshExecResult {
  stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  status: <span class="vael-tok-kw">number</span>;
}</code></pre>

Result returned by `SshConnection.exec(command)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>stdout</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Captured remote stdout bytes (at most <code>MAX_OUTPUT_BYTES</code>). Remote stderr is discarded.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>status</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Remote exit status code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### SshConnection

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SshConnection {
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  exec(command: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#sshexecresult">SshExecResult</a>;
  close(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Synchronous, authenticated SSH command-execution connection returned by
`connect(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether this connection is closed and can no longer run commands.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### SshConnection.exec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>exec(command: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#sshexecresult">SshExecResult</a>;</code></pre>

Synchronously execute a single command on the remote host.

Blocks until exit status arrives and the session channel closes, or until
`execTimeoutMs` expires. Fatal transport/session/timeout/output-limit
errors close the connection; pre-flight validation errors leave it open.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>UTF-8 string or raw bytes (max <code>MAX_COMMAND_BYTES</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sshexecresult">SshExecResult</a></code> — <code>{ stdout, status }</code> result from the remote command.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument type or arity.</li><li><code>Error</code> — (<code>name = &quot;SshError&quot;</code>) with <code>code</code> <code>&quot;VAEL_SSH_CLOSED&quot;</code>, <code>&quot;VAEL_SSH_LIMIT&quot;</code>, <code>&quot;VAEL_SSH_TIMEOUT&quot;</code>, <code>&quot;VAEL_SSH_IO&quot;</code>, <code>&quot;VAEL_SSH_SESSION&quot;</code>, or <code>&quot;VAEL_SSH_INTERNAL&quot;</code>.</li></ul></div>

```ts
import { connect } from "vael:ssh";

const conn = connect({
  host: "127.0.0.1",
  username: "deploy",
  knownHosts: "127.0.0.1 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...",
  password: "demo",
});
const res = conn.exec("id -u");
console.log(res.status);
conn.close();
```

#### SshConnection.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Close the underlying socket. Idempotent; does not send an SSH disconnect
packet. Subsequent `exec` calls throw `VAEL_SSH_CLOSED`.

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
  | <span class="vael-tok-str">&quot;VAEL_SSH_IO&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_SSH_INTERNAL&quot;</span>;</code></pre>

Error codes reported on `SshError.code` (`name = "SshError"`).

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
    }
  | {
      <span class="vael-tok-cmt">/**
       * Explicit Unix-only opt-in to authenticate via `SSH_AUTH_SOCK` after
       * host-key verification (tries up to 16 identities).
       *
       * @since 0.0.0-alpha.0
       */</span>
      agent: <span class="vael-tok-kw">true</span>;
      <span class="vael-tok-cmt">/** Must be omitted for agent authentication. @since 0.0.0-alpha.0 */</span>
      password?: <span class="vael-tok-kw">undefined</span>;
      <span class="vael-tok-cmt">/** Must be omitted for agent authentication. @since 0.0.0-alpha.0 */</span>
      privateKey?: <span class="vael-tok-kw">undefined</span>;
      <span class="vael-tok-cmt">/** Must be omitted for agent authentication. @since 0.0.0-alpha.0 */</span>
      passphrase?: <span class="vael-tok-kw">undefined</span>;
    };</code></pre>

Authentication method: supply **exactly one** of `password`, `privateKey`,
or `agent: true`.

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
} &amp; <a class="vael-type-link" href="#sshhosttrustoptions">SshHostTrustOptions</a> &amp;
  <a class="vael-type-link" href="#sshauthoptions">SshAuthOptions</a>;</code></pre>

Options accepted by `connect(options)`. Unknown keys throw `TypeError`.

## Constants

### MAX_COMMAND_BYTES

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> MAX_COMMAND_BYTES: <span class="vael-tok-num">65536</span>;</code></pre>

Maximum command byte length accepted by `SshConnection.exec` (64 KiB).

### MAX_OUTPUT_BYTES

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> MAX_OUTPUT_BYTES: <span class="vael-tok-num">8388608</span>;</code></pre>

Maximum captured stdout byte length returned by `SshConnection.exec` (8 MiB).

### DEFAULT_CONNECT_TIMEOUT_MS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEFAULT_CONNECT_TIMEOUT_MS: <span class="vael-tok-num">15000</span>;</code></pre>

Default TCP/handshake connect timeout in milliseconds (`15_000`).

### DEFAULT_EXEC_TIMEOUT_MS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEFAULT_EXEC_TIMEOUT_MS: <span class="vael-tok-num">30000</span>;</code></pre>

Default per-command execution timeout in milliseconds (`30_000`).
