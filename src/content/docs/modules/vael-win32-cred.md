---
title: "vael:win32/cred"
description: "Windows Credential Manager (`advapi32.dll`) generic credential storage."
---

Windows Credential Manager (`advapi32.dll`) generic credential storage.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
(not exposed in `wasm32` or `virtual-fs` sandboxes). On non-Windows hosts,
`isAvailable()` returns `false` and credential operations reject/throw with
`code: "VAEL_UNSUPPORTED_PLATFORM"`. Uses the `{service}/{account}` target
naming convention (with an optional explicit `targetName` override) and
scrubs secret bytes on drop. Installs no globals.

Note on naming/shape vs the portable facade: this module takes a
target bag (`{ service, account }`) as its first argument, unlike
`vael:os/keyring` which takes positional `(service, account, ...)`.
Entry `service`/`account` are nullable here (explicit
`targetName` credentials may have neither) and entries carry
extra fields (`targetName`, `comment`, `persistence`, `userName`)
that the facade does not expose. Verb naming follows the family
convention documented per module (`removeSecret` here,
`deleteService`/`deleteTask`/`deleteKey` in sibling modules).

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:win32/cred"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-win32</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> and operations throw <code>VAEL_UNSUPPORTED_PLATFORM</code> off Windows); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import {
  getSecretString,
  isAvailable,
  listAccounts,
  removeSecret,
  saveSecret,
} from "vael:win32/cred";

if (isAvailable()) {
  await saveSecret({ service: "vael-cli", account: "ci-bot" }, "token-xyz");
  console.log(await listAccounts("vael-cli"));
  console.log(await getSecretString({ service: "vael-cli", account: "ci-bot" }));
  await removeSecret({ service: "vael-cli", account: "ci-bot" });
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (13)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when running on Windows where Credential Manager APIs are available.</div></a>
<a class="vael-api-toc-item" href="#getsecret"><div class="vael-api-toc-name"><code>getSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read a generic credential and its secret bytes.</div></a>
<a class="vael-api-toc-item" href="#getsecretsync"><div class="vael-api-toc-name"><code>getSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read a generic credential and its secret bytes.</div></a>
<a class="vael-api-toc-item" href="#getsecretstring"><div class="vael-api-toc-name"><code>getSecretString</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read a generic credential decoded as UTF-8 text.</div></a>
<a class="vael-api-toc-item" href="#getsecretstringsync"><div class="vael-api-toc-name"><code>getSecretStringSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read a generic credential decoded as UTF-8 text.</div></a>
<a class="vael-api-toc-item" href="#savesecret"><div class="vael-api-toc-name"><code>saveSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously store or update a generic credential in Windows Credential Manager.</div></a>
<a class="vael-api-toc-item" href="#savesecretsync"><div class="vael-api-toc-name"><code>saveSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously store or update a generic credential in Windows Credential Manager.</div></a>
<a class="vael-api-toc-item" href="#removesecret"><div class="vael-api-toc-name"><code>removeSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously delete a generic credential.</div></a>
<a class="vael-api-toc-item" href="#removesecretsync"><div class="vael-api-toc-name"><code>removeSecretSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously delete a generic credential.</div></a>
<a class="vael-api-toc-item" href="#listsecrets"><div class="vael-api-toc-name"><code>listSecrets</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously enumerate stored generic credentials (metadata only).</div></a>
<a class="vael-api-toc-item" href="#listsecretssync"><div class="vael-api-toc-name"><code>listSecretsSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously enumerate stored generic credentials (metadata only).</div></a>
<a class="vael-api-toc-item" href="#listaccounts"><div class="vael-api-toc-name"><code>listAccounts</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list account names stored under <code>service</code> (<code>&quot;{service}/{account}&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#listaccountssync"><div class="vael-api-toc-name"><code>listAccountsSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list account names stored under <code>service</code> (<code>&quot;{service}/{account}&quot;</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#credtarget"><div class="vael-api-toc-name"><code>CredTarget</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Target selector identifying a generic Windows credential either by <code>targetName</code> or by <code>(service, account)</code> (<code>&quot;{service}/{account}&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#savesecretoptions"><div class="vael-api-toc-name"><code>SaveSecretOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options for saving a generic credential via <code>saveSecret</code> / <code>saveSecretSync</code>.</div></a>
<a class="vael-api-toc-item" href="#credentry"><div class="vael-api-toc-name"><code>CredEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Enumerated generic credential metadata (secret payload omitted).</div></a>
<a class="vael-api-toc-item" href="#credsecret"><div class="vael-api-toc-name"><code>CredSecret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Retrieved generic credential record including raw secret bytes.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#credpersistence"><div class="vael-api-toc-name"><code>CredPersistence</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Windows Credential Manager persistence scope (<code>CRED_PERSIST_*</code>). Unrecognized OS values surface as <code></code> <code>unknown(&lt;raw u32&gt;)</code> <code></code> and round-t...</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when running on Windows where Credential Manager APIs are available.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on Windows, <code>false</code> on all other operating systems.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:win32/cred";

if (!isAvailable()) {
  console.log("Credential Manager unavailable on this OS");
}
```

### getSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecret(target: <a class="vael-type-link" href="#credtarget">CredTarget</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#credsecret">CredSecret</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously read a generic credential and its secret bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#credtarget">CredTarget</a></code></td><td>Target selector (<code>targetName</code> or <code>service</code> + <code>account</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#credsecret">CredSecret</a> | <span class="vael-tok-kw">null</span>&gt;</code> — Credential record with secret bytes, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid target/service/options, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if credential enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Credential Manager failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecret } from "vael:win32/cred";

const entry = await getSecret({ service: "vael-cli", account: "ci-bot" });
console.log(entry?.secret.byteLength ?? 0);
```

### getSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretSync(target: <a class="vael-type-link" href="#credtarget">CredTarget</a>): <a class="vael-type-link" href="#credsecret">CredSecret</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously read a generic credential and its secret bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#credtarget">CredTarget</a></code></td><td>Target selector (<code>targetName</code> or <code>service</code> + <code>account</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#credsecret">CredSecret</a> | <span class="vael-tok-kw">null</span></code> — Credential record with secret bytes, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid target/service/options, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if credential enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Credential Manager failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretSync } from "vael:win32/cred";

const entry = getSecretSync({ targetName: "my-app/api-key" });
console.log(entry !== null);
```

### getSecretString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretString(target: <a class="vael-type-link" href="#credtarget">CredTarget</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously read a generic credential decoded as UTF-8 text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#credtarget">CredTarget</a></code></td><td>Target selector (<code>targetName</code> or <code>service</code> + <code>account</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;</code> — Secret UTF-8 string, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid target/service/options, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if credential enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Credential Manager failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretString } from "vael:win32/cred";

const token = await getSecretString({ service: "vael-cli", account: "ci-bot" });
console.log(token !== null);
```

### getSecretStringSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSecretStringSync(target: <a class="vael-type-link" href="#credtarget">CredTarget</a>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously read a generic credential decoded as UTF-8 text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#credtarget">CredTarget</a></code></td><td>Target selector (<code>targetName</code> or <code>service</code> + <code>account</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Secret UTF-8 string, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid target/service/options, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if credential enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Credential Manager failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSecretStringSync } from "vael:win32/cred";

const token = getSecretStringSync({ service: "vael-cli", account: "ci-bot" });
console.log(token !== null);
```

### saveSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> saveSecret(
  options: <a class="vael-type-link" href="#savesecretoptions">SaveSecretOptions</a>,
  secret: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously store or update a generic credential in Windows Credential Manager.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#savesecretoptions">SaveSecretOptions</a></code></td><td>Target and persistence options.</td></tr><tr><td><code>secret</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Secret string or bytes (up to 2,560 bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>RangeError</code> — if a secret exceeds 2,560 bytes (<code>CRED_MAX_CREDENTIAL_BLOB_SIZE</code>).</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid target/service/options, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if credential enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Credential Manager failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { saveSecret } from "vael:win32/cred";

await saveSecret(
  { service: "vael-cli", account: "ci-bot", persistence: "local-machine" },
  "secret-value",
);
```

### saveSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> saveSecretSync(
  options: <a class="vael-type-link" href="#savesecretoptions">SaveSecretOptions</a>,
  secret: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously store or update a generic credential in Windows Credential Manager.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#savesecretoptions">SaveSecretOptions</a></code></td><td>Target and persistence options.</td></tr><tr><td><code>secret</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Secret string or bytes (up to 2,560 bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>RangeError</code> — if a secret exceeds 2,560 bytes (<code>CRED_MAX_CREDENTIAL_BLOB_SIZE</code>).</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid target/service/options, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if credential enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Credential Manager failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { saveSecretSync } from "vael:win32/cred";

saveSecretSync({ service: "vael-cli", account: "ci-bot" }, new Uint8Array([1, 2, 3]));
```

### removeSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeSecret(target: <a class="vael-type-link" href="#credtarget">CredTarget</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously delete a generic credential.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#credtarget">CredTarget</a></code></td><td>Target selector (<code>targetName</code> or <code>service</code> + <code>account</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — <code>true</code> if deleted, <code>false</code> if the credential did not exist.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid target/service/options, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if credential enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Credential Manager failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { removeSecret } from "vael:win32/cred";

const removed = await removeSecret({ service: "vael-cli", account: "ci-bot" });
console.log(removed);
```

### removeSecretSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeSecretSync(target: <a class="vael-type-link" href="#credtarget">CredTarget</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously delete a generic credential.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#credtarget">CredTarget</a></code></td><td>Target selector (<code>targetName</code> or <code>service</code> + <code>account</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if deleted, <code>false</code> if the credential did not exist.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid target/service/options, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if credential enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Credential Manager failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { removeSecretSync } from "vael:win32/cred";

console.log(removeSecretSync({ targetName: "vael-cli/ci-bot" }));
```

### listSecrets

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSecrets(service?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#credentry">CredEntry</a>[]&gt;;</code></pre>

Asynchronously enumerate stored generic credentials (metadata only).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional service prefix filter (<code>&quot;{service}/*&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#credentry">CredEntry</a>[]&gt;</code> — Array of credential metadata descriptors.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid target/service/options, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if credential enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Credential Manager failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listSecrets } from "vael:win32/cred";

const items = await listSecrets("vael-cli");
console.log(items.map((item) => item.targetName));
```

### listSecretsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSecretsSync(service?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#credentry">CredEntry</a>[];</code></pre>

Synchronously enumerate stored generic credentials (metadata only).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional service prefix filter (<code>&quot;{service}/*&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#credentry">CredEntry</a>[]</code> — Array of credential metadata descriptors.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid target/service/options, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if credential enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Credential Manager failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listSecretsSync } from "vael:win32/cred";

console.log(listSecretsSync().length);
```

### listAccounts

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listAccounts(service: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Asynchronously list account names stored under `service` (`"{service}/{account}"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service prefix name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;</code> — Account names registered for <code>service</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid target/service/options, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if credential enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Credential Manager failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listAccounts } from "vael:win32/cred";

const accounts = await listAccounts("vael-cli");
console.log(accounts);
```

### listAccountsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listAccountsSync(service: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Synchronously list account names stored under `service` (`"{service}/{account}"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service prefix name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Account names registered for <code>service</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid target/service/options, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if credential enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Credential Manager failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listAccountsSync } from "vael:win32/cred";

console.log(listAccountsSync("vael-cli"));
```

## Interfaces

### CredTarget

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CredTarget {
  targetName?: <span class="vael-tok-kw">string</span>;
  service?: <span class="vael-tok-kw">string</span>;
  account?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Target selector identifying a generic Windows credential either by
`targetName` or by `(service, account)` (`"{service}/{account}"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>targetName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Explicit Credential Manager <code>TargetName</code> overriding <code>service</code>/<code>account</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Logical service name combined with <code>account</code> as <code>&quot;{service}/{account}&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>account</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Logical account name combined with <code>service</code> as <code>&quot;{service}/{account}&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### SaveSecretOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SaveSecretOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#credtarget">CredTarget</a> {
  userName?: <span class="vael-tok-kw">string</span>;
  comment?: <span class="vael-tok-kw">string</span>;
  persistence?: <a class="vael-type-link" href="#credpersistence">CredPersistence</a>;
}</code></pre>

Options for saving a generic credential via `saveSecret` / `saveSecretSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>userName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional <code>UserName</code> metadata stored on the credential (defaults to <code>account</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>comment</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional human-readable comment attached to the credential.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>persistence</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#credpersistence">CredPersistence</a></code></td><td>Credential persistence scope (default: <code>&quot;local-machine&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### CredEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CredEntry {
  <span class="vael-tok-kw">readonly</span> targetName: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> service: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> account: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> userName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> comment: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> persistence: <a class="vael-type-link" href="#credpersistence">CredPersistence</a>;
  <span class="vael-tok-kw">readonly</span> lastWrittenUnixMs: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Enumerated generic credential metadata (secret payload omitted).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>targetName</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Full Credential Manager <code>TargetName</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Parsed service prefix when <code>targetName</code> follows <code>&quot;{service}/{account}&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>account</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Parsed account suffix when <code>targetName</code> follows <code>&quot;{service}/{account}&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>userName</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Stored <code>UserName</code> metadata field, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>comment</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Stored <code>Comment</code> metadata field, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>persistence</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#credpersistence">CredPersistence</a></code></td><td>Credential persistence scope.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>lastWrittenUnixMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Last modification timestamp in Unix epoch milliseconds, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### CredSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CredSecret <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#credentry">CredEntry</a> {
  <span class="vael-tok-kw">readonly</span> secret: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
}</code></pre>

Retrieved generic credential record including raw secret bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>secret</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Raw secret payload bytes (maximum 2,560 bytes per Windows Credential Manager limits).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### CredPersistence

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CredPersistence =
  | <span class="vael-tok-str">&quot;session&quot;</span>
  | <span class="vael-tok-str">&quot;local-machine&quot;</span>
  | <span class="vael-tok-str">&quot;enterprise&quot;</span>
  | `<span class="vael-tok-kw">unknown</span>(${<span class="vael-tok-kw">number</span>})`;</code></pre>

Windows Credential Manager persistence scope (`CRED_PERSIST_*`).
Unrecognized OS values surface as `` `unknown(<raw u32>)` `` and
round-trip verbatim on save; they are never silently reported
as `"local-machine"`.
