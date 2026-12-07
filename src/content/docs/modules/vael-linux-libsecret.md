---
title: "vael:linux/libsecret"
description: "Linux freedesktop.org Secret Service (`libsecret-1.so.0`) via lazy runtime `dlopen`."
---

Linux freedesktop.org Secret Service (`libsecret-1.so.0`) via lazy runtime
`dlopen`.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
on Linux hosts with an active D-Bus Secret Service session. Uses the
`"org.freedesktop.Secret.Generic"` schema with `"service"` and `"account"`
attributes. On non-Linux hosts, `isAvailable()` returns `false` and calls
reject/throw with `.code` `"VAEL_UNSUPPORTED_PLATFORM"`. On headless Linux
containers without D-Bus, `isAvailable()` returns `false` and calls
reject/throw with `"VAEL_LINUX_UNAVAILABLE"`. Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:linux/libsecret"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-linux</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> off Linux); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { getSecretString, isAvailable, removeSecret, saveSecret } from "vael:linux/libsecret";

if (isAvailable()) {
  await saveSecret("my-app", "api-token", "secret-value");
  console.log(await getSecretString("my-app", "api-token"));
  await removeSecret("my-app", "api-token");
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (13)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when <code>libsecret-1.so.0</code>, <code>libglib-2.0.so.0</code>, and an active D-Bus Secret Service session are available on this Linux host.</div></a>
<a class="vael-api-toc-item" href="#getsecret"><div class="vael-api-toc-name"><code>getSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read raw secret bytes for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#getsecretsync"><div class="vael-api-toc-name"><code>getSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read raw secret bytes for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#getsecretstring"><div class="vael-api-toc-name"><code>getSecretString</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read a UTF-8 secret string for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#getsecretstringsync"><div class="vael-api-toc-name"><code>getSecretStringSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read a UTF-8 secret string for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#savesecret"><div class="vael-api-toc-name"><code>saveSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously store or replace secret bytes/string for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#savesecretsync"><div class="vael-api-toc-name"><code>saveSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously store or replace secret bytes/string for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#removesecret"><div class="vael-api-toc-name"><code>removeSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously delete any stored secret for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#removesecretsync"><div class="vael-api-toc-name"><code>removeSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously delete any stored secret for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#listsecrets"><div class="vael-api-toc-name"><code>listSecrets</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list stored generic secret metadata, optionally filtered by <code>service</code>.</div></a>
<a class="vael-api-toc-item" href="#listsecretssync"><div class="vael-api-toc-name"><code>listSecretsSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list stored generic secret metadata, optionally filtered by <code>service</code>.</div></a>
<a class="vael-api-toc-item" href="#listaccounts"><div class="vael-api-toc-name"><code>listAccounts</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list distinct account names stored under <code>service</code>.</div></a>
<a class="vael-api-toc-item" href="#listaccountssync"><div class="vael-api-toc-name"><code>listAccountsSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list distinct account names stored under <code>service</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#libsecretoptions"><div class="vael-api-toc-name"><code>LibsecretOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options controlling <code>saveSecret</code> / <code>saveSecretSync</code>.</div></a>
<a class="vael-api-toc-item" href="#libsecretentry"><div class="vael-api-toc-name"><code>LibsecretEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Metadata record returned by <code>listSecrets</code> / <code>listSecretsSync</code> (never includes secret material).</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when `libsecret-1.so.0`, `libglib-2.0.so.0`, and an active
D-Bus Secret Service session are available on this Linux host.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if Secret Service is reachable, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:linux/libsecret";

console.log("libsecret available:", isAvailable());
```

### getSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecret(service: <span class="vael-tok-kw">string</span>, account: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously read raw secret bytes for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to a <code>Uint8Array</code>, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code> (payload exceeds <code>1 MiB</code>), or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecret, isAvailable } from "vael:linux/libsecret";

if (isAvailable()) {
  const raw = await getSecret("my-app", "alice");
  console.log(raw?.byteLength ?? null);
}
```

### getSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretSync(service: <span class="vael-tok-kw">string</span>, account: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously read raw secret bytes for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span></code> — <code>Uint8Array</code>, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code> (payload exceeds <code>1 MiB</code>), or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretSync, isAvailable } from "vael:linux/libsecret";

if (isAvailable()) {
  console.log(getSecretSync("my-app", "alice")?.byteLength ?? null);
}
```

### getSecretString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretString(service: <span class="vael-tok-kw">string</span>, account: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously read a UTF-8 secret string for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to the secret string, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code> (non-UTF-8 payload), or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretString, isAvailable } from "vael:linux/libsecret";

if (isAvailable()) {
  const token = await getSecretString("my-app", "alice");
  console.log(token !== null);
}
```

### getSecretStringSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretStringSync(service: <span class="vael-tok-kw">string</span>, account: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously read a UTF-8 secret string for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Secret string, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code> (non-UTF-8 payload), or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretStringSync, isAvailable } from "vael:linux/libsecret";

if (isAvailable()) {
  console.log(getSecretStringSync("my-app", "alice") !== null);
}
```

### saveSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> saveSecret(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  secret: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  options?: <a class="vael-type-link" href="#libsecretoptions">LibsecretOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously store or replace secret bytes/string for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>secret</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>UTF-8 string or <code>Uint8Array</code> secret payload.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#libsecretoptions">LibsecretOptions</a></code></td><td>Optional label and collection settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, <code>secret</code> is neither a string nor a <code>Uint8Array</code>, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code> (payload exceeds <code>1 MiB</code>), or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, saveSecret } from "vael:linux/libsecret";

if (isAvailable()) {
  await saveSecret("my-app", "alice", "token-123", { label: "My App Token" });
}
```

### saveSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> saveSecretSync(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  secret: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  options?: <a class="vael-type-link" href="#libsecretoptions">LibsecretOptions</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously store or replace secret bytes/string for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>secret</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>UTF-8 string or <code>Uint8Array</code> secret payload.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#libsecretoptions">LibsecretOptions</a></code></td><td>Optional label and collection settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, <code>secret</code> is neither a string nor a <code>Uint8Array</code>, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code> (payload exceeds <code>1 MiB</code>), or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, saveSecretSync } from "vael:linux/libsecret";

if (isAvailable()) {
  saveSecretSync("my-app", "alice", "token-123");
}
```

### removeSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeSecret(service: <span class="vael-tok-kw">string</span>, account: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously delete any stored secret for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, removeSecret } from "vael:linux/libsecret";

if (isAvailable()) {
  console.log(await removeSecret("my-app", "alice"));
}
```

### removeSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeSecretSync(service: <span class="vael-tok-kw">string</span>, account: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously delete any stored secret for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, removeSecretSync } from "vael:linux/libsecret";

if (isAvailable()) {
  console.log(removeSecretSync("my-app", "alice"));
}
```

### listSecrets

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSecrets(service?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#libsecretentry">LibsecretEntry</a>[]&gt;;</code></pre>

Asynchronously list stored generic secret metadata, optionally filtered by
`service`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional service filter.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#libsecretentry">LibsecretEntry</a>[]&gt;</code> — Promise resolving to an array of <code>LibsecretEntry</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is provided and is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code> (listing exceeds <code>4096</code> entries), or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listSecrets } from "vael:linux/libsecret";

if (isAvailable()) {
  console.log(await listSecrets("my-app"));
}
```

### listSecretsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSecretsSync(service?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#libsecretentry">LibsecretEntry</a>[];</code></pre>

Synchronously list stored generic secret metadata, optionally filtered by
`service`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional service filter.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#libsecretentry">LibsecretEntry</a>[]</code> — Frozen array of <code>LibsecretEntry</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is provided and is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code> (listing exceeds <code>4096</code> entries), or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listSecretsSync } from "vael:linux/libsecret";

if (isAvailable()) {
  console.log(listSecretsSync("my-app"));
}
```

### listAccounts

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listAccounts(service: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Asynchronously list distinct account names stored under `service`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;</code> — Promise resolving to an array of account names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listAccounts } from "vael:linux/libsecret";

if (isAvailable()) {
  console.log(await listAccounts("my-app"));
}
```

### listAccountsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listAccountsSync(service: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Synchronously list distinct account names stored under `service`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Frozen array of account names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listAccountsSync } from "vael:linux/libsecret";

if (isAvailable()) {
  console.log(listAccountsSync("my-app"));
}
```

## Interfaces

### LibsecretOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LibsecretOptions {
  label?: <span class="vael-tok-kw">string</span>;
  collection?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Options controlling `saveSecret` / `saveSecretSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable label shown in keyring managers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>collection</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target Secret Service collection alias or D-Bus path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### LibsecretEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LibsecretEntry {
  <span class="vael-tok-kw">readonly</span> service: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> account: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> label: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> created: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> modified: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Metadata record returned by `listSecrets` / `listSecretsSync` (never
includes secret material).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service attribute value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>account</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account attribute value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Optional item label.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>created</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Creation timestamp (Unix seconds), or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>modified</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Modification timestamp (Unix seconds), or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>
