---
title: "vael:age"
description: "X25519 binary age v1 encryption, decryption, and keypair utilities."
---

X25519 binary age v1 encryption, decryption, and keypair utilities.

Available in the `vjs` (`vaeljs`) runtime only; absent in `vjs-lite`.
Supports single-recipient binary age v1 encryption and authenticated
decryption up to 8 MiB of plaintext.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:age"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code> (absent in <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { decrypt, encrypt, generateIdentity } from "vael:age";

const { identity, recipient } = generateIdentity();
const plaintext = new Uint8Array([115, 101, 99, 114, 101, 116]);
const ciphertext = encrypt(recipient, plaintext);
const recovered = decrypt(identity, ciphertext);
console.log(recovered.length === plaintext.length);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#generateidentity"><div class="vael-api-toc-name"><code>generateIdentity</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generate a new X25519 identity and its matching recipient using the OS CSPRNG.</div></a>
<a class="vael-api-toc-item" href="#identitytorecipient"><div class="vael-api-toc-name"><code>identityToRecipient</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Derive the Bech32 X25519 <code>age1...</code> recipient for an <code>AGE-SECRET-KEY-1...</code> identity.</div></a>
<a class="vael-api-toc-item" href="#encrypt"><div class="vael-api-toc-name"><code>encrypt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously encrypt <code>plaintext</code> to one X25519 <code>recipient</code> as a binary age v1 file.</div></a>
<a class="vael-api-toc-item" href="#decrypt"><div class="vael-api-toc-name"><code>decrypt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously verify and decrypt a binary age v1 file using one X25519 <code>identity</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#ageidentity"><div class="vael-api-toc-name"><code>AgeIdentity</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generated X25519 age keypair in standard Bech32 text form.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#ageerrorcode"><div class="vael-api-toc-name"><code>AgeErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error codes thrown by <code>vael:age</code> operations on <code>Error.code</code>.</div></a>
</div></div>
</div>

## Functions

### generateIdentity

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> generateIdentity(): <a class="vael-type-link" href="#ageidentity">AgeIdentity</a>;</code></pre>

Generate a new X25519 identity and its matching recipient using the OS CSPRNG.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#ageidentity">AgeIdentity</a></code> — A <code>{ identity, recipient }</code> pair (<code>AGE-SECRET-KEY-1...</code> / <code>age1...</code>).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>code = &quot;VAEL_AGE_RANDOM&quot;</code> when the OS CSPRNG fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { generateIdentity } from "vael:age";

const keypair = generateIdentity();
console.log(keypair.recipient.startsWith("age1"));
```

### identityToRecipient

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> identityToRecipient(identity: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Derive the Bech32 X25519 `age1...` recipient for an `AGE-SECRET-KEY-1...`
identity.

Leading and trailing whitespace is trimmed; input is bounded to 512 bytes.
Non-X25519 identities (such as post-quantum keys) fail with
`VAEL_AGE_UNSUPPORTED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>identity</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bech32 X25519 identity string (max 512 bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — The corresponding <code>age1...</code> Bech32 public recipient string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>identity</code> is not a string or arity is wrong.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_AGE_IDENTITY&quot;</code>, <code>&quot;VAEL_AGE_UNSUPPORTED&quot;</code>, or <code>&quot;VAEL_AGE_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { generateIdentity, identityToRecipient } from "vael:age";

const { identity, recipient } = generateIdentity();
console.log(identityToRecipient(identity) === recipient);
```

### encrypt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> encrypt(recipient: <span class="vael-tok-kw">string</span>, plaintext: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously encrypt `plaintext` to one X25519 `recipient` as a binary
age v1 file.

Limits: `plaintext` is at most 8 MiB (`8_388_608` bytes) and ciphertext at
most 9 MiB (`9_437_184` bytes). ASCII armor, passphrases, and SSH keys are
not supported.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>recipient</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bech32 X25519 recipient string (<code>age1...</code>).</td></tr><tr><td><code>plaintext</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Attached <code>Uint8Array</code> of at most 8 MiB.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Binary age v1 ciphertext bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when an argument has the wrong type or arity is wrong.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_AGE_RECIPIENT&quot;</code>, <code>&quot;VAEL_AGE_UNSUPPORTED&quot;</code>, <code>&quot;VAEL_AGE_LIMIT&quot;</code>, <code>&quot;VAEL_AGE_RANDOM&quot;</code>, <code>&quot;VAEL_AGE_DETACHED&quot;</code>, or <code>&quot;VAEL_AGE_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { encrypt, generateIdentity } from "vael:age";

const { recipient } = generateIdentity();
const ciphertext = encrypt(recipient, new Uint8Array([1, 2, 3, 4]));
console.log(ciphertext.byteLength > 0);
```

### decrypt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> decrypt(identity: <span class="vael-tok-kw">string</span>, ciphertext: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously verify and decrypt a binary age v1 file using one X25519
`identity`.

Authenticates the header MAC and every payload chunk tag before returning
plaintext. Limits: `ciphertext` is at most 9 MiB and recovered plaintext
at most 8 MiB.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>identity</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bech32 X25519 identity string (<code>AGE-SECRET-KEY-1...</code>).</td></tr><tr><td><code>ciphertext</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Attached <code>Uint8Array</code> containing a binary age v1 file.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Authenticated plaintext bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when an argument has the wrong type or arity is wrong.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_AGE_AUTH&quot;</code>, <code>&quot;VAEL_AGE_FORMAT&quot;</code>, <code>&quot;VAEL_AGE_IDENTITY&quot;</code>, <code>&quot;VAEL_AGE_IDENTITY_MISMATCH&quot;</code>, <code>&quot;VAEL_AGE_UNSUPPORTED&quot;</code>, <code>&quot;VAEL_AGE_LIMIT&quot;</code>, <code>&quot;VAEL_AGE_DETACHED&quot;</code>, or <code>&quot;VAEL_AGE_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { decrypt, encrypt, generateIdentity } from "vael:age";

const { identity, recipient } = generateIdentity();
const sealed = encrypt(recipient, new Uint8Array([42]));
const plain = decrypt(identity, sealed);
console.log(plain[0]);
```

## Interfaces

### AgeIdentity

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AgeIdentity {
  identity: <span class="vael-tok-kw">string</span>;
  recipient: <span class="vael-tok-kw">string</span>;
}</code></pre>

Generated X25519 age keypair in standard Bech32 text form.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>identity</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Secret identity string (<code>AGE-SECRET-KEY-1...</code>). Keep confidential.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>recipient</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Public recipient string (<code>age1...</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

## Type Aliases

### AgeErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AgeErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_AGE_IDENTITY&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_RECIPIENT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_UNSUPPORTED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_FORMAT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_IDENTITY_MISMATCH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_AUTH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_DETACHED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_RANDOM&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_INTERNAL&quot;</span>;</code></pre>

Error codes thrown by `vael:age` operations on `Error.code`.
