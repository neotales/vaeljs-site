---
title: "vael:crypto"
description: "Symmetric AES-256 encryption, SHA-2 hashes/HMACs, PBKDF2, bcrypt, and Shamir secret sharing."
---

Symmetric AES-256 encryption, SHA-2 hashes/HMACs, PBKDF2, bcrypt, and Shamir secret sharing.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:crypto"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code> (20 exports) and <code>vaeljs-lite-core</code> (13 sync exports)</div>
  <div class="vael-api-note">Seven <code>*Async</code> worker-pool helpers (<code>hashAsync</code>, <code>hmacAsync</code>, <code>pbkdf2Async</code>, <code>bcryptHashAsync</code>, <code>bcryptVerifyAsync</code>, <code>shamirSplitAsync</code>, <code>shamirCombineAsync</code>) are V8-only (<code>vjs</code>).</div>
</div>

## Example

```ts
import { createHash, decrypt, encrypt, generateEnvelopeKey } from "vael:crypto";

const key = generateEnvelopeKey();
const aad = new TextEncoder().encode("session-v1");
const envelope = encrypt(key, new TextEncoder().encode("secret"), aad);
const plaintext = decrypt(key, envelope, aad);

const digest = createHash("sha256").update(plaintext).digest("hex");
console.log(digest);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (20)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#generateenvelopekey"><div class="vael-api-toc-name"><code>generateEnvelopeKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generate a 32-byte AES-256 key from the operating system CSPRNG.</div></a>
<a class="vael-api-toc-item" href="#randombytes"><div class="vael-api-toc-name"><code>randomBytes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously read <code>length</code> bytes (<code>0..=8_388_608</code>) from the OS CSPRNG.</div></a>
<a class="vael-api-toc-item" href="#encrypt"><div class="vael-api-toc-name"><code>encrypt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously encrypt <code>plaintext</code> (max 8 MiB) into a versioned NEO1 AES-256-GCM envelope with a fresh random 96-bit nonce.</div></a>
<a class="vael-api-toc-item" href="#decrypt"><div class="vael-api-toc-name"><code>decrypt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously verify and decrypt a NEO1 AES-256-GCM envelope.</div></a>
<a class="vael-api-toc-item" href="#createencryptor"><div class="vael-api-toc-name"><code>createEncryptor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a bounded stateful encryptor for <code>&quot;aes-256-cbc&quot;</code> or <code>&quot;aes-256-gcm&quot;</code>.</div></a>
<a class="vael-api-toc-item" href="#createdecryptor"><div class="vael-api-toc-name"><code>createDecryptor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a bounded stateful decryptor for <code>&quot;aes-256-cbc&quot;</code> or <code>&quot;aes-256-gcm&quot;</code>.</div></a>
<a class="vael-api-toc-item" href="#createhash"><div class="vael-api-toc-name"><code>createHash</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a synchronous incremental SHA-2 hash (<code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#createhmac"><div class="vael-api-toc-name"><code>createHmac</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a synchronous incremental HMAC (<code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#hashasync"><div class="vael-api-toc-name"><code>hashAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compute a one-shot SHA-2 digest on the bounded worker pool (max 64 pending jobs / 64 MiB total across async crypto workers; input max 16...</div></a>
<a class="vael-api-toc-item" href="#hmacasync"><div class="vael-api-toc-name"><code>hmacAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compute a one-shot HMAC digest on the bounded worker pool (max 64 pending jobs / 64 MiB total).</div></a>
<a class="vael-api-toc-item" href="#pbkdf2"><div class="vael-api-toc-name"><code>pbkdf2</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously derive key material using PBKDF2-HMAC-SHA2.</div></a>
<a class="vael-api-toc-item" href="#pbkdf2async"><div class="vael-api-toc-name"><code>pbkdf2Async</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Derive key material using PBKDF2-HMAC-SHA2 on the bounded worker pool.</div></a>
<a class="vael-api-toc-item" href="#bcrypthash"><div class="vael-api-toc-name"><code>bcryptHash</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously hash a password with bcrypt, returning a 60-character <code>$2b$</code> modular-crypt string.</div></a>
<a class="vael-api-toc-item" href="#bcrypthashasync"><div class="vael-api-toc-name"><code>bcryptHashAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Hash a password with bcrypt on the bounded worker pool (<code>$2b$</code> format, max 72 bytes, <code>cost</code> in <code>4..=16</code>, default <code>10</code>).</div></a>
<a class="vael-api-toc-item" href="#bcryptverify"><div class="vael-api-toc-name"><code>bcryptVerify</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously verify <code>password</code> against a <code>$2a$</code>/<code>$2b$</code>/<code>$2y$</code> bcrypt hash in constant time.</div></a>
<a class="vael-api-toc-item" href="#bcryptverifyasync"><div class="vael-api-toc-name"><code>bcryptVerifyAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Verify <code>password</code> against a bcrypt hash on the bounded worker pool.</div></a>
<a class="vael-api-toc-item" href="#shamirsplit"><div class="vael-api-toc-name"><code>shamirSplit</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously split <code>secret</code> into <code>shareCount</code> GF(256) Shamir shares requiring <code>threshold</code> shares to reconstruct.</div></a>
<a class="vael-api-toc-item" href="#shamirsplitasync"><div class="vael-api-toc-name"><code>shamirSplitAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Split <code>secret</code> into GF(256) Shamir shares on the bounded worker pool.</div></a>
<a class="vael-api-toc-item" href="#shamircombine"><div class="vael-api-toc-name"><code>shamirCombine</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously reconstruct a secret from GF(256) Shamir shares.</div></a>
<a class="vael-api-toc-item" href="#shamircombineasync"><div class="vael-api-toc-name"><code>shamirCombineAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Reconstruct a secret from GF(256) Shamir shares on the bounded worker pool.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#cipheroptions"><div class="vael-api-toc-name"><code>CipherOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>createEncryptor</code> and <code>createDecryptor</code> (<code>aes-256-cbc</code> only; <code>aes-256-gcm</code> accepts no options).</div></a>
<a class="vael-api-toc-item" href="#shamirshare"><div class="vael-api-toc-name"><code>ShamirShare</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Frozen share record produced by <code>shamirSplit</code> / <code>shamirSplitAsync</code> and consumed by <code>shamirCombine</code> / <code>shamirCombineAsync</code>.</div></a>
<a class="vael-api-toc-item" href="#cipher"><div class="vael-api-toc-name"><code>Cipher</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Bounded, stateful synchronous AES-256-CBC or AES-256-GCM cipher returned by <code>createEncryptor</code> or <code>createDecryptor</code>.</div></a>
<a class="vael-api-toc-item" href="#hash"><div class="vael-api-toc-name"><code>Hash</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronous incremental SHA-2 hash or HMAC returned by <code>createHash</code> or <code>createHmac</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#hashalgorithm"><div class="vael-api-toc-name"><code>HashAlgorithm</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Supported SHA-2 hash and HMAC algorithms (case-insensitive).</div></a>
<a class="vael-api-toc-item" href="#cipheralgorithm"><div class="vael-api-toc-name"><code>CipherAlgorithm</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Supported symmetric cipher algorithms (case-insensitive).</div></a>
<a class="vael-api-toc-item" href="#inputencoding"><div class="vael-api-toc-name"><code>InputEncoding</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Supported string input encoding (UTF-8 only, case-insensitive).</div></a>
<a class="vael-api-toc-item" href="#digestencoding"><div class="vael-api-toc-name"><code>DigestEncoding</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Supported digest output encodings (case-insensitive).</div></a>
<a class="vael-api-toc-item" href="#cryptoerrorcode"><div class="vael-api-toc-name"><code>CryptoErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error codes reported on <code>Error.code</code> by <code>vael:crypto</code> operations.</div></a>
</div></div>
</div>

## Functions

### generateEnvelopeKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> generateEnvelopeKey(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Generate a 32-byte AES-256 key from the operating system CSPRNG.

Retire keys well before `2^32` encryptions under AES-GCM.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>code = &quot;VAEL_CRYPTO_RANDOM&quot;</code> when the CSPRNG fails.</li></ul></div>

### randomBytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> randomBytes(length: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously read `length` bytes (`0..=8_388_608`) from the OS CSPRNG.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Non-negative integer up to 8 MiB (<code>8_388_608</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>length</code> is not a number or arity is wrong.</li><li><code>RangeError</code> — when <code>length</code> is not an integer in <code>0..=8_388_608</code>.</li><li><code>Error</code> — with <code>code = &quot;VAEL_CRYPTO_RANDOM&quot;</code> when the CSPRNG fails.</li></ul></div>

### encrypt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> encrypt(
  key: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  plaintext: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  associatedData?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously encrypt `plaintext` (max 8 MiB) into a versioned NEO1
AES-256-GCM envelope with a fresh random 96-bit nonce.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Exactly 32 bytes.</td></tr><tr><td><code>plaintext</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Up to 8 MiB (<code>8_388_608</code> bytes).</td></tr><tr><td><code>associatedData</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Optional authenticated non-encrypted bytes (max 8 MiB).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or arity.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_KEY&quot;</code>, <code>&quot;VAEL_CRYPTO_RANDOM&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, or <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>.</li></ul></div>

### decrypt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> decrypt(
  key: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  envelope: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  associatedData?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously verify and decrypt a NEO1 AES-256-GCM envelope.

Returns no plaintext when tag verification fails.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Exactly 32 bytes.</td></tr><tr><td><code>envelope</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Up to 8 MiB + 34 bytes.</td></tr><tr><td><code>associatedData</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Must match the value passed to <code>encrypt</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or arity.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_AUTH&quot;</code>, <code>&quot;VAEL_CRYPTO_FORMAT&quot;</code>, <code>&quot;VAEL_CRYPTO_KEY&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, or <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>.</li></ul></div>

### createEncryptor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createEncryptor(
  algorithm: <a class="vael-type-link" href="#cipheralgorithm">CipherAlgorithm</a>,
  key: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  iv: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  options?: <a class="vael-type-link" href="#cipheroptions">CipherOptions</a>,
): <a class="vael-type-link" href="#cipher">Cipher</a>;</code></pre>

Create a bounded stateful encryptor for `"aes-256-cbc"` or `"aes-256-gcm"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cipheralgorithm">CipherAlgorithm</a></code></td><td><code>&quot;aes-256-cbc&quot;</code> or <code>&quot;aes-256-gcm&quot;</code> (case-insensitive).</td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Exactly 32 bytes.</td></tr><tr><td><code>iv</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>16 bytes for CBC, 12 bytes for GCM.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cipheroptions">CipherOptions</a></code></td><td>CBC only (<code>{ padding?: boolean }</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#cipher">Cipher</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unsupported options.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_ALGORITHM&quot;</code>, <code>&quot;VAEL_CRYPTO_KEY&quot;</code>, <code>&quot;VAEL_CRYPTO_IV&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, or <code>&quot;VAEL_CRYPTO_TOO_MANY_OBJECTS&quot;</code>.</li></ul></div>

### createDecryptor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createDecryptor(
  algorithm: <a class="vael-type-link" href="#cipheralgorithm">CipherAlgorithm</a>,
  key: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  iv: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  options?: <a class="vael-type-link" href="#cipheroptions">CipherOptions</a>,
): <a class="vael-type-link" href="#cipher">Cipher</a>;</code></pre>

Create a bounded stateful decryptor for `"aes-256-cbc"` or `"aes-256-gcm"`.

GCM decryptors must call `setAuthTag(tag)` before `final()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cipheralgorithm">CipherAlgorithm</a></code></td><td><code>&quot;aes-256-cbc&quot;</code> or <code>&quot;aes-256-gcm&quot;</code> (case-insensitive).</td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Exactly 32 bytes.</td></tr><tr><td><code>iv</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>16 bytes for CBC, 12 bytes for GCM.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cipheroptions">CipherOptions</a></code></td><td>CBC only (<code>{ padding?: boolean }</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#cipher">Cipher</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unsupported options.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_ALGORITHM&quot;</code>, <code>&quot;VAEL_CRYPTO_KEY&quot;</code>, <code>&quot;VAEL_CRYPTO_IV&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, or <code>&quot;VAEL_CRYPTO_TOO_MANY_OBJECTS&quot;</code>.</li></ul></div>

### createHash

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createHash(algorithm: <a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a>): <a class="vael-type-link" href="#hash">Hash</a>;</code></pre>

Create a synchronous incremental SHA-2 hash (`"sha256"`, `"sha384"`, or `"sha512"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#hash">Hash</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument type or arity.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_ALGORITHM&quot;</code> or <code>&quot;VAEL_CRYPTO_TOO_MANY_OBJECTS&quot;</code>.</li></ul></div>

### createHmac

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createHmac(algorithm: <a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a>, key: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#hash">Hash</a>;</code></pre>

Create a synchronous incremental HMAC (`"sha256"`, `"sha384"`, or `"sha512"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Key bytes or UTF-8 string (max 1 MiB).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#hash">Hash</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or arity.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_ALGORITHM&quot;</code>, <code>&quot;VAEL_CRYPTO_TOO_MANY_OBJECTS&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, or <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>.</li></ul></div>

### hashAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hashAsync(algorithm: <a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a>, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hashAsync(
  algorithm: <a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a>,
  data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  encoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Compute a one-shot SHA-2 digest on the bounded worker pool (max 64 pending
jobs / 64 MiB total across async crypto workers; input max 16 MiB).

Rejects with `VAEL_CRYPTO_BUSY` if the worker budget is exhausted.

Compute a one-shot encoded SHA-2 digest string on the bounded worker pool.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#digestencoding">DigestEncoding</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

### hmacAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hmacAsync(
  algorithm: <a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a>,
  key: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hmacAsync(
  algorithm: <a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a>,
  key: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  encoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Compute a one-shot HMAC digest on the bounded worker pool (max 64 pending
jobs / 64 MiB total).

Compute a one-shot encoded HMAC digest string on the bounded worker pool.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#digestencoding">DigestEncoding</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

### pbkdf2

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> pbkdf2(
  algorithm: <a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a>,
  password: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  salt: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  iterations: <span class="vael-tok-kw">number</span>,
  length: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously derive key material using PBKDF2-HMAC-SHA2.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a></code></td><td><code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code> (case-insensitive).</td></tr><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Bytes or UTF-8 string (max 1 MiB).</td></tr><tr><td><code>salt</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Bytes or UTF-8 string (max 1 MiB).</td></tr><tr><td><code>iterations</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Integer in <code>1..=1_000_000</code>.</td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Output byte length in <code>1..=1024</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or arity.</li><li><code>RangeError</code> — when <code>iterations</code> or <code>length</code> is outside its bounds.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_ALGORITHM&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, or <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>.</li></ul></div>

### pbkdf2Async

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> pbkdf2Async(
  algorithm: <a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a>,
  password: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  salt: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  iterations: <span class="vael-tok-kw">number</span>,
  length: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Derive key material using PBKDF2-HMAC-SHA2 on the bounded worker pool.

Shares the 64-job / 64 MiB pending async crypto budget (`VAEL_CRYPTO_BUSY`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>salt</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>iterations</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

### bcryptHash

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bcryptHash(password: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, cost?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Synchronously hash a password with bcrypt, returning a 60-character `$2b$`
modular-crypt string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Bytes or UTF-8 string (max 72 bytes; never truncated).</td></tr><tr><td><code>cost</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Logarithmic work factor integer in <code>4..=16</code> (default: <code>10</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or arity.</li><li><code>RangeError</code> — when <code>cost</code> is not an integer in <code>4..=16</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, <code>&quot;VAEL_CRYPTO_RANDOM&quot;</code>, or <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>.</li></ul></div>

### bcryptHashAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bcryptHashAsync(password: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, cost?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Hash a password with bcrypt on the bounded worker pool (`$2b$` format,
max 72 bytes, `cost` in `4..=16`, default `10`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>cost</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

### bcryptVerify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bcryptVerify(password: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, hash: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously verify `password` against a `$2a$`/`$2b$`/`$2y$` bcrypt hash
in constant time.

Passwords over 72 bytes and malformed or over-cost (> 16) hashes return `false`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>hash</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

### bcryptVerifyAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bcryptVerifyAsync(password: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, hash: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Verify `password` against a bcrypt hash on the bounded worker pool.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>hash</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

### shamirSplit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> shamirSplit(
  secret: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  threshold: <span class="vael-tok-kw">number</span>,
  shareCount: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link" href="#shamirshare">ShamirShare</a>[];</code></pre>

Synchronously split `secret` into `shareCount` GF(256) Shamir shares
requiring `threshold` shares to reconstruct.

Shares are **not** authenticated. Limits: `secret` `1..=8 MiB`,
`2 <= threshold <= shareCount <= 255`, `secret.length * shareCount <= 64 MiB`.
Rejects `SharedArrayBuffer`-backed views with `VAEL_CRYPTO_SHAMIR_SHARED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>secret</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>threshold</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>shareCount</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#shamirshare">ShamirShare</a>[]</code></div></div>

### shamirSplitAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> shamirSplitAsync(
  secret: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  threshold: <span class="vael-tok-kw">number</span>,
  shareCount: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#shamirshare">ShamirShare</a>[]&gt;;</code></pre>

Split `secret` into GF(256) Shamir shares on the bounded worker pool.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>secret</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>threshold</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>shareCount</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#shamirshare">ShamirShare</a>[]&gt;</code></div></div>

### shamirCombine

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> shamirCombine(shares: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#shamirshare">ShamirShare</a>[], threshold?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously reconstruct a secret from GF(256) Shamir shares.

Shares are **not** authenticated. Limits: `2..=255` shares with identical
non-zero length (max 8 MiB per share, 64 MiB total).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>shares</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#shamirshare">ShamirShare</a>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>threshold</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional minimum share count (<code>2..=255</code>, <code>&lt;= shares.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

### shamirCombineAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> shamirCombineAsync(
  shares: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#shamirshare">ShamirShare</a>[],
  threshold?: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Reconstruct a secret from GF(256) Shamir shares on the bounded worker pool.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>shares</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#shamirshare">ShamirShare</a>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>threshold</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

## Interfaces

### CipherOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CipherOptions {
  padding?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `createEncryptor` and `createDecryptor` (`aes-256-cbc`
only; `aes-256-gcm` accepts no options).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>padding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable or disable PKCS#7 padding for <code>aes-256-cbc</code> (default: <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### ShamirShare

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ShamirShare {
  <span class="vael-tok-kw">readonly</span> index: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
}</code></pre>

Frozen share record produced by `shamirSplit` / `shamirSplitAsync` and
consumed by `shamirCombine` / `shamirCombineAsync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>index</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>One-based GF(256) share index (<code>1..=255</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Share bytes (same length as the secret; record property is frozen, array elements remain mutable).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### Cipher

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Cipher {
  update(data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, encoding?: <a class="vael-type-link" href="#inputencoding">InputEncoding</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  final(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  setAAD(aad: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">this</span>;
  setAuthTag(tag: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">this</span>;
  getAuthTag(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  setAutoPadding(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
  close(): <span class="vael-tok-kw">void</span>;
  dispose(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Bounded, stateful synchronous AES-256-CBC or AES-256-GCM cipher returned
by `createEncryptor` or `createDecryptor`.

Call `close()` or `dispose()` in a `finally` block (even after `final()`)
to stay within the per-runtime open-object (64) and buffered-byte (64 MiB) caps.

<div class="vael-api-sublabel">Methods</div>

#### Cipher.update

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>update(data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, encoding?: <a class="vael-type-link" href="#inputencoding">InputEncoding</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Accumulate bytes or a UTF-8 string into the cipher (at most 8 MiB per call).
Always returns an empty `Uint8Array`; output is produced by `final()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputencoding">InputEncoding</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or supplying an encoding with binary input.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_STATE&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, or <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>.</li></ul></div>

#### Cipher.final

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>final(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Perform the cipher operation over all buffered input and finalize the
cipher. For GCM decryption, verifies the authentication tag before
returning any plaintext.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_STATE&quot;</code>, <code>&quot;VAEL_CRYPTO_AUTH&quot;</code>, <code>&quot;VAEL_CRYPTO_PADDING&quot;</code>, <code>&quot;VAEL_CRYPTO_TAG&quot;</code>, or <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>.</li></ul></div>

#### Cipher.setAAD

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>setAAD(aad: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Set GCM associated data (`aes-256-gcm` only, at most once before
`update` or `final`; max 8 MiB).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>aad</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_STATE&quot;</code>, <code>&quot;VAEL_CRYPTO_UNSUPPORTED&quot;</code>, or <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>.</li></ul></div>

#### Cipher.setAuthTag

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>setAuthTag(tag: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the expected 16-byte GCM authentication tag before `final()`
(`aes-256-gcm` decryptors only).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tag</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_STATE&quot;</code>, <code>&quot;VAEL_CRYPTO_UNSUPPORTED&quot;</code>, or <code>&quot;VAEL_CRYPTO_TAG&quot;</code>.</li></ul></div>

#### Cipher.getAuthTag

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>getAuthTag(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Return the 16-byte GCM authentication tag produced by `final()`
(`aes-256-gcm` encryptors only, after `final()`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_STATE&quot;</code>, or <code>&quot;VAEL_CRYPTO_UNSUPPORTED&quot;</code>.</li></ul></div>

#### Cipher.setAutoPadding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>setAutoPadding(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Enable or disable CBC PKCS#7 padding before `final()` (`aes-256-cbc` only).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>enabled</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_STATE&quot;</code>, or <code>&quot;VAEL_CRYPTO_UNSUPPORTED&quot;</code>.</li></ul></div>

#### Cipher.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Release this cipher's native slot and buffered bytes. Idempotent.
Later calls throw `VAEL_CRYPTO_CLOSED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

#### Cipher.dispose

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>dispose(): <span class="vael-tok-kw">void</span>;</code></pre>

Alias for `close()`. Idempotent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

### Hash

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Hash {
  update(data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, encoding?: <a class="vael-type-link" href="#inputencoding">InputEncoding</a>): <span class="vael-tok-kw">this</span>;
  digest(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  digest(encoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>): <span class="vael-tok-kw">string</span>;
  close(): <span class="vael-tok-kw">void</span>;
  dispose(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Synchronous incremental SHA-2 hash or HMAC returned by `createHash` or
`createHmac`.

Open digest objects are capped at 1024 per runtime; call `close()` or
`dispose()` if not calling `digest()`.

<div class="vael-api-sublabel">Methods</div>

#### Hash.update

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>update(data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, encoding?: <a class="vael-type-link" href="#inputencoding">InputEncoding</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Add bytes or a UTF-8 string (max 16 MiB per update).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputencoding">InputEncoding</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or supplying an encoding with binary input.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_DIGESTED&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, or <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>.</li></ul></div>

#### Hash.digest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>digest(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
digest(encoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Consume the hash state and return raw digest bytes.

Consume the hash state and return the digest encoded as a string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#digestencoding">DigestEncoding</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_DIGESTED&quot;</code>, or <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>.</li><li><code>TypeError</code> — on unsupported encoding (checked before consuming state).</li></ul></div>

#### Hash.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Release native state without producing a digest. Idempotent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

#### Hash.dispose

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>dispose(): <span class="vael-tok-kw">void</span>;</code></pre>

Alias for `close()`. Idempotent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

## Type Aliases

### HashAlgorithm

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> HashAlgorithm = <span class="vael-tok-str">&quot;sha256&quot;</span> | <span class="vael-tok-str">&quot;sha384&quot;</span> | <span class="vael-tok-str">&quot;sha512&quot;</span> | (<span class="vael-tok-kw">string</span> &amp; {});</code></pre>

Supported SHA-2 hash and HMAC algorithms (case-insensitive).

### CipherAlgorithm

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CipherAlgorithm = <span class="vael-tok-str">&quot;aes-256-cbc&quot;</span> | <span class="vael-tok-str">&quot;aes-256-gcm&quot;</span> | (<span class="vael-tok-kw">string</span> &amp; {});</code></pre>

Supported symmetric cipher algorithms (case-insensitive).

### InputEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> InputEncoding = <span class="vael-tok-str">&quot;utf8&quot;</span> | <span class="vael-tok-str">&quot;utf-8&quot;</span> | (<span class="vael-tok-kw">string</span> &amp; {});</code></pre>

Supported string input encoding (UTF-8 only, case-insensitive).

### DigestEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DigestEncoding = <span class="vael-tok-str">&quot;hex&quot;</span> | <span class="vael-tok-str">&quot;base64&quot;</span> | <span class="vael-tok-str">&quot;base64url&quot;</span> | <span class="vael-tok-str">&quot;latin1&quot;</span> | <span class="vael-tok-str">&quot;binary&quot;</span> | (<span class="vael-tok-kw">string</span> &amp; {});</code></pre>

Supported digest output encodings (case-insensitive).

### CryptoErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CryptoErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_KEY&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_FORMAT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_AUTH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_RANDOM&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_DETACHED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_ALGORITHM&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_IV&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_TAG&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_PADDING&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_STATE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_CLOSED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_UNSUPPORTED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_TOO_MANY_OBJECTS&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_ENCODING&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_DIGESTED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_BUSY&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_NO_EXECUTOR&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_INTERNAL&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_SHAMIR_DUPLICATE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_SHAMIR_LENGTH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_SHAMIR_SHARED&quot;</span>;</code></pre>

Error codes reported on `Error.code` by `vael:crypto` operations.
