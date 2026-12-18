---
title: "vael:crypto"
description: "Symmetric AES-256 encryption, SHA-2 hashes/HMACs, PBKDF2, scrypt, bcrypt, and Shamir secret sharing."
---

Symmetric AES-256 encryption, SHA-2 hashes/HMACs, PBKDF2, scrypt, bcrypt, and Shamir secret sharing.

Automatic backing-store zeroization on GC applies to V8 (`vjs`) Shamir
outputs. Lite (`vjs-lite`) copies Shamir outputs into standard QuickJS
`Uint8Array`s; callers that need the copy cleared immediately should
`.fill(0)` after use. HMAC key material in Rust is wrapped in zeroizing
buffers, and dropping an HMAC state wipes its digest cores when `hmac` and
`sha2` are built with `zeroize`.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`)
with both synchronous APIs and worker-pool `*Async` APIs (on `wasm32`,
synchronous APIs work identically and `*Async` helpers execute inline rather
than on a worker pool).

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:crypto"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-crypto</code> (default) in <code>vaeljs-lite-core</code></div>
  <div class="vael-api-note">Both the 18 sync exports (including BLAKE2 and BLAKE3) and the 7 <code>*Async</code> worker-pool helpers (<code>hashAsync</code>, <code>hmacAsync</code>, <code>pbkdf2Async</code>, <code>bcryptHashAsync</code>, <code>bcryptVerifyAsync</code>, <code>shamirSplitAsync</code>, <code>shamirCombineAsync</code>) run on <code>vjs</code> and native <code>vjs-lite</code> (<code>HostReactor</code>); on <code>wasm32</code>, sync exports work identically and <code>*Async</code> helpers execute inline.</div>
</div>

## Example

```ts
import { createHash, decrypt, encrypt, generateEnvelopeKey } from "vael:crypto";

const key = generateEnvelopeKey();
const envelope = encrypt(key, new Uint8Array([1, 2, 3, 4]));
const plain = decrypt(key, envelope);
const digest = createHash("sha256").update("hello").digest("hex");
console.log(plain.length, digest);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (31)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#generateenvelopekey"><div class="vael-api-toc-name"><code>generateEnvelopeKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generate a 32-byte AES-256 key from the operating system CSPRNG.</div></a>
<a class="vael-api-toc-item" href="#randombytes"><div class="vael-api-toc-name"><code>randomBytes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously read <code>length</code> bytes (<code>0..=8_388_608</code>) from the OS CSPRNG.</div></a>
<a class="vael-api-toc-item" href="#randomint"><div class="vael-api-toc-name"><code>randomInt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Uniform random integer in <code>[min, max)</code> from the OS CSPRNG.</div></a>
<a class="vael-api-toc-item" href="#timingsafeequal"><div class="vael-api-toc-name"><code>timingSafeEqual</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Constant-time <code>Uint8Array</code> equality.</div></a>
<a class="vael-api-toc-item" href="#hmacverify"><div class="vael-api-toc-name"><code>hmacVerify</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Full-length constant-time HMAC verification. Truncated tags return <code>false</code>.</div></a>
<a class="vael-api-toc-item" href="#hmacverifyasync"><div class="vael-api-toc-name"><code>hmacVerifyAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronous hmacVerify on the crypto blocking pool.</div></a>
<a class="vael-api-toc-item" href="#scrypt"><div class="vael-api-toc-name"><code>scrypt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">RFC 7914 scrypt.</div></a>
<a class="vael-api-toc-item" href="#scryptasync"><div class="vael-api-toc-name"><code>scryptAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronous scrypt on the crypto blocking pool.</div></a>
<a class="vael-api-toc-item" href="#encrypt"><div class="vael-api-toc-name"><code>encrypt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously encrypt <code>plaintext</code> (max 8 MiB) into a versioned NEO1 AES-256-GCM envelope with a fresh random 96-bit nonce.</div></a>
<a class="vael-api-toc-item" href="#decrypt"><div class="vael-api-toc-name"><code>decrypt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously verify and decrypt a NEO1 AES-256-GCM envelope.</div></a>
<a class="vael-api-toc-item" href="#createencryptor"><div class="vael-api-toc-name"><code>createEncryptor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a bounded stateful encryptor for <code>&quot;aes-256-cbc&quot;</code> or <code>&quot;aes-256-gcm&quot;</code>.</div></a>
<a class="vael-api-toc-item" href="#createdecryptor"><div class="vael-api-toc-name"><code>createDecryptor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a bounded stateful decryptor for <code>&quot;aes-256-cbc&quot;</code> or <code>&quot;aes-256-gcm&quot;</code>.</div></a>
<a class="vael-api-toc-item" href="#createhash"><div class="vael-api-toc-name"><code>createHash</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a synchronous incremental SHA-2 hash (<code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#createhmac"><div class="vael-api-toc-name"><code>createHmac</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a synchronous incremental HMAC.</div></a>
<a class="vael-api-toc-item" href="#hashasync"><div class="vael-api-toc-name"><code>hashAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compute a one-shot SHA-2 digest on the bounded worker pool (max 64 pending jobs / 64 MiB total across async crypto workers; input max 16...</div></a>
<a class="vael-api-toc-item" href="#hmacasync"><div class="vael-api-toc-name"><code>hmacAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compute a one-shot HMAC digest on the bounded worker pool (max 64 pending jobs / 64 MiB total).</div></a>
<a class="vael-api-toc-item" href="#pbkdf2"><div class="vael-api-toc-name"><code>pbkdf2</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously derive key material using PBKDF2-HMAC-SHA2.</div></a>
<a class="vael-api-toc-item" href="#pbkdf2async"><div class="vael-api-toc-name"><code>pbkdf2Async</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Derive key material using PBKDF2-HMAC-SHA2 on the bounded worker pool.</div></a>
<a class="vael-api-toc-item" href="#bcrypthash"><div class="vael-api-toc-name"><code>bcryptHash</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously hash a password with bcrypt, returning a 60-character <code>$2b$</code> modular-crypt string.</div></a>
<a class="vael-api-toc-item" href="#bcrypthashasync"><div class="vael-api-toc-name"><code>bcryptHashAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Hash a password with bcrypt on the bounded worker pool (<code>$2b$</code> format, max 72 bytes, <code>cost</code> in <code>4..=16</code>, default <code>10</code>).</div></a>
<a class="vael-api-toc-item" href="#bcryptverify"><div class="vael-api-toc-name"><code>bcryptVerify</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously verify <code>password</code> against a <code>$2a$</code>/<code>$2b$</code>/<code>$2y$</code> bcrypt hash in constant time.</div></a>
<a class="vael-api-toc-item" href="#bcryptverifyasync"><div class="vael-api-toc-name"><code>bcryptVerifyAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Verify <code>password</code> against a bcrypt hash on the bounded worker pool.</div></a>
<a class="vael-api-toc-item" href="#shamirsplit"><div class="vael-api-toc-name"><code>shamirSplit</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously split <code>secret</code> into <code>shareCount</code> GF(256) Shamir shares requiring <code>threshold</code> shares to reconstruct.</div></a>
<a class="vael-api-toc-item" href="#shamirsplitasync"><div class="vael-api-toc-name"><code>shamirSplitAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Split <code>secret</code> into GF(256) Shamir shares on the bounded worker pool.</div></a>
<a class="vael-api-toc-item" href="#shamircombine"><div class="vael-api-toc-name"><code>shamirCombine</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously reconstruct a secret from GF(256) Shamir shares.</div></a>
<a class="vael-api-toc-item" href="#shamircombineasync"><div class="vael-api-toc-name"><code>shamirCombineAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Reconstruct a secret from GF(256) Shamir shares on the bounded worker pool.</div></a>
<a class="vael-api-toc-item" href="#blake3"><div class="vael-api-toc-name"><code>blake3</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Compute a synchronous BLAKE3 digest or extendable output (XOF) of <code>data</code>.</div></a>
<a class="vael-api-toc-item" href="#blake3keyed"><div class="vael-api-toc-name"><code>blake3Keyed</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Compute a synchronous keyed BLAKE3 MAC/PRF over <code>data</code> using a 32-byte <code>key</code>.</div></a>
<a class="vael-api-toc-item" href="#blake3derivekey"><div class="vael-api-toc-name"><code>blake3DeriveKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously derive key material from <code>keyMaterial</code> using BLAKE3 key derivation with domain-separation <code>context</code>.</div></a>
<a class="vael-api-toc-item" href="#blake2b"><div class="vael-api-toc-name"><code>blake2b</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Compute a synchronous BLAKE2b digest or keyed MAC over <code>data</code>.</div></a>
<a class="vael-api-toc-item" href="#blake2s"><div class="vael-api-toc-name"><code>blake2s</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Compute a synchronous BLAKE2s digest or keyed MAC over <code>data</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#cipheroptions"><div class="vael-api-toc-name"><code>CipherOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>createEncryptor</code> and <code>createDecryptor</code> (<code>aes-256-cbc</code> only; <code>aes-256-gcm</code> accepts no options).</div></a>
<a class="vael-api-toc-item" href="#blake3options"><div class="vael-api-toc-name"><code>Blake3Options</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>blake3</code>, <code>blake3Keyed</code>, and <code>blake3DeriveKey</code>.</div></a>
<a class="vael-api-toc-item" href="#blake2options"><div class="vael-api-toc-name"><code>Blake2Options</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>blake2b</code> and <code>blake2s</code>.</div></a>
<a class="vael-api-toc-item" href="#shamirshare"><div class="vael-api-toc-name"><code>ShamirShare</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Frozen share record produced by <code>shamirSplit</code> / <code>shamirSplitAsync</code> and consumed by <code>shamirCombine</code> / <code>shamirCombineAsync</code>.</div></a>
<a class="vael-api-toc-item" href="#cipher"><div class="vael-api-toc-name"><code>Cipher</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Bounded, stateful synchronous AES-256-CBC or AES-256-GCM cipher returned by <code>createEncryptor</code> or <code>createDecryptor</code>.</div></a>
<a class="vael-api-toc-item" href="#hash"><div class="vael-api-toc-name"><code>Hash</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronous incremental SHA-2 hash or HMAC returned by <code>createHash</code> or <code>createHmac</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#hashalgorithm"><div class="vael-api-toc-name"><code>HashAlgorithm</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Supported SHA-2 hash algorithms (case-insensitive).</div></a>
<a class="vael-api-toc-item" href="#hmacalgorithm"><div class="vael-api-toc-name"><code>HmacAlgorithm</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">HMAC algorithms. SHA-1 is available only for legacy MAC interoperability.</div></a>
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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — A fresh 32-byte random <code>Uint8Array</code> key.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>code = &quot;VAEL_CRYPTO_RANDOM&quot;</code> when the CSPRNG fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { generateEnvelopeKey } from "vael:crypto";

const key = generateEnvelopeKey();
console.log(key.byteLength); // 32
```

### randomBytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> randomBytes(length: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously read `length` bytes (`0..=8_388_608`) from the OS CSPRNG.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Non-negative integer up to 8 MiB (<code>8_388_608</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Random bytes of length <code>length</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>length</code> is not a number or arity is wrong.</li><li><code>RangeError</code> — when <code>length</code> is not an integer in <code>0..=8_388_608</code>.</li><li><code>Error</code> — with <code>code = &quot;VAEL_CRYPTO_RANDOM&quot;</code> when the CSPRNG fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { randomBytes } from "vael:crypto";

const nonce = randomBytes(12);
console.log(nonce.byteLength); // 12
```

### randomInt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> randomInt(min: <span class="vael-tok-kw">number</span>, max: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Uniform random integer in `[min, max)` from the OS CSPRNG.

Both bounds must be safe integers (`-(2^53 - 1)` through `2^53 - 1`,
`±9_007_199_254_740_991`) and `min < max`. `max - min` must be at most
`2^48 - 1`. The result is exact as a JavaScript number and is never
rounded onto `max`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>min</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>max</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when a bound is not a number or the arity is wrong.</li><li><code>RangeError</code> — when a bound is not a safe integer.</li><li><code>Error</code> — with <code>code = &quot;VAEL_CRYPTO_LIMIT&quot;</code> when <code>max &lt;= min</code> or the span exceeds <code>2^48 - 1</code>, or <code>&quot;VAEL_CRYPTO_RANDOM&quot;</code> when the CSPRNG fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { randomInt } from "vael:crypto";
const n = randomInt(0, 10);
void n;
```

### timingSafeEqual

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> timingSafeEqual(a: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, b: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Constant-time `Uint8Array` equality.

Both arguments must be non-detached, non-shared `Uint8Array`s of at most
8 MiB (`8_388_608` bytes). Unequal lengths return `false` without copying
either view. Equal lengths are compared with a full XOR fold.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>a</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>b</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when an argument is not a <code>Uint8Array</code>.</li><li><code>Error</code> — with <code>code = &quot;VAEL_CRYPTO_DETACHED&quot;</code> for a detached or out-of-bounds view, <code>&quot;VAEL_CRYPTO_SHARED&quot;</code> for a <code>SharedArrayBuffer</code> view, or <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code> when either view exceeds 8 MiB.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { timingSafeEqual } from "vael:crypto";
const same = timingSafeEqual(new Uint8Array([1]), new Uint8Array([1]));
void same;
```

### hmacVerify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hmacVerify(
  algorithm: <span class="vael-tok-str">&quot;sha1&quot;</span> | <span class="vael-tok-str">&quot;sha256&quot;</span> | <span class="vael-tok-str">&quot;sha384&quot;</span> | <span class="vael-tok-str">&quot;sha512&quot;</span>,
  key: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  tag: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
): <span class="vael-tok-kw">boolean</span>;</code></pre>

Full-length constant-time HMAC verification. Truncated tags return `false`.

`algorithm` is `sha1`, `sha256`, `sha384`, or `sha512`. A string key or
data is UTF-8. Shared or detached views fail before the MAC runs.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;sha1&quot;</span> | <span class="vael-tok-str">&quot;sha256&quot;</span> | <span class="vael-tok-str">&quot;sha384&quot;</span> | <span class="vael-tok-str">&quot;sha512&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>tag</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when an argument has the wrong type or the arity is not 4.</li><li><code>Error</code> — with <code>code = &quot;VAEL_CRYPTO_ALGORITHM&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, or <code>&quot;VAEL_CRYPTO_SHARED&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hmacVerify } from "vael:crypto";
const ok = hmacVerify("sha256", new Uint8Array(32), "data", new Uint8Array(32));
void ok;
```

### hmacVerifyAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hmacVerifyAsync(
  algorithm: <span class="vael-tok-str">&quot;sha1&quot;</span> | <span class="vael-tok-str">&quot;sha256&quot;</span> | <span class="vael-tok-str">&quot;sha384&quot;</span> | <span class="vael-tok-str">&quot;sha512&quot;</span>,
  key: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  tag: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronous hmacVerify on the crypto blocking pool.

The boolean result is decoded without reading `Uint8Array.prototype`.
Rejects with the same codes as hmacVerify, plus
`"VAEL_CRYPTO_BUSY"` and `"VAEL_CRYPTO_NO_EXECUTOR"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;sha1&quot;</span> | <span class="vael-tok-str">&quot;sha256&quot;</span> | <span class="vael-tok-str">&quot;sha384&quot;</span> | <span class="vael-tok-str">&quot;sha512&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>tag</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hmacVerifyAsync } from "vael:crypto";
const ok = await hmacVerifyAsync("sha256", new Uint8Array(32), "data", new Uint8Array(32));
void ok;
```

### scrypt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> scrypt(
  password: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  salt: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  keyLen: <span class="vael-tok-kw">number</span>,
  options?: { N?: <span class="vael-tok-kw">number</span>; logN?: <span class="vael-tok-kw">number</span>; r?: <span class="vael-tok-kw">number</span>; p?: <span class="vael-tok-kw">number</span>; maxmem?: <span class="vael-tok-kw">number</span> },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

RFC 7914 scrypt.

`N` is `2^logN`. Defaults are `N = 16384` (`logN = 14`), `r = 8`, `p = 1`,
and `maxmem = 32 MiB`. `logN` is `1..=30`. `N`, when set, wins over `logN`
and must be a power of two from 2 through `2^30`. `maxmem` is `1` through
64 MiB (`67_108_864`). The module cap is below the library's 128 MiB ceiling
so one `scryptAsync` call — scratch `128 * N * r * (p + 1)` plus password,
salt, and `keyLen`, each at most 1 MiB — fits the shared 80 MiB pending
budget. Password, salt, and derived-key copies are zeroized on drop. The
pinned `scrypt` 0.12.0 crate does not wipe its internal ROMix scratch.

Options must be a plain data object. Proxies, arrays, accessors, symbol
keys, and unknown keys are rejected without running getters.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>salt</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>keyLen</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ N?: <span class="vael-tok-kw">number</span>; logN?: <span class="vael-tok-kw">number</span>; r?: <span class="vael-tok-kw">number</span>; p?: <span class="vael-tok-kw">number</span>; maxmem?: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for a bad argument or options object.</li><li><code>RangeError</code> — for an invalid <code>N</code>, <code>logN</code>, <code>r</code>, <code>p</code>, or <code>keyLen</code>.</li><li><code>Error</code> — with <code>code = &quot;VAEL_CRYPTO_LIMIT&quot;</code> when an input, <code>keyLen</code>, <code>maxmem</code>, or the scratch formula exceeds its cap, <code>&quot;VAEL_CRYPTO_SHARED&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, or <code>&quot;VAEL_CRYPTO_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { scrypt } from "vael:crypto";
const key = scrypt("password", "salt", 32);
void key;
```

### scryptAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> scryptAsync(
  password: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  salt: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  keyLen: <span class="vael-tok-kw">number</span>,
  options?: { N?: <span class="vael-tok-kw">number</span>; logN?: <span class="vael-tok-kw">number</span>; r?: <span class="vael-tok-kw">number</span>; p?: <span class="vael-tok-kw">number</span>; maxmem?: <span class="vael-tok-kw">number</span> },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Asynchronous scrypt on the crypto blocking pool.

Charges password + salt + `keyLen` + scratch (`128 * N * r * (p + 1)`,
capped by `maxmem` ≤ 64 MiB) against the shared 80 MiB pending budget.
A single maximum-valid call fits. A second concurrent call that would
exceed that budget rejects with `"VAEL_CRYPTO_BUSY"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>salt</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>keyLen</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ N?: <span class="vael-tok-kw">number</span>; logN?: <span class="vael-tok-kw">number</span>; r?: <span class="vael-tok-kw">number</span>; p?: <span class="vael-tok-kw">number</span>; maxmem?: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { scryptAsync } from "vael:crypto";
const key = await scryptAsync("password", "salt", 32);
void key;
```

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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Versioned NEO1 authenticated envelope bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or arity.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_KEY&quot;</code>, <code>&quot;VAEL_CRYPTO_RANDOM&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, or <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { decrypt, encrypt, generateEnvelopeKey } from "vael:crypto";

const key = generateEnvelopeKey();
const sealed = encrypt(key, new Uint8Array([10, 20, 30]));
console.log(decrypt(key, sealed));
```

```ts
import { decrypt, encrypt, generateEnvelopeKey } from "vael:crypto";

const key = generateEnvelopeKey();
const aad = new Uint8Array([1, 2]);
const sealed = encrypt(key, new Uint8Array([10, 20, 30]), aad);
console.log(decrypt(key, sealed, aad));
```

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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Authenticated plaintext bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or arity.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_AUTH&quot;</code>, <code>&quot;VAEL_CRYPTO_FORMAT&quot;</code>, <code>&quot;VAEL_CRYPTO_KEY&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, or <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { decrypt, encrypt, generateEnvelopeKey } from "vael:crypto";

const key = generateEnvelopeKey();
const sealed = encrypt(key, new Uint8Array([1, 2, 3]));
console.log(decrypt(key, sealed));
```

```ts
import { decrypt, encrypt, generateEnvelopeKey } from "vael:crypto";

const key = generateEnvelopeKey();
const aad = new TextEncoder().encode("tenant:42");
const sealed = encrypt(key, new TextEncoder().encode("token"), aad);
console.log(new TextDecoder().decode(decrypt(key, sealed, aad)));
```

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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#cipher">Cipher</a></code> — Stateful <code>Cipher</code> encryptor instance; call <code>close()</code> in <code>finally</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unsupported options.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_ALGORITHM&quot;</code>, <code>&quot;VAEL_CRYPTO_KEY&quot;</code>, <code>&quot;VAEL_CRYPTO_IV&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, or <code>&quot;VAEL_CRYPTO_TOO_MANY_OBJECTS&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createDecryptor, createEncryptor, randomBytes } from "vael:crypto";

const key = randomBytes(32);
const iv = randomBytes(12);
const enc = createEncryptor("aes-256-gcm", key, iv);
try {
  enc.update("secret");
  const ct = enc.final();
  const tag = enc.getAuthTag();
  const dec = createDecryptor("aes-256-gcm", key, iv);
  try {
    dec.setAuthTag(tag);
    dec.update(ct);
    console.log(dec.final().byteLength);
  } finally {
    dec.close();
  }
} finally {
  enc.close();
}
```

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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#cipher">Cipher</a></code> — Stateful <code>Cipher</code> decryptor instance; call <code>close()</code> in <code>finally</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unsupported options.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_ALGORITHM&quot;</code>, <code>&quot;VAEL_CRYPTO_KEY&quot;</code>, <code>&quot;VAEL_CRYPTO_IV&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, or <code>&quot;VAEL_CRYPTO_TOO_MANY_OBJECTS&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createDecryptor, createEncryptor, randomBytes } from "vael:crypto";

const key = randomBytes(32);
const iv = randomBytes(16);
const enc = createEncryptor("aes-256-cbc", key, iv);
enc.update("hello");
const ct = enc.final();
enc.close();
const dec = createDecryptor("aes-256-cbc", key, iv);
try {
  dec.update(ct);
  console.log(new TextDecoder().decode(dec.final())); // "hello"
} finally {
  dec.close();
}
```

### createHash

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createHash(algorithm: <a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a>): <a class="vael-type-link" href="#hash">Hash</a>;</code></pre>

Create a synchronous incremental SHA-2 hash (`"sha256"`, `"sha384"`, or `"sha512"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a></code></td><td>SHA-2 algorithm name (<code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#hash">Hash</a></code> — Incremental <code>Hash</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument type or arity.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_ALGORITHM&quot;</code> or <code>&quot;VAEL_CRYPTO_TOO_MANY_OBJECTS&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createHash } from "vael:crypto";

const hex = createHash("sha256").update("vael").digest("hex");
console.log(hex);
```

### createHmac

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createHmac(algorithm: <a class="vael-type-link" href="#hmacalgorithm">HmacAlgorithm</a>, key: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#hash">Hash</a>;</code></pre>

Create a synchronous incremental HMAC.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hmacalgorithm">HmacAlgorithm</a></code></td><td>HMAC algorithm (<code>&quot;sha1&quot;</code>, <code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Key bytes or UTF-8 string (max 1 MiB).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#hash">Hash</a></code> — Incremental <code>Hash</code> HMAC instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or arity.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_ALGORITHM&quot;</code>, <code>&quot;VAEL_CRYPTO_TOO_MANY_OBJECTS&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, or <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createHmac } from "vael:crypto";

const mac = createHmac("sha256", "secret-key").update("payload").digest("hex");
console.log(mac);
```

### hashAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a></code></td><td>SHA-2 algorithm name (<code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Input bytes or UTF-8 string (max 16 MiB).</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#digestencoding">DigestEncoding</a></code></td><td>Output digest encoding (<code>&quot;hex&quot;</code>, <code>&quot;base64&quot;</code>, <code>&quot;base64url&quot;</code>, <code>&quot;latin1&quot;</code>, or <code>&quot;binary&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Promise resolving to raw digest bytes.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to the encoded digest string.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unsupported encoding.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_ALGORITHM&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, <code>&quot;VAEL_CRYPTO_BUSY&quot;</code>, or <code>&quot;VAEL_CRYPTO_NO_EXECUTOR&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { hashAsync } from "vael:crypto";

const bytes = await hashAsync("sha256", new Uint8Array([1, 2, 3]));
console.log(bytes.byteLength); // 32
```

```ts
import { hashAsync } from "vael:crypto";

const hex = await hashAsync("sha256", "hello", "hex");
console.log(hex);
```

### hmacAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hmacAsync(
  algorithm: <a class="vael-type-link" href="#hmacalgorithm">HmacAlgorithm</a>,
  key: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hmacAsync(
  algorithm: <a class="vael-type-link" href="#hmacalgorithm">HmacAlgorithm</a>,
  key: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  encoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Compute a one-shot HMAC digest on the bounded worker pool (max 64 pending
jobs / 64 MiB total).

Compute a one-shot encoded HMAC digest string on the bounded worker pool.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hmacalgorithm">HmacAlgorithm</a></code></td><td>HMAC algorithm (<code>&quot;sha1&quot;</code>, <code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Key bytes or UTF-8 string (max 1 MiB).</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Input bytes or UTF-8 string (max 16 MiB).</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#digestencoding">DigestEncoding</a></code></td><td>Output digest encoding.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Promise resolving to raw HMAC digest bytes.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to the encoded HMAC digest string.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unsupported encoding.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_ALGORITHM&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, <code>&quot;VAEL_CRYPTO_BUSY&quot;</code>, or <code>&quot;VAEL_CRYPTO_NO_EXECUTOR&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { hmacAsync } from "vael:crypto";

const bytes = await hmacAsync("sha256", new Uint8Array([1, 2, 3]), "payload");
console.log(bytes.byteLength); // 32
```

```ts
import { hmacAsync } from "vael:crypto";

const mac = await hmacAsync("sha256", "secret-key", "payload", "hex");
console.log(mac);
```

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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Derived key bytes of length <code>length</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or arity.</li><li><code>RangeError</code> — when <code>iterations</code> or <code>length</code> is outside its bounds.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_ALGORITHM&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, or <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { pbkdf2, randomBytes } from "vael:crypto";

const salt = randomBytes(16);
const derived = pbkdf2("sha256", "passphrase", salt, 100_000, 32);
console.log(derived.byteLength); // 32
```

### pbkdf2Async

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> pbkdf2Async(
  algorithm: <a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a>,
  password: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  salt: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  iterations: <span class="vael-tok-kw">number</span>,
  length: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Derive key material using PBKDF2-HMAC-SHA2 on the bounded worker pool.

Shares the 64-job / 64 MiB pending async crypto budget (`VAEL_CRYPTO_BUSY`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a></code></td><td><code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code> (case-insensitive).</td></tr><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Bytes or UTF-8 string (max 1 MiB).</td></tr><tr><td><code>salt</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Bytes or UTF-8 string (max 1 MiB).</td></tr><tr><td><code>iterations</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Integer in <code>1..=1_000_000</code>.</td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Output byte length in <code>1..=1024</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Promise resolving to derived key bytes of length <code>length</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or arity.</li><li><code>RangeError</code> — when <code>iterations</code> or <code>length</code> is outside its bounds.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_ALGORITHM&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, <code>&quot;VAEL_CRYPTO_BUSY&quot;</code>, or <code>&quot;VAEL_CRYPTO_NO_EXECUTOR&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { pbkdf2Async, randomBytes } from "vael:crypto";

const salt = randomBytes(16);
const key = await pbkdf2Async("sha256", "passphrase", salt, 100_000, 32);
console.log(key.byteLength); // 32
```

### bcryptHash

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bcryptHash(password: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, cost?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Synchronously hash a password with bcrypt, returning a 60-character `$2b$`
modular-crypt string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Bytes or UTF-8 string (max 72 bytes; never truncated).</td></tr><tr><td><code>cost</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Logarithmic work factor integer in <code>4..=16</code> (default: <code>10</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — 60-character <code>$2b$</code> bcrypt hash string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or arity.</li><li><code>RangeError</code> — when <code>cost</code> is not an integer in <code>4..=16</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, <code>&quot;VAEL_CRYPTO_RANDOM&quot;</code>, or <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bcryptHash, bcryptVerify } from "vael:crypto";

const hash = bcryptHash("correct horse battery staple", 4);
console.log(bcryptVerify("correct horse battery staple", hash)); // true
```

### bcryptHashAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bcryptHashAsync(password: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, cost?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Hash a password with bcrypt on the bounded worker pool (`$2b$` format,
max 72 bytes, `cost` in `4..=16`, default `10`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Bytes or UTF-8 string (max 72 bytes; never truncated).</td></tr><tr><td><code>cost</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Logarithmic work factor integer in <code>4..=16</code> (default: <code>10</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to a 60-character <code>$2b$</code> bcrypt hash string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or arity.</li><li><code>RangeError</code> — when <code>cost</code> is not an integer in <code>4..=16</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, <code>&quot;VAEL_CRYPTO_RANDOM&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, <code>&quot;VAEL_CRYPTO_BUSY&quot;</code>, or <code>&quot;VAEL_CRYPTO_NO_EXECUTOR&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bcryptHashAsync, bcryptVerifyAsync } from "vael:crypto";

const hash = await bcryptHashAsync("correct horse battery staple", 4);
console.log(await bcryptVerifyAsync("correct horse battery staple", hash)); // true
```

### bcryptVerify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bcryptVerify(password: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, hash: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously verify `password` against a `$2a$`/`$2b$`/`$2y$` bcrypt hash
in constant time.

Passwords over 72 bytes and malformed or over-cost (> 16) hashes return `false`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Candidate password bytes or UTF-8 string.</td></tr><tr><td><code>hash</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Modular-crypt bcrypt hash string (<code>$2a$</code>, <code>$2b$</code>, or <code>$2y$</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>password</code> matches <code>hash</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or arity.</li><li><code>Error</code> — with <code>code = &quot;VAEL_CRYPTO_DETACHED&quot;</code> when a detached buffer is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bcryptHash, bcryptVerify } from "vael:crypto";

const hash = bcryptHash("s3cret", 4);
console.log(bcryptVerify("s3cret", hash), bcryptVerify("wrong", hash)); // true false
```

### bcryptVerifyAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bcryptVerifyAsync(password: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, hash: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Verify `password` against a bcrypt hash on the bounded worker pool.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Candidate password bytes or UTF-8 string.</td></tr><tr><td><code>hash</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Modular-crypt bcrypt hash string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if <code>password</code> matches <code>hash</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or arity.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, <code>&quot;VAEL_CRYPTO_BUSY&quot;</code>, or <code>&quot;VAEL_CRYPTO_NO_EXECUTOR&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bcryptHashAsync, bcryptVerifyAsync } from "vael:crypto";

const hash = await bcryptHashAsync("s3cret", 4);
console.log(await bcryptVerifyAsync("s3cret", hash)); // true
```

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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>secret</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Non-empty secret byte slice (<code>1..=8 MiB</code>).</td></tr><tr><td><code>threshold</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum shares needed for reconstruction (<code>2..=shareCount</code>).</td></tr><tr><td><code>shareCount</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total number of shares to produce (<code>threshold..=255</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#shamirshare">ShamirShare</a>[]</code> — Array of <code>shareCount</code> frozen <code>{ index, value }</code> share records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or arity.</li><li><code>RangeError</code> — when <code>threshold</code> or <code>shareCount</code> is out of range.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, <code>&quot;VAEL_CRYPTO_RANDOM&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, or <code>&quot;VAEL_CRYPTO_SHAMIR_SHARED&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { shamirCombine, shamirSplit } from "vael:crypto";

const shares = shamirSplit(new Uint8Array([1, 2, 3, 4]), 2, 3);
const recovered = shamirCombine([shares[0], shares[2]]);
console.log(recovered);
```

### shamirSplitAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> shamirSplitAsync(
  secret: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  threshold: <span class="vael-tok-kw">number</span>,
  shareCount: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#shamirshare">ShamirShare</a>[]&gt;;</code></pre>

Split `secret` into GF(256) Shamir shares on the bounded worker pool.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>secret</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Non-empty secret byte slice (<code>1..=8 MiB</code>).</td></tr><tr><td><code>threshold</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum shares needed for reconstruction (<code>2..=shareCount</code>).</td></tr><tr><td><code>shareCount</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total number of shares to produce (<code>threshold..=255</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#shamirshare">ShamirShare</a>[]&gt;</code> — Promise resolving to <code>shareCount</code> frozen <code>{ index, value }</code> share records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or arity.</li><li><code>RangeError</code> — when <code>threshold</code> or <code>shareCount</code> is out of range.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, <code>&quot;VAEL_CRYPTO_RANDOM&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, <code>&quot;VAEL_CRYPTO_SHAMIR_SHARED&quot;</code>, <code>&quot;VAEL_CRYPTO_BUSY&quot;</code>, or <code>&quot;VAEL_CRYPTO_NO_EXECUTOR&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { shamirCombineAsync, shamirSplitAsync } from "vael:crypto";

const shares = await shamirSplitAsync(new Uint8Array([9, 8, 7]), 2, 3);
const recovered = await shamirCombineAsync([shares[0], shares[1]]);
console.log(recovered);
```

### shamirCombine

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> shamirCombine(shares: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#shamirshare">ShamirShare</a>[], threshold?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously reconstruct a secret from GF(256) Shamir shares.

Shares are **not** authenticated. Limits: `2..=255` shares with identical
non-zero length (max 8 MiB per share, 64 MiB total).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>shares</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#shamirshare">ShamirShare</a>[]</code></td><td>At least 2 valid <code>ShamirShare</code> records with identical non-zero byte lengths.</td></tr><tr><td><code>threshold</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional minimum share count (<code>2..=255</code>, <code>&lt;= shares.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Reconstructed secret bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or arity.</li><li><code>RangeError</code> — when <code>threshold</code> or share index is out of range.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, <code>&quot;VAEL_CRYPTO_SHAMIR_DUPLICATE&quot;</code>, <code>&quot;VAEL_CRYPTO_SHAMIR_LENGTH&quot;</code>, or <code>&quot;VAEL_CRYPTO_SHAMIR_SHARED&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { shamirCombine, shamirSplit } from "vael:crypto";

const shares = shamirSplit(new Uint8Array([42, 99]), 2, 4);
const secret = shamirCombine([shares[1], shares[3]], 2);
console.log(secret); // Uint8Array(2) [ 42, 99 ]
```

### shamirCombineAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> shamirCombineAsync(
  shares: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#shamirshare">ShamirShare</a>[],
  threshold?: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Reconstruct a secret from GF(256) Shamir shares on the bounded worker pool.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>shares</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#shamirshare">ShamirShare</a>[]</code></td><td>At least 2 valid <code>ShamirShare</code> records with identical non-zero byte lengths.</td></tr><tr><td><code>threshold</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional minimum share count (<code>2..=255</code>, <code>&lt;= shares.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Promise resolving to reconstructed secret bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or arity.</li><li><code>RangeError</code> — when <code>threshold</code> or share index is out of range.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, <code>&quot;VAEL_CRYPTO_SHAMIR_DUPLICATE&quot;</code>, <code>&quot;VAEL_CRYPTO_SHAMIR_LENGTH&quot;</code>, <code>&quot;VAEL_CRYPTO_SHAMIR_SHARED&quot;</code>, <code>&quot;VAEL_CRYPTO_BUSY&quot;</code>, or <code>&quot;VAEL_CRYPTO_NO_EXECUTOR&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { shamirCombineAsync, shamirSplitAsync } from "vael:crypto";

const shares = await shamirSplitAsync(new Uint8Array([42, 99]), 2, 4);
const secret = await shamirCombineAsync([shares[0], shares[2]], 2);
console.log(secret);
```

### blake3

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> blake3(data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#blake3options">Blake3Options</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Compute a synchronous BLAKE3 digest or extendable output (XOF) of `data`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Input bytes or UTF-8 string.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#blake3options">Blake3Options</a></code></td><td>Optional XOF output length (<code>1..=65_536</code>, default <code>32</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Digest bytes of length <code>options?.outputLength ?? 32</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or arity.</li><li><code>RangeError</code> — when <code>outputLength</code> is outside <code>1..=65_536</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code> or <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { blake3 } from "vael:crypto";

const digest = blake3("hello");
console.log(digest.byteLength); // 32
```

```ts
import { blake3 } from "vael:crypto";

const xof = blake3(new Uint8Array([1, 2, 3]), { outputLength: 64 });
console.log(xof.byteLength); // 64
```

### blake3Keyed

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> blake3Keyed(
  key: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#blake3options">Blake3Options</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Compute a synchronous keyed BLAKE3 MAC/PRF over `data` using a 32-byte
`key`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Exactly 32 key bytes.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Input bytes or UTF-8 string.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#blake3options">Blake3Options</a></code></td><td>Optional XOF output length (<code>1..=65_536</code>, default <code>32</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Keyed digest bytes of length <code>options?.outputLength ?? 32</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or arity.</li><li><code>RangeError</code> — when <code>outputLength</code> is outside <code>1..=65_536</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_KEY&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, or <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { blake3Keyed, randomBytes } from "vael:crypto";

const key = randomBytes(32);
const mac = blake3Keyed(key, "message");
console.log(mac.byteLength); // 32
```

### blake3DeriveKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> blake3DeriveKey(
  context: <span class="vael-tok-kw">string</span>,
  keyMaterial: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#blake3options">Blake3Options</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously derive key material from `keyMaterial` using BLAKE3 key
derivation with domain-separation `context`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>context</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Domain-separation context string.</td></tr><tr><td><code>keyMaterial</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Input key material bytes or UTF-8 string.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#blake3options">Blake3Options</a></code></td><td>Optional XOF output length (<code>1..=65_536</code>, default <code>32</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Derived key bytes of length <code>options?.outputLength ?? 32</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or arity.</li><li><code>RangeError</code> — when <code>outputLength</code> is outside <code>1..=65_536</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code> or <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { blake3DeriveKey, randomBytes } from "vael:crypto";

const ikm = randomBytes(32);
const subkey = blake3DeriveKey("vaeljs 2026 session key", ikm, { outputLength: 32 });
console.log(subkey.byteLength); // 32
```

### blake2b

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> blake2b(data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#blake2options">Blake2Options</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Compute a synchronous BLAKE2b digest or keyed MAC over `data`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Input bytes or UTF-8 string.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#blake2options">Blake2Options</a></code></td><td>Optional <code>outputLength</code> (<code>1..=64</code>, default <code>64</code>) and <code>key</code> (<code>0..=64</code> bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Digest bytes of length <code>options?.outputLength ?? 64</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or arity.</li><li><code>RangeError</code> — when <code>outputLength</code> is outside <code>1..=64</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_KEY&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, or <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { blake2b } from "vael:crypto";

console.log(blake2b("hello").byteLength); // 64
console.log(blake2b("hello", { outputLength: 32 }).byteLength); // 32
```

### blake2s

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> blake2s(data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#blake2options">Blake2Options</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Compute a synchronous BLAKE2s digest or keyed MAC over `data`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Input bytes or UTF-8 string.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#blake2options">Blake2Options</a></code></td><td>Optional <code>outputLength</code> (<code>1..=32</code>, default <code>32</code>) and <code>key</code> (<code>0..=32</code> bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Digest bytes of length <code>options?.outputLength ?? 32</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or arity.</li><li><code>RangeError</code> — when <code>outputLength</code> is outside <code>1..=32</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_KEY&quot;</code>, <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>, or <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { blake2s, randomBytes } from "vael:crypto";

const mac = blake2s("hello", { key: randomBytes(32), outputLength: 16 });
console.log(mac.byteLength); // 16
```

## Interfaces

### CipherOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CipherOptions {
  padding?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `createEncryptor` and `createDecryptor` (`aes-256-cbc`
only; `aes-256-gcm` accepts no options).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>padding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable or disable PKCS#7 padding for <code>aes-256-cbc</code> (default: <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### Blake3Options

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Blake3Options {
  outputLength?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `blake3`, `blake3Keyed`, and `blake3DeriveKey`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>outputLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Output XOF digest length in bytes (<code>1..=65_536</code>, default: <code>32</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### Blake2Options

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Blake2Options {
  outputLength?: <span class="vael-tok-kw">number</span>;
  key?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
}</code></pre>

Options accepted by `blake2b` and `blake2s`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>outputLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Output digest length in bytes (<code>1..=64</code> for <code>blake2b</code>, default <code>64</code>; <code>1..=32</code> for <code>blake2s</code>, default <code>32</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Optional MAC key bytes (<code>0..=64</code> for <code>blake2b</code>, <code>0..=32</code> for <code>blake2s</code>; an empty <code>Uint8Array</code> behaves as unkeyed per RFC 7693 Section 2.5).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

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
  update(data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, encoding?: <a class="vael-type-link" href="#inputencoding">InputEncoding</a>): <span class="vael-tok-kw">this</span>;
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
<pre class="vael-sig"><code>update(data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, encoding?: <a class="vael-type-link" href="#inputencoding">InputEncoding</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Accumulate bytes or a UTF-8 string into the cipher (at most 8 MiB total per cipher object).
Buffers the chunk. Output is produced by `final()`. The total buffered
input for one cipher object is at most 8 MiB, not 8 MiB per call.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Input bytes or UTF-8 string (at most 8 MiB total per cipher object).</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputencoding">InputEncoding</a></code></td><td>Optional string input encoding (<code>&quot;utf8&quot;</code> / <code>&quot;utf-8&quot;</code> when <code>data</code> is a string).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This cipher, so <code>update</code> can be chained. Finalized bytes are returned by <code>final()</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or supplying an encoding with binary input.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_STATE&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, or <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createEncryptor, randomBytes } from "vael:crypto";

const enc = createEncryptor("aes-256-gcm", randomBytes(32), randomBytes(12));
try {
  enc.update("chunk-1", "utf8");
  console.log(enc.final().byteLength);
} finally {
  enc.close();
}
```

#### Cipher.final

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>final(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Perform the cipher operation over all buffered input and finalize the
cipher. For GCM decryption, verifies the authentication tag before
returning any plaintext.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Finalized ciphertext or authenticated plaintext bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_STATE&quot;</code>, <code>&quot;VAEL_CRYPTO_AUTH&quot;</code>, <code>&quot;VAEL_CRYPTO_PADDING&quot;</code>, <code>&quot;VAEL_CRYPTO_TAG&quot;</code>, or <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createEncryptor, randomBytes } from "vael:crypto";

const enc = createEncryptor("aes-256-cbc", randomBytes(32), randomBytes(16));
try {
  enc.update("secret");
  const ciphertext = enc.final();
  console.log(ciphertext.byteLength);
} finally {
  enc.close();
}
```

#### Cipher.setAAD

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>setAAD(aad: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Set GCM associated data (`aes-256-gcm` only, at most once before
`update` or `final`; max 8 MiB).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>aad</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Associated authenticated data bytes (max 8 MiB).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>aad</code> is not a <code>Uint8Array</code> or arity is wrong.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_STATE&quot;</code>, <code>&quot;VAEL_CRYPTO_UNSUPPORTED&quot;</code>, or <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createEncryptor, randomBytes } from "vael:crypto";

const enc = createEncryptor("aes-256-gcm", randomBytes(32), randomBytes(12));
try {
  enc.setAAD(new Uint8Array([1, 2])).update("payload");
  console.log(enc.final().byteLength);
} finally {
  enc.close();
}
```

#### Cipher.setAuthTag

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>setAuthTag(tag: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the expected 16-byte GCM authentication tag before `final()`
(`aes-256-gcm` decryptors only).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tag</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Expected 16-byte GCM authentication tag.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>tag</code> is not a <code>Uint8Array</code> or arity is wrong.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_STATE&quot;</code>, <code>&quot;VAEL_CRYPTO_UNSUPPORTED&quot;</code>, or <code>&quot;VAEL_CRYPTO_TAG&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createDecryptor, createEncryptor, randomBytes } from "vael:crypto";

const key = randomBytes(32);
const iv = randomBytes(12);
const enc = createEncryptor("aes-256-gcm", key, iv);
enc.update("msg");
const ct = enc.final();
const tag = enc.getAuthTag();
enc.close();
const dec = createDecryptor("aes-256-gcm", key, iv);
dec.setAuthTag(tag).update(ct);
console.log(dec.final().byteLength);
dec.close();
```

#### Cipher.getAuthTag

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>getAuthTag(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Return the 16-byte GCM authentication tag produced by `final()`
(`aes-256-gcm` encryptors only, after `final()`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — The 16-byte GCM authentication tag.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_STATE&quot;</code>, or <code>&quot;VAEL_CRYPTO_UNSUPPORTED&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createEncryptor, randomBytes } from "vael:crypto";

const enc = createEncryptor("aes-256-gcm", randomBytes(32), randomBytes(12));
try {
  enc.update("data");
  enc.final();
  console.log(enc.getAuthTag().byteLength); // 16
} finally {
  enc.close();
}
```

#### Cipher.setAutoPadding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>setAutoPadding(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Enable or disable CBC PKCS#7 padding before `final()` (`aes-256-cbc` only).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>enabled</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether PKCS#7 padding is enabled (<code>true</code> by default).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>enabled</code> is not a boolean or arity is wrong.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_STATE&quot;</code>, or <code>&quot;VAEL_CRYPTO_UNSUPPORTED&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createEncryptor, randomBytes } from "vael:crypto";

const enc = createEncryptor("aes-256-cbc", randomBytes(32), randomBytes(16));
try {
  enc.setAutoPadding(false).update(new Uint8Array(16));
  console.log(enc.final().byteLength); // 16
} finally {
  enc.close();
}
```

#### Cipher.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Release this cipher's native slot and buffered bytes. Idempotent.
Later calls throw `VAEL_CRYPTO_CLOSED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createEncryptor, randomBytes } from "vael:crypto";

const enc = createEncryptor("aes-256-gcm", randomBytes(32), randomBytes(12));
enc.close();
```

#### Cipher.dispose

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>dispose(): <span class="vael-tok-kw">void</span>;</code></pre>

Alias for `close()`. Idempotent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createEncryptor, randomBytes } from "vael:crypto";

const enc = createEncryptor("aes-256-gcm", randomBytes(32), randomBytes(12));
enc.dispose();
```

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

Add bytes or a UTF-8 string (at most 16 MiB total per hash object).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Input bytes or UTF-8 string (max 16 MiB).</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputencoding">InputEncoding</a></code></td><td>Optional string encoding (<code>&quot;utf8&quot;</code> / <code>&quot;utf-8&quot;</code> when <code>data</code> is a string).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types or supplying an encoding with binary input.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_DIGESTED&quot;</code>, <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>, or <code>&quot;VAEL_CRYPTO_DETACHED&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createHash } from "vael:crypto";

const hash = createHash("sha256").update("part-1").update("part-2");
console.log(hash.digest("hex"));
```

#### Hash.digest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>digest(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
digest(encoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Consume the hash state and return raw digest bytes.

Consume the hash state and return the digest encoded as a string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#digestencoding">DigestEncoding</a></code></td><td>Output digest encoding (<code>&quot;hex&quot;</code>, <code>&quot;base64&quot;</code>, <code>&quot;base64url&quot;</code>, <code>&quot;latin1&quot;</code>, or <code>&quot;binary&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Raw digest bytes.</li><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Encoded digest string.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_CRYPTO_CLOSED&quot;</code>, <code>&quot;VAEL_CRYPTO_DIGESTED&quot;</code>, or <code>&quot;VAEL_CRYPTO_LIMIT&quot;</code>.</li><li><code>TypeError</code> — on unsupported encoding (checked before consuming state).</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createHash } from "vael:crypto";

const raw = createHash("sha256").update("hello").digest();
console.log(raw.byteLength); // 32
```

```ts
import { createHash } from "vael:crypto";

const hex = createHash("sha256").update("hello").digest("hex");
console.log(hex.length); // 64
```

#### Hash.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Release native state without producing a digest. Idempotent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createHash } from "vael:crypto";

const hash = createHash("sha256").update("partial");
hash.close();
```

#### Hash.dispose

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>dispose(): <span class="vael-tok-kw">void</span>;</code></pre>

Alias for `close()`. Idempotent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createHmac } from "vael:crypto";

const hmac = createHmac("sha256", "key").update("partial");
hmac.dispose();
```

## Type Aliases

### HashAlgorithm

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> HashAlgorithm = <span class="vael-tok-str">&quot;sha256&quot;</span> | <span class="vael-tok-str">&quot;sha384&quot;</span> | <span class="vael-tok-str">&quot;sha512&quot;</span>;</code></pre>

Supported SHA-2 hash algorithms (case-insensitive).

### HmacAlgorithm

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> HmacAlgorithm = <span class="vael-tok-str">&quot;sha1&quot;</span> | <a class="vael-type-link" href="#hashalgorithm">HashAlgorithm</a>;</code></pre>

HMAC algorithms. SHA-1 is available only for legacy MAC interoperability.

### CipherAlgorithm

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CipherAlgorithm = <span class="vael-tok-str">&quot;aes-256-cbc&quot;</span> | <span class="vael-tok-str">&quot;aes-256-gcm&quot;</span>;</code></pre>

Supported symmetric cipher algorithms (case-insensitive).

### InputEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> InputEncoding = <span class="vael-tok-str">&quot;utf8&quot;</span> | <span class="vael-tok-str">&quot;utf-8&quot;</span>;</code></pre>

Supported string input encoding (UTF-8 only, case-insensitive).

### DigestEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DigestEncoding = <span class="vael-tok-str">&quot;hex&quot;</span> | <span class="vael-tok-str">&quot;base64&quot;</span> | <span class="vael-tok-str">&quot;base64url&quot;</span> | <span class="vael-tok-str">&quot;latin1&quot;</span> | <span class="vael-tok-str">&quot;binary&quot;</span>;</code></pre>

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
  | <span class="vael-tok-str">&quot;VAEL_CRYPTO_SHARED&quot;</span>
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
