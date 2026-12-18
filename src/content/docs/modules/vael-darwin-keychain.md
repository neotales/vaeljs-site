---
title: "vael:darwin/keychain"
description: "macOS Keychain Services (`Security.framework`) generic password storage."
---

macOS Keychain Services (`Security.framework`) generic password storage.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
on macOS hosts. On non-macOS platforms, `isAvailable()` returns `false` and
operations reject/throw with `.code` `"VAEL_UNSUPPORTED_PLATFORM"`. Installs
no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:darwin/keychain"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-darwin</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> off macOS); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { getSecretString, isAvailable, removeSecret, saveSecret } from "vael:darwin/keychain";

if (isAvailable()) {
  await saveSecret("com.example.app", "alice", "token-xyz", { label: "Example" });
  console.log(await getSecretString("com.example.app", "alice"));
  await removeSecret("com.example.app", "alice");
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (13)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when macOS Keychain Services is supported on this host.</div></a>
<a class="vael-api-toc-item" href="#getsecret"><div class="vael-api-toc-name"><code>getSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously retrieve raw secret bytes for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#getsecretsync"><div class="vael-api-toc-name"><code>getSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously retrieve raw secret bytes for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#getsecretstring"><div class="vael-api-toc-name"><code>getSecretString</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously retrieve a UTF-8 secret string for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#getsecretstringsync"><div class="vael-api-toc-name"><code>getSecretStringSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously retrieve a UTF-8 secret string for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#savesecret"><div class="vael-api-toc-name"><code>saveSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously store or update secret bytes/string for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#savesecretsync"><div class="vael-api-toc-name"><code>saveSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously store or update secret bytes/string for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#removesecret"><div class="vael-api-toc-name"><code>removeSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously remove the Keychain entry for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#removesecretsync"><div class="vael-api-toc-name"><code>removeSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously remove the Keychain entry for <code>(service, account)</code>.</div></a>
<a class="vael-api-toc-item" href="#listsecrets"><div class="vael-api-toc-name"><code>listSecrets</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list generic password metadata in the Keychain.</div></a>
<a class="vael-api-toc-item" href="#listsecretssync"><div class="vael-api-toc-name"><code>listSecretsSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list generic password metadata in the Keychain.</div></a>
<a class="vael-api-toc-item" href="#listaccounts"><div class="vael-api-toc-name"><code>listAccounts</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list distinct account names stored under <code>service</code>.</div></a>
<a class="vael-api-toc-item" href="#listaccountssync"><div class="vael-api-toc-name"><code>listAccountsSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list distinct account names stored under <code>service</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#keychainoptions"><div class="vael-api-toc-name"><code>KeychainOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Optional Keychain Services item attributes.</div></a>
<a class="vael-api-toc-item" href="#keychainitem"><div class="vael-api-toc-name"><code>KeychainItem</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Keychain generic password metadata record returned by <code>listSecrets</code> / <code>listSecretsSync</code> (never contains secret bytes).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#keychainaccessible"><div class="vael-api-toc-name"><code>KeychainAccessible</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Keychain accessibility class (<code>kSecAttrAccessible</code>), accepted by <code>saveSecret</code> via <code>KeychainOptions.accessible</code>.</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when macOS Keychain Services is supported on this host.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on macOS hosts, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:darwin/keychain";

console.log("macOS Keychain available:", isAvailable());
```

### getSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecret(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keychainoptions">KeychainOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously retrieve raw secret bytes for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keychainoptions">KeychainOptions</a></code></td><td>Optional <code>accessGroup</code> filter.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to a <code>Uint8Array</code>, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_INTERACTION_REQUIRED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecret, isAvailable } from "vael:darwin/keychain";

if (isAvailable()) {
  const bytes = await getSecret("com.example.app", "alice");
  console.log(bytes?.byteLength ?? null);
}
```

### getSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretSync(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keychainoptions">KeychainOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously retrieve raw secret bytes for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keychainoptions">KeychainOptions</a></code></td><td>Optional <code>accessGroup</code> filter.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span></code> — <code>Uint8Array</code>, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_INTERACTION_REQUIRED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretSync, isAvailable } from "vael:darwin/keychain";

if (isAvailable()) {
  console.log(getSecretSync("com.example.app", "alice")?.byteLength ?? null);
}
```

### getSecretString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretString(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keychainoptions">KeychainOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously retrieve a UTF-8 secret string for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keychainoptions">KeychainOptions</a></code></td><td>Optional <code>accessGroup</code> filter.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to the secret string, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_INTERACTION_REQUIRED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_FORMAT&quot;</code> (non-UTF-8 secret payload), or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretString, isAvailable } from "vael:darwin/keychain";

if (isAvailable()) {
  console.log((await getSecretString("com.example.app", "alice")) !== null);
}
```

### getSecretStringSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretStringSync(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keychainoptions">KeychainOptions</a>,
): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously retrieve a UTF-8 secret string for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keychainoptions">KeychainOptions</a></code></td><td>Optional <code>accessGroup</code> filter.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Secret string, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_INTERACTION_REQUIRED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_FORMAT&quot;</code> (non-UTF-8 secret payload), or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretStringSync, isAvailable } from "vael:darwin/keychain";

if (isAvailable()) {
  console.log(getSecretStringSync("com.example.app", "alice") !== null);
}
```

### saveSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> saveSecret(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  secret: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  options?: <a class="vael-type-link" href="#keychainoptions">KeychainOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously store or update secret bytes/string for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>secret</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>UTF-8 string or <code>Uint8Array</code> payload.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keychainoptions">KeychainOptions</a></code></td><td>Optional <code>label</code>, <code>comment</code>, and <code>accessGroup</code> metadata.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, <code>secret</code> is neither a string nor a <code>Uint8Array</code>, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code> (payload exceeds <code>1 MiB</code>), <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_INTERACTION_REQUIRED&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, saveSecret } from "vael:darwin/keychain";

if (isAvailable()) {
  await saveSecret("com.example.app", "alice", "token-xyz", {
    label: "API Token",
  });
}
```

### saveSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> saveSecretSync(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  secret: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  options?: <a class="vael-type-link" href="#keychainoptions">KeychainOptions</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously store or update secret bytes/string for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>secret</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>UTF-8 string or <code>Uint8Array</code> payload.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keychainoptions">KeychainOptions</a></code></td><td>Optional <code>label</code>, <code>comment</code>, and <code>accessGroup</code> metadata.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, <code>secret</code> is neither a string nor a <code>Uint8Array</code>, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code> (payload exceeds <code>1 MiB</code>), <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_INTERACTION_REQUIRED&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, saveSecretSync } from "vael:darwin/keychain";

if (isAvailable()) {
  saveSecretSync("com.example.app", "alice", "token-xyz");
}
```

### removeSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeSecret(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keychainoptions">KeychainOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously remove the Keychain entry for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keychainoptions">KeychainOptions</a></code></td><td>Optional <code>accessGroup</code> filter.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_INTERACTION_REQUIRED&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, removeSecret } from "vael:darwin/keychain";

if (isAvailable()) {
  console.log(await removeSecret("com.example.app", "alice"));
}
```

### removeSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeSecretSync(
  service: <span class="vael-tok-kw">string</span>,
  account: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keychainoptions">KeychainOptions</a>,
): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously remove the Keychain entry for `(service, account)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>account</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keychainoptions">KeychainOptions</a></code></td><td>Optional <code>accessGroup</code> filter.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> or <code>account</code> is not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_INTERACTION_REQUIRED&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, removeSecretSync } from "vael:darwin/keychain";

if (isAvailable()) {
  console.log(removeSecretSync("com.example.app", "alice"));
}
```

### listSecrets

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSecrets(
  service?: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keychainoptions">KeychainOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keychainitem">KeychainItem</a>[]&gt;;</code></pre>

Asynchronously list generic password metadata in the Keychain.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional service filter.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keychainoptions">KeychainOptions</a></code></td><td>Optional <code>accessGroup</code> filter.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keychainitem">KeychainItem</a>[]&gt;</code> — Promise resolving to an array of <code>KeychainItem</code> metadata records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is provided and not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_INTERACTION_REQUIRED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code> (listing exceeds <code>16_384</code> entries), or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listSecrets } from "vael:darwin/keychain";

if (isAvailable()) {
  console.log(await listSecrets("com.example.app"));
}
```

### listSecretsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSecretsSync(
  service?: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keychainoptions">KeychainOptions</a>,
): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keychainitem">KeychainItem</a>[];</code></pre>

Synchronously list generic password metadata in the Keychain.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional service filter.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keychainoptions">KeychainOptions</a></code></td><td>Optional <code>accessGroup</code> filter.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keychainitem">KeychainItem</a>[]</code> — Frozen array of <code>KeychainItem</code> metadata records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is provided and not a string, or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_INTERACTION_REQUIRED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code> (listing exceeds <code>16_384</code> entries), or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listSecretsSync } from "vael:darwin/keychain";

if (isAvailable()) {
  console.log(listSecretsSync("com.example.app"));
}
```

### listAccounts

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listAccounts(
  service: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keychainoptions">KeychainOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Asynchronously list distinct account names stored under `service`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keychainoptions">KeychainOptions</a></code></td><td>Optional <code>accessGroup</code> filter.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;</code> — Promise resolving to an array of account names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_INTERACTION_REQUIRED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listAccounts } from "vael:darwin/keychain";

if (isAvailable()) {
  console.log(await listAccounts("com.example.app"));
}
```

### listAccountsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listAccountsSync(
  service: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#keychainoptions">KeychainOptions</a>,
): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Synchronously list distinct account names stored under `service`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keychainoptions">KeychainOptions</a></code></td><td>Optional <code>accessGroup</code> filter.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Frozen array of account names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string or <code>options</code> has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_INTERACTION_REQUIRED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listAccountsSync } from "vael:darwin/keychain";

if (isAvailable()) {
  console.log(listAccountsSync("com.example.app"));
}
```

## Interfaces

### KeychainOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeychainOptions {
  label?: <span class="vael-tok-kw">string</span>;
  comment?: <span class="vael-tok-kw">string</span>;
  accessGroup?: <span class="vael-tok-kw">string</span>;
  accessible?: <a class="vael-type-link" href="#keychainaccessible">KeychainAccessible</a>;
}</code></pre>

Optional Keychain Services item attributes.

`label` and `comment` are save-only: passing them to
`getSecret*` / `removeSecret*` / `listSecrets*` /
`listAccounts*` rejects with `"VAEL_DARWIN_INVALID_INPUT"`
instead of being silently ignored. `accessGroup` is a lookup
filter, and `accessible` is accepted on EVERY operation
(`saveSecret*`, `getSecret*`, `removeSecret*`, `listSecrets*`,
`listAccounts*`) as a Data Protection keychain selector, so
the exact options used for save work symmetrically for
get/remove/list.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable item label (<code>kSecAttrLabel</code>). Save-only.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>comment</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional item comment (<code>kSecAttrComment</code>). Save-only.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>accessGroup</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional Keychain access group (<code>kSecAttrAccessGroup</code>).<br><br>Whenever <code>accessGroup</code> (or an explicit <code>accessible</code>) is present on ANY operation (<code>saveSecret*</code>, <code>getSecret*</code>, <code>removeSecret*</code>, <code>listSecrets*</code>, <code>listAccounts*</code>), the operation sets <code>kSecUseDataProtectionKeychain = true</code>: macOS silently strips <code>kSecAttrAccessGroup</code> on the legacy file-based keychain unless the data-protection keychain is selected, so an unscoped query could otherwise silently hit unscoped legacy items instead of the scoped ones. The data-protection keychain requires a code-signed entitlement on macOS; an unsigned CLI binary fails with <code>errSecMissingEntitlement</code> (<code>-34018</code>), surfaced as <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>accessible</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keychainaccessible">KeychainAccessible</a></code></td><td>Accessibility class (<code>kSecAttrAccessible</code>). Accepted on every operation: on save it sets the item's accessibility class (when omitted, <code>&quot;whenUnlockedThisDeviceOnly&quot;</code> is applied explicitly on add — device-bound, unlocked-only — and updates leave accessibility unchanged unless this is set; background agents that must read after reboot typically need <code>&quot;afterFirstUnlockThisDeviceOnly&quot;</code>); on <code>get</code>/<code>remove</code>/ <code>list</code>/<code>list_accounts</code> it selects the Data Protection keychain exactly as on save, so symmetric options round-trip.<br><br>When explicitly set, the operation also sets <code>kSecUseDataProtectionKeychain = true</code>, because macOS's legacy file-based keychain ignores accessibility classes entirely (and silently strips <code>accessGroup</code> — see <code>accessGroup</code>). The data-protection keychain requires a code-signed entitlement on macOS; an unsigned CLI binary fails with <code>errSecMissingEntitlement</code> (<code>-34018</code>), surfaced as <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>. Omit <code>accessible</code> (the default, with no <code>accessGroup</code>) to stay on the legacy keychain, which works unsigned but does not enforce the accessibility class.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### KeychainItem

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeychainItem {
  <span class="vael-tok-kw">readonly</span> service: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> account: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> label: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> comment: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> accessGroup: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Keychain generic password metadata record returned by `listSecrets` /
`listSecretsSync` (never contains secret bytes).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service attribute (<code>kSecAttrService</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>account</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account attribute (<code>kSecAttrAccount</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Optional label (<code>kSecAttrLabel</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>comment</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Optional comment (<code>kSecAttrComment</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>accessGroup</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Optional access group (<code>kSecAttrAccessGroup</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### KeychainAccessible

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> KeychainAccessible =
  | <span class="vael-tok-str">&quot;whenUnlocked&quot;</span>
  | <span class="vael-tok-str">&quot;whenUnlockedThisDeviceOnly&quot;</span>
  | <span class="vael-tok-str">&quot;afterFirstUnlock&quot;</span>
  | <span class="vael-tok-str">&quot;afterFirstUnlockThisDeviceOnly&quot;</span>;</code></pre>

Keychain accessibility class (`kSecAttrAccessible`), accepted by
`saveSecret` via `KeychainOptions.accessible`.
