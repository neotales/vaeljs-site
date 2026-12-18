---
title: "vael:os/keyring"
description: "Cross-platform operating system credential keyring facade."
---

Cross-platform operating system credential keyring facade.

Dispatches uniformly to `vael:linux/libsecret` (falling back to
`vael:linux/keyring` session keyring) on Linux, `vael:darwin/keychain` on
macOS, and Windows Credential Manager on Windows. On unsupported platforms
(such as `wasm32`), `isAvailable()` returns `false` and operations
reject/throw with `.code` `"VAEL_UNSUPPORTED_PLATFORM"`. Installs no
globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:os/keyring"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-os-facades</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Native <code>vjs</code> and <code>vjs-lite</code> cross-platform facade; not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { getSecretString, isAvailable, removeSecret, saveSecret } from "vael:os/keyring";

if (isAvailable()) {
  await saveSecret("my-app", "alice", "s3cr3t");
  console.log(await getSecretString("my-app", "alice"));
  await removeSecret("my-app", "alice");
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (15)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when an OS keyring backend is available on this host.</div></a>
<a class="vael-api-toc-item" href="#isavailableasync"><div class="vael-api-toc-name"><code>isAvailableAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Off-thread availability probe. The result is cached after the first call.</div></a>
<a class="vael-api-toc-item" href="#wipesecret"><div class="vael-api-toc-name"><code>wipeSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Zero <code>bytes</code>. Rejects SharedArrayBuffer views. JS-heap copies of secrets are not wiped by GC; call this when finished and do not assume t...</div></a>
<a class="vael-api-toc-item" href="#getsecret"><div class="vael-api-toc-name"><code>getSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously retrieve raw secret bytes for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#getsecretsync"><div class="vael-api-toc-name"><code>getSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously retrieve raw secret bytes for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#getsecretstring"><div class="vael-api-toc-name"><code>getSecretString</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously retrieve a UTF-8 secret string for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#getsecretstringsync"><div class="vael-api-toc-name"><code>getSecretStringSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously retrieve a UTF-8 secret string for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#savesecret"><div class="vael-api-toc-name"><code>saveSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously save or replace secret bytes/string for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#savesecretsync"><div class="vael-api-toc-name"><code>saveSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously save or replace secret bytes/string for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#removesecret"><div class="vael-api-toc-name"><code>removeSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously delete any stored secret for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#removesecretsync"><div class="vael-api-toc-name"><code>removeSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously delete any stored secret for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#listsecrets"><div class="vael-api-toc-name"><code>listSecrets</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list stored keyring metadata, optionally filtered by <code>service</code>.</div></a>
<a class="vael-api-toc-item" href="#listsecretssync"><div class="vael-api-toc-name"><code>listSecretsSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list stored keyring metadata, optionally filtered by <code>service</code>.</div></a>
<a class="vael-api-toc-item" href="#listaccounts"><div class="vael-api-toc-name"><code>listAccounts</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list distinct account names stored under <code>service</code>.</div></a>
<a class="vael-api-toc-item" href="#listaccountssync"><div class="vael-api-toc-name"><code>listAccountsSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list distinct account names stored under <code>service</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#keyringoptions"><div class="vael-api-toc-name"><code>KeyringOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Optional backend and metadata settings for keyring calls.</div></a>
<a class="vael-api-toc-item" href="#keyringentry"><div class="vael-api-toc-name"><code>KeyringEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Keyring metadata entry returned by <code>listSecrets</code> / <code>listSecretsSync</code> (never contains secret bytes).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#keyringbackend"><div class="vael-api-toc-name"><code>KeyringBackend</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Keyring backend selection (<code>&quot;auto&quot;</code> picks the host default).</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when an OS keyring backend is available on this host.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if supported and available, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:os/keyring";

console.log("OS keyring available:", isAvailable());
```

### isAvailableAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailableAsync(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Off-thread availability probe. The result is cached after the first call.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailableAsync } from "vael:os/keyring";
console.log(await isAvailableAsync());
```

### wipeSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> wipeSecret(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Zero `bytes`. Rejects SharedArrayBuffer views. JS-heap copies of secrets
are not wiped by GC; call this when finished and do not assume the previous
engine copy is gone.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bytes</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { wipeSecret } from "vael:os/keyring";
const bytes = new Uint8Array([1, 2, 3]);
wipeSecret(bytes);
```

### getSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecret(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keyringoptions">KeyringOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously retrieve raw secret bytes for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringoptions">KeyringOptions</a></code></td><td>Optional backend and metadata options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to a <code>Uint8Array</code>, or <code>null</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_KEYRING_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_KEYRING_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_KEYRING_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_KEYRING_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecret, isAvailable } from "vael:os/keyring";

if (isAvailable()) {
  const raw = await getSecret("my-app", "alice");
  console.log(raw?.byteLength ?? null);
}
```

### getSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretSync(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keyringoptions">KeyringOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously retrieve raw secret bytes for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringoptions">KeyringOptions</a></code></td><td>Optional backend and metadata options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span></code> — <code>Uint8Array</code>, or <code>null</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_KEYRING_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_KEYRING_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_KEYRING_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_KEYRING_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretSync, isAvailable } from "vael:os/keyring";

if (isAvailable()) {
  console.log(getSecretSync("my-app", "alice")?.byteLength ?? null);
}
```

### getSecretString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretString(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keyringoptions">KeyringOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously retrieve a UTF-8 secret string for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringoptions">KeyringOptions</a></code></td><td>Optional backend and metadata options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to the secret string, or <code>null</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_KEYRING_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_KEYRING_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_KEYRING_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_FORMAT&quot;</code> (non-UTF-8 secret payload), or <code>&quot;VAEL_KEYRING_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretString, isAvailable } from "vael:os/keyring";

if (isAvailable()) {
  console.log((await getSecretString("my-app", "alice")) !== null);
}
```

### getSecretStringSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretStringSync(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keyringoptions">KeyringOptions</a>,
): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously retrieve a UTF-8 secret string for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringoptions">KeyringOptions</a></code></td><td>Optional backend and metadata options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Secret string, or <code>null</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_KEYRING_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_KEYRING_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_KEYRING_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_FORMAT&quot;</code> (non-UTF-8 secret payload), or <code>&quot;VAEL_KEYRING_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretStringSync, isAvailable } from "vael:os/keyring";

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
  options?: <a class="vael-type-link" href="#keyringoptions">KeyringOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously save or replace secret bytes/string for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>secret</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>UTF-8 string or <code>Uint8Array</code> payload.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringoptions">KeyringOptions</a></code></td><td>Optional backend and metadata options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, <code>secret</code> is neither a string nor a <code>Uint8Array</code>, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_KEYRING_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_KEYRING_LIMIT_EXCEEDED&quot;</code> (payload exceeds <code>1 MiB</code> or quota), <code>&quot;VAEL_KEYRING_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_KEYRING_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, saveSecret } from "vael:os/keyring";

if (isAvailable()) {
  await saveSecret("my-app", "alice", "s3cr3t", { label: "My App" });
}
```

### saveSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> saveSecretSync(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  secret: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  options?: <a class="vael-type-link" href="#keyringoptions">KeyringOptions</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously save or replace secret bytes/string for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>secret</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>UTF-8 string or <code>Uint8Array</code> payload.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringoptions">KeyringOptions</a></code></td><td>Optional backend and metadata options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, <code>secret</code> is neither a string nor a <code>Uint8Array</code>, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_KEYRING_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_KEYRING_LIMIT_EXCEEDED&quot;</code> (payload exceeds <code>1 MiB</code> or quota), <code>&quot;VAEL_KEYRING_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_KEYRING_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, saveSecretSync } from "vael:os/keyring";

if (isAvailable()) {
  saveSecretSync("my-app", "alice", "s3cr3t");
}
```

### removeSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeSecret(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keyringoptions">KeyringOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously delete any stored secret for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringoptions">KeyringOptions</a></code></td><td>Optional backend and metadata options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_KEYRING_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_KEYRING_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_KEYRING_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_KEYRING_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, removeSecret } from "vael:os/keyring";

if (isAvailable()) {
  console.log(await removeSecret("my-app", "alice"));
}
```

### removeSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeSecretSync(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keyringoptions">KeyringOptions</a>,
): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously delete any stored secret for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringoptions">KeyringOptions</a></code></td><td>Optional backend and metadata options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_KEYRING_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_KEYRING_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_KEYRING_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_KEYRING_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, removeSecretSync } from "vael:os/keyring";

if (isAvailable()) {
  console.log(removeSecretSync("my-app", "alice"));
}
```

### listSecrets

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSecrets(
  service?: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keyringoptions">KeyringOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyringentry">KeyringEntry</a>[]&gt;;</code></pre>

Asynchronously list stored keyring metadata, optionally filtered by
`service`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional service filter.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringoptions">KeyringOptions</a></code></td><td>Optional backend and metadata options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyringentry">KeyringEntry</a>[]&gt;</code> — Promise resolving to an array of <code>KeyringEntry</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is provided and is not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_KEYRING_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_KEYRING_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_KEYRING_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_KEYRING_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listSecrets } from "vael:os/keyring";

if (isAvailable()) {
  console.log(await listSecrets("my-app"));
}
```

### listSecretsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSecretsSync(
  service?: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keyringoptions">KeyringOptions</a>,
): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyringentry">KeyringEntry</a>[];</code></pre>

Synchronously list stored keyring metadata, optionally filtered by
`service`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional service filter.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringoptions">KeyringOptions</a></code></td><td>Optional backend and metadata options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyringentry">KeyringEntry</a>[]</code> — Frozen array of <code>KeyringEntry</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is provided and is not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_KEYRING_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_KEYRING_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_KEYRING_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_KEYRING_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listSecretsSync } from "vael:os/keyring";

if (isAvailable()) {
  console.log(listSecretsSync("my-app"));
}
```

### listAccounts

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listAccounts(
  service: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keyringoptions">KeyringOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Asynchronously list distinct account names stored under `service`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringoptions">KeyringOptions</a></code></td><td>Optional backend and metadata options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;</code> — Promise resolving to an array of account names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_KEYRING_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_KEYRING_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_KEYRING_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_KEYRING_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listAccounts } from "vael:os/keyring";

if (isAvailable()) {
  console.log(await listAccounts("my-app"));
}
```

### listAccountsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listAccountsSync(
  service: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keyringoptions">KeyringOptions</a>,
): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Synchronously list distinct account names stored under `service`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringoptions">KeyringOptions</a></code></td><td>Optional backend and metadata options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Frozen array of account names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_KEYRING_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_KEYRING_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_KEYRING_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_KEYRING_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_KEYRING_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listAccountsSync } from "vael:os/keyring";

if (isAvailable()) {
  console.log(listAccountsSync("my-app"));
}
```

## Interfaces

### KeyringOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeyringOptions {
  backend?: <a class="vael-type-link" href="#keyringbackend">KeyringBackend</a>;
  label?: <span class="vael-tok-kw">string</span>;
  comment?: <span class="vael-tok-kw">string</span>;
  accessGroup?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Optional backend and metadata settings for keyring calls.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>backend</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyringbackend">KeyringBackend</a></code></td><td>Explicit backend override (defaults to <code>&quot;auto&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional human-readable label.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>comment</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional item comment (macOS Keychain).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>accessGroup</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional Keychain access group (macOS Keychain).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### KeyringEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeyringEntry {
  <span class="vael-tok-kw">readonly</span> service: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> account: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> label: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Keyring metadata entry returned by `listSecrets` / `listSecretsSync`
(never contains secret bytes).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>account</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Optional item label.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### KeyringBackend

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> KeyringBackend =
  | <span class="vael-tok-str">&quot;auto&quot;</span>
  | <span class="vael-tok-str">&quot;libsecret&quot;</span>
  | <span class="vael-tok-str">&quot;linux-kernel&quot;</span>
  | <span class="vael-tok-str">&quot;darwin-keychain&quot;</span>
  | <span class="vael-tok-str">&quot;win32-cred&quot;</span>;</code></pre>

Keyring backend selection (`"auto"` picks the host default).
