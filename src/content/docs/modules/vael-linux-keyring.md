---
title: "vael:linux/keyring"
description: "Linux kernel `keyctl` session, user, and per-proc keyring secret storage."
---

Linux kernel `keyctl` session, user, and per-proc keyring secret storage.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
on Linux hosts where kernel keyrings are permitted. On non-Linux hosts,
`isAvailable()` returns `false` and operations reject/throw with `.code`
`"VAEL_UNSUPPORTED_PLATFORM"`. Installs no globals.

Scope guarantees (all scopes support save/get/remove/timeout
symmetrically):

| Scope | Lifetime | Sharing | Typical availability |
| --- | --- | --- | --- |
| `"process"` | Dies with the owning program | Thread group only | Always; the portable default used below |
| `"session"` | Dies with the session | Processes in the same session | Only when a session keyring was installed (e.g. by `pam_keyinit`); absent in many containers/systemd units, where session saves fail with `"VAEL_LINUX_UNAVAILABLE"` |
| `"user"` | Persists until removed or reboot | All processes of the same UID | Always (kernel permitting) |

Payloads are capped at 32 767 bytes by the kernel `"user"` key
type; an empty payload is rejected with
`"VAEL_LINUX_INVALID_INPUT"` (use `removeSecret` to delete).

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:linux/keyring"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-linux</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> off Linux); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { getSecretString, isAvailable, removeSecret, saveSecret } from "vael:linux/keyring";

if (isAvailable()) {
  await saveSecret("process", "my-app", "alice", "ephemeral-secret");
  console.log(await getSecretString("process", "my-app", "alice"));
  await removeSecret("process", "my-app", "alice");
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (13)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when the Linux kernel <code>keyctl</code> syscall is available and permitted in this environment.</div></a>
<a class="vael-api-toc-item" href="#getsecret"><div class="vael-api-toc-name"><code>getSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read secret bytes for <code>(service, account)</code> from <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#getsecretsync"><div class="vael-api-toc-name"><code>getSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read secret bytes for <code>(service, account)</code> from <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#getsecretstring"><div class="vael-api-toc-name"><code>getSecretString</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read a UTF-8 secret string for <code>(service, account)</code> from <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#getsecretstringsync"><div class="vael-api-toc-name"><code>getSecretStringSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read a UTF-8 secret string for <code>(service, account)</code> from <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#savesecret"><div class="vael-api-toc-name"><code>saveSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously store or update secret bytes/string for <code>(service, account)</code> in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#savesecretsync"><div class="vael-api-toc-name"><code>saveSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously store or update secret bytes/string for <code>(service, account)</code> in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#removesecret"><div class="vael-api-toc-name"><code>removeSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously unlink and revoke the key for <code>(service, account)</code> in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#removesecretsync"><div class="vael-api-toc-name"><code>removeSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously unlink and revoke the key for <code>(service, account)</code> in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#listkeys"><div class="vael-api-toc-name"><code>listKeys</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list all keys linked in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#listkeyssync"><div class="vael-api-toc-name"><code>listKeysSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list all keys linked in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#setkeytimeout"><div class="vael-api-toc-name"><code>setKeyTimeout</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously set an expiration timeout (in seconds, <code>0</code> to clear) on <code>(service, account)</code> in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#setkeytimeoutsync"><div class="vael-api-toc-name"><code>setKeyTimeoutSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously set an expiration timeout (in seconds, <code>0</code> to clear) on <code>(service, account)</code> in <code>scope</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#kernelkeyentry"><div class="vael-api-toc-name"><code>KernelKeyEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Metadata entry returned by <code>listKeys</code> / <code>listKeysSync</code> (never contains secret payload bytes).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#keyringscope"><div class="vael-api-toc-name"><code>KeyringScope</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Target Linux kernel keyring scope. See the module header for per-scope lifetime/sharing/availability guarantees.</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when the Linux kernel `keyctl` syscall is available and
permitted in this environment.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on supported Linux hosts, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:linux/keyring";

console.log("Kernel keyring available:", isAvailable());
```

### getSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecret(
  scope: <a class="vael-type-link" href="#keyringscope">KeyringScope</a>,
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously read secret bytes for `(service, account)` from `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringscope">KeyringScope</a></code></td><td>Kernel keyring scope (<code>&quot;session&quot;</code>, <code>&quot;user&quot;</code>, or <code>&quot;process&quot;</code>).</td></tr><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to a <code>Uint8Array</code>, or <code>null</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code>, <code>service</code>, or <code>account</code> is not a valid string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code> (kernel <code>keyctl</code> unavailable), <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code> (payload exceeds 32 767 bytes), <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecret, isAvailable } from "vael:linux/keyring";

if (isAvailable()) {
  const raw = await getSecret("session", "my-app", "alice");
  console.log(raw?.byteLength ?? null);
}
```

### getSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretSync(
  scope: <a class="vael-type-link" href="#keyringscope">KeyringScope</a>,
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously read secret bytes for `(service, account)` from `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringscope">KeyringScope</a></code></td><td>Kernel keyring scope.</td></tr><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span></code> — <code>Uint8Array</code>, or <code>null</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code>, <code>service</code>, or <code>account</code> is not a valid string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretSync, isAvailable } from "vael:linux/keyring";

if (isAvailable()) {
  console.log(getSecretSync("session", "my-app", "alice")?.byteLength ?? null);
}
```

### getSecretString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretString(
  scope: <a class="vael-type-link" href="#keyringscope">KeyringScope</a>,
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously read a UTF-8 secret string for `(service, account)` from `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringscope">KeyringScope</a></code></td><td>Kernel keyring scope.</td></tr><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to the secret string, or <code>null</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code>, <code>service</code>, or <code>account</code> is not a valid string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code> (non-UTF-8 payload or malformed kernel metadata), or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretString, isAvailable } from "vael:linux/keyring";

if (isAvailable()) {
  console.log(await getSecretString("session", "my-app", "alice"));
}
```

### getSecretStringSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretStringSync(
  scope: <a class="vael-type-link" href="#keyringscope">KeyringScope</a>,
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously read a UTF-8 secret string for `(service, account)` from `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringscope">KeyringScope</a></code></td><td>Kernel keyring scope.</td></tr><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Secret string, or <code>null</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code>, <code>service</code>, or <code>account</code> is not a valid string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code> (non-UTF-8 payload or malformed kernel metadata), or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretStringSync, isAvailable } from "vael:linux/keyring";

if (isAvailable()) {
  console.log(getSecretStringSync("session", "my-app", "alice"));
}
```

### saveSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> saveSecret(
  scope: <a class="vael-type-link" href="#keyringscope">KeyringScope</a>,
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  secret: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously store or update secret bytes/string for `(service, account)`
in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringscope">KeyringScope</a></code></td><td>Kernel keyring scope.</td></tr><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>secret</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>UTF-8 string or <code>Uint8Array</code> payload.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code>, <code>service</code>, or <code>account</code> is not a valid string, or <code>secret</code> is neither a string nor a <code>Uint8Array</code>.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code> (payload exceeds 32 767 bytes, the kernel <code>&quot;user&quot;</code> key cap, or <code>EDQUOT</code> quota), <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, saveSecret } from "vael:linux/keyring";

if (isAvailable()) {
  await saveSecret("session", "my-app", "alice", "s3cr3t");
}
```

### saveSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> saveSecretSync(
  scope: <a class="vael-type-link" href="#keyringscope">KeyringScope</a>,
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  secret: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously store or update secret bytes/string for `(service, account)`
in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringscope">KeyringScope</a></code></td><td>Kernel keyring scope.</td></tr><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>secret</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>UTF-8 string or <code>Uint8Array</code> payload.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code>, <code>service</code>, or <code>account</code> is not a valid string, or <code>secret</code> is neither a string nor a <code>Uint8Array</code>.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code> (payload exceeds 32 767 bytes, the kernel <code>&quot;user&quot;</code> key cap, or <code>EDQUOT</code> quota), <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, saveSecretSync } from "vael:linux/keyring";

if (isAvailable()) {
  saveSecretSync("session", "my-app", "alice", "s3cr3t");
}
```

### removeSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeSecret(
  scope: <a class="vael-type-link" href="#keyringscope">KeyringScope</a>,
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously unlink and revoke the key for `(service, account)` in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringscope">KeyringScope</a></code></td><td>Kernel keyring scope.</td></tr><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if removed, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code>, <code>service</code>, or <code>account</code> is not a valid string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, removeSecret } from "vael:linux/keyring";

if (isAvailable()) {
  console.log(await removeSecret("session", "my-app", "alice"));
}
```

### removeSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeSecretSync(
  scope: <a class="vael-type-link" href="#keyringscope">KeyringScope</a>,
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously unlink and revoke the key for `(service, account)` in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringscope">KeyringScope</a></code></td><td>Kernel keyring scope.</td></tr><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if removed, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code>, <code>service</code>, or <code>account</code> is not a valid string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, removeSecretSync } from "vael:linux/keyring";

if (isAvailable()) {
  console.log(removeSecretSync("session", "my-app", "alice"));
}
```

### listKeys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listKeys(scope: <a class="vael-type-link" href="#keyringscope">KeyringScope</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#kernelkeyentry">KernelKeyEntry</a>[]&gt;;</code></pre>

Asynchronously list all keys linked in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringscope">KeyringScope</a></code></td><td>Kernel keyring scope.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#kernelkeyentry">KernelKeyEntry</a>[]&gt;</code> — Promise resolving to an array of <code>KernelKeyEntry</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not a valid <code>KeyringScope</code> string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code> (more than <code>4096</code> keys), <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listKeys } from "vael:linux/keyring";

if (isAvailable()) {
  console.log(await listKeys("session"));
}
```

### listKeysSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listKeysSync(scope: <a class="vael-type-link" href="#keyringscope">KeyringScope</a>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#kernelkeyentry">KernelKeyEntry</a>[];</code></pre>

Synchronously list all keys linked in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringscope">KeyringScope</a></code></td><td>Kernel keyring scope.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#kernelkeyentry">KernelKeyEntry</a>[]</code> — Frozen array of <code>KernelKeyEntry</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not a valid <code>KeyringScope</code> string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code> (more than <code>4096</code> keys), <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listKeysSync } from "vael:linux/keyring";

if (isAvailable()) {
  console.log(listKeysSync("session"));
}
```

### setKeyTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setKeyTimeout(
  scope: <a class="vael-type-link" href="#keyringscope">KeyringScope</a>,
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  timeoutSeconds: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously set an expiration timeout (in seconds, `0` to clear) on
`(service, account)` in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringscope">KeyringScope</a></code></td><td>Kernel keyring scope.</td></tr><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>timeoutSeconds</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Expiration duration in seconds (<code>0</code> clears timeout).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code>, <code>service</code>, or <code>account</code> is not a valid string, or <code>timeoutSeconds</code> is not a number.</li><li><code>RangeError</code> — when <code>timeoutSeconds</code> is negative, non-integer, non-finite, or exceeds unsigned 32-bit integer bounds.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, setKeyTimeout } from "vael:linux/keyring";

if (isAvailable()) {
  await setKeyTimeout("session", "my-app", "alice", 300);
}
```

### setKeyTimeoutSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setKeyTimeoutSync(
  scope: <a class="vael-type-link" href="#keyringscope">KeyringScope</a>,
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  timeoutSeconds: <span class="vael-tok-kw">number</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously set an expiration timeout (in seconds, `0` to clear) on
`(service, account)` in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringscope">KeyringScope</a></code></td><td>Kernel keyring scope.</td></tr><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>timeoutSeconds</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Expiration duration in seconds (<code>0</code> clears timeout).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code>, <code>service</code>, or <code>account</code> is not a valid string, or <code>timeoutSeconds</code> is not a number.</li><li><code>RangeError</code> — when <code>timeoutSeconds</code> is negative, non-integer, non-finite, or exceeds unsigned 32-bit integer bounds.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, setKeyTimeoutSync } from "vael:linux/keyring";

if (isAvailable()) {
  setKeyTimeoutSync("session", "my-app", "alice", 300);
}
```

## Interfaces

### KernelKeyEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KernelKeyEntry {
  <span class="vael-tok-kw">readonly</span> id: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> keyType: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> uid: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> gid: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> permissions: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> description: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> service: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> account: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Metadata entry returned by `listKeys` / `listKeysSync` (never contains
secret payload bytes).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>id</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Kernel key serial number.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>keyType</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Kernel key type (typically <code>&quot;user&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>uid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Owning UID.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>gid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Owning GID.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>permissions</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Kernel key permission bitmask.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>description</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Full kernel key description.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Parsed service name. Descriptions written by this module use the unambiguous length-prefixed form <code>&quot;vael:&lt;service_len&gt;:&lt;service&gt;:&lt;account&gt;&quot;</code> (legacy <code>&quot;{service}:{account}&quot;</code> descriptions are also parsed).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>account</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Parsed account name (see KeyEntry.service).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### KeyringScope

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> KeyringScope = <span class="vael-tok-str">&quot;session&quot;</span> | <span class="vael-tok-str">&quot;user&quot;</span> | <span class="vael-tok-str">&quot;process&quot;</span>;</code></pre>

Target Linux kernel keyring scope. See the module header for
per-scope lifetime/sharing/availability guarantees.
