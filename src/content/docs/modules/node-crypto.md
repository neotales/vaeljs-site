---
title: "node:crypto"
description: "Node-compatible cryptographic hashes, HMACs, CSPRNG, PBKDF2, and constant-time comparison."
---

Node-compatible cryptographic hashes, HMACs, CSPRNG, PBKDF2, and constant-time comparison.

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

Supported digest algorithms are `"sha256"`, `"sha384"`, and `"sha512"`
(case-insensitive). Legacy algorithms such as MD5 and SHA-1 are intentionally
rejected with `ERR_CRYPTO_HASH_UNKNOWN` / `ERR_CRYPTO_INVALID_DIGEST`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:crypto"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const digest = createHash("sha256").update("hello").digest("hex");
const mac = createHmac("sha256", "secret").update("hello").digest();
const token = randomBytes(16);
console.log(digest, mac.byteLength, token.byteLength);
console.log(timingSafeEqual(mac, mac));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#randombytes"><div class="vael-api-toc-name"><code>randomBytes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generate <code>size</code> cryptographically strong pseudo-random bytes.</div></a>
<a class="vael-api-toc-item" href="#randomuuid"><div class="vael-api-toc-name"><code>randomUUID</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generate a random RFC 4122/9562 version 4 UUID string.</div></a>
<a class="vael-api-toc-item" href="#createhash"><div class="vael-api-toc-name"><code>createHash</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create an incremental <code>Hash</code> instance for <code>algorithm</code>.</div></a>
<a class="vael-api-toc-item" href="#createhmac"><div class="vael-api-toc-name"><code>createHmac</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create an incremental <code>Hmac</code> instance for <code>algorithm</code> and <code>key</code>.</div></a>
<a class="vael-api-toc-item" href="#pbkdf2sync"><div class="vael-api-toc-name"><code>pbkdf2Sync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously derive a key using PBKDF2-HMAC.</div></a>
<a class="vael-api-toc-item" href="#timingsafeequal"><div class="vael-api-toc-name"><code>timingSafeEqual</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Constant-time equality comparison for equal-length byte buffers.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#hash"><div class="vael-api-toc-name"><code>Hash</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Incremental cryptographic hash object returned by <code>createHash</code>.</div></a>
<a class="vael-api-toc-item" href="#hmac"><div class="vael-api-toc-name"><code>Hmac</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Incremental cryptographic HMAC object returned by <code>createHmac</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#digestencoding"><div class="vael-api-toc-name"><code>DigestEncoding</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Supported digest output encodings.</div></a>
<a class="vael-api-toc-item" href="#binarylike"><div class="vael-api-toc-name"><code>BinaryLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Binary or string input accepted by <code>Hash</code>, <code>Hmac</code>, and <code>pbkdf2Sync</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export object providing all <code>node:crypto</code> functions.</div></a>
</div></div>
</div>

## Functions

### randomBytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> randomBytes(size: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Generate `size` cryptographically strong pseudo-random bytes.

Backed by the operating system CSPRNG and bounded to 8 MiB per call.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of random bytes to generate (<code>0</code> to <code>8_388_608</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Newly allocated <code>Buffer</code> (<code>Uint8Array</code> subclass) filled with random bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when <code>size</code> is negative, not an integer, or exceeds 8 MiB (<code>VAEL_CRYPTO_LIMIT</code>).</li><li><code>Error</code> — if the operating system CSPRNG fails.</li></ul></div>

```ts
import { Buffer } from "node:buffer";
import { randomBytes } from "node:crypto";

const nonce = randomBytes(12);
console.log(Buffer.from(nonce).toString("hex"));
```

### randomUUID

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> randomUUID(): <span class="vael-tok-kw">string</span>;</code></pre>

Generate a random RFC 4122/9562 version 4 UUID string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Lowercase hyphenated UUID v4 string (36 characters).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code = &quot;ERR_UNAVAILABLE&quot;</code> if the operating system CSPRNG fails.</li></ul></div>

```ts
import { randomUUID } from "node:crypto";

const id = randomUUID();
console.log(id);
```

### createHash

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createHash(algorithm: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#hash">Hash</a>;</code></pre>

Create an incremental `Hash` instance for `algorithm`.

Supports `"sha256"`, `"sha384"`, and `"sha512"` (case-insensitive). Up to
1024 digest handles may be open simultaneously.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hash algorithm name (<code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#hash">Hash</a></code> — Incremental <code>Hash</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>algorithm</code> is not a string.</li><li><code>Error</code> — with <code>code = &quot;ERR_CRYPTO_HASH_UNKNOWN&quot;</code> when <code>algorithm</code> is unsupported.</li><li><code>RangeError</code> — with <code>code = &quot;ERR_CRYPTO_TOO_MANY_OBJECTS&quot;</code> if more than 1024 digest handles are open.</li></ul></div>

```ts
import { createHash } from "node:crypto";

const hex = createHash("sha256").update("vaeljs", "utf8").digest("hex");
console.log(hex);
```

### createHmac

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createHmac(algorithm: <span class="vael-tok-kw">string</span>, key: <a class="vael-type-link" href="#binarylike">BinaryLike</a>): <a class="vael-type-link" href="#hmac">Hmac</a>;</code></pre>

Create an incremental `Hmac` instance for `algorithm` and `key`.

Supports `"sha256"`, `"sha384"`, and `"sha512"` (case-insensitive), with
keys up to 1 MiB. Up to 1024 digest handles may be open simultaneously.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hash algorithm name (<code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Secret HMAC key (UTF-8 string or byte view, max 1 MiB).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#hmac">Hmac</a></code> — Incremental <code>Hmac</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>algorithm</code> is not a string or <code>key</code> has an invalid type.</li><li><code>Error</code> — with <code>code = &quot;ERR_CRYPTO_HASH_UNKNOWN&quot;</code> when <code>algorithm</code> is unsupported.</li><li><code>RangeError</code> — with <code>code = &quot;VAEL_CRYPTO_LIMIT&quot;</code> if <code>key</code> exceeds 1 MiB, or <code>&quot;ERR_CRYPTO_TOO_MANY_OBJECTS&quot;</code> if too many handles are open.</li></ul></div>

```ts
import { createHmac } from "node:crypto";

const tag = createHmac("sha256", "signing-key").update("payload").digest("base64url");
console.log(tag);
```

### pbkdf2Sync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> pbkdf2Sync(
  password: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  salt: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  iterations: <span class="vael-tok-kw">number</span>,
  keylen: <span class="vael-tok-kw">number</span>,
  digest: <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously derive a key using PBKDF2-HMAC.

Supports `"sha256"`, `"sha384"`, and `"sha512"` digests. Bounded to
`1..=1_000_000` iterations, `keylen <= 1024`, and 1 MiB max password/salt.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Input password bytes or UTF-8 string (max 1 MiB).</td></tr><tr><td><code>salt</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Cryptographic salt bytes or UTF-8 string (max 1 MiB).</td></tr><tr><td><code>iterations</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Iteration count (<code>1</code> to <code>1_000_000</code>).</td></tr><tr><td><code>keylen</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Derived key length in bytes (<code>0</code> to <code>1024</code>).</td></tr><tr><td><code>digest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hash algorithm name (<code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Derived key bytes as a <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_CRYPTO_INVALID_DIGEST&quot;</code> when <code>digest</code> is unsupported, or on invalid argument types.</li><li><code>RangeError</code> — when <code>iterations</code>, <code>keylen</code>, <code>password</code>, or <code>salt</code> is out of bounds.</li></ul></div>

```ts
import { Buffer } from "node:buffer";
import { pbkdf2Sync } from "node:crypto";

const key = pbkdf2Sync("passphrase", "salt-value", 10000, 32, "sha256");
console.log(Buffer.from(key).toString("hex"));
```

### timingSafeEqual

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> timingSafeEqual(a: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, b: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Constant-time equality comparison for equal-length byte buffers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>a</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>First <code>TypedArray</code> or <code>DataView</code> to compare.</td></tr><tr><td><code>b</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>Second <code>TypedArray</code> or <code>DataView</code> to compare (must have the same <code>byteLength</code> as <code>a</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>a</code> and <code>b</code> contain identical bytes, otherwise <code>false</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>a</code> or <code>b</code> is not an <code>ArrayBufferView</code>.</li><li><code>RangeError</code> — with <code>code = &quot;ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH&quot;</code> when <code>a.byteLength !== b.byteLength</code>.</li></ul></div>

```ts
import { Buffer } from "node:buffer";
import { timingSafeEqual } from "node:crypto";

const left = Buffer.from("secret", "utf8");
const right = Buffer.from("secret", "utf8");
console.log(timingSafeEqual(left, right)); // true
```

## Interfaces

### Hash

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Hash {
  update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, inputEncoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  digest(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  digest(encoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>): <span class="vael-tok-kw">string</span>;
}</code></pre>

Incremental cryptographic hash object returned by `createHash`.

<div class="vael-api-sublabel">Methods</div>

#### Hash.update

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, inputEncoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Update hash content with `data`.

May be called repeatedly before `digest()` up to 16 MiB total input per
digest object. Fails after `digest()` has been called.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Input bytes or string to feed into the hash state.</td></tr><tr><td><code>inputEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Encoding used when <code>data</code> is a string (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for method chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — if <code>digest()</code> was already called, or with <code>code = &quot;VAEL_CRYPTO_LIMIT&quot;</code> if cumulative input exceeds 16 MiB.</li><li><code>TypeError</code> — when <code>data</code> has an invalid type or <code>inputEncoding</code> is unknown (<code>ERR_UNKNOWN_ENCODING</code>).</li></ul></div>

#### Hash.digest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>digest(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
digest(encoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Compute raw digest bytes.

Finalizes the hash state; subsequent `update()` or `digest()` calls throw.

Compute encoded digest string.

Finalizes the hash state; subsequent `update()` or `digest()` calls throw.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#digestencoding">DigestEncoding</a></code></td><td>Output string encoding (<code>&quot;hex&quot;</code>, <code>&quot;base64&quot;</code>, <code>&quot;base64url&quot;</code>, <code>&quot;latin1&quot;</code>, or <code>&quot;binary&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Raw digest bytes as a <code>Buffer</code> (<code>Uint8Array</code> subclass).</li><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Encoded digest string.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — if <code>digest()</code> was already called.</li><li><code>TypeError</code> — with <code>code = &quot;ERR_UNKNOWN_ENCODING&quot;</code> when <code>encoding</code> is unsupported.</li></ul></div>

### Hmac

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Hmac {
  update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, inputEncoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  digest(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  digest(encoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>): <span class="vael-tok-kw">string</span>;
}</code></pre>

Incremental cryptographic HMAC object returned by `createHmac`.

<div class="vael-api-sublabel">Methods</div>

#### Hmac.update

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, inputEncoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Update HMAC content with `data`.

May be called repeatedly before `digest()` up to 16 MiB total input per
HMAC object. Fails after `digest()` has been called.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Input bytes or string to authenticate.</td></tr><tr><td><code>inputEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Encoding used when <code>data</code> is a string (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for method chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — if <code>digest()</code> was already called, or with <code>code = &quot;VAEL_CRYPTO_LIMIT&quot;</code> if cumulative input exceeds 16 MiB.</li><li><code>TypeError</code> — when <code>data</code> has an invalid type or <code>inputEncoding</code> is unknown (<code>ERR_UNKNOWN_ENCODING</code>).</li></ul></div>

#### Hmac.digest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>digest(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
digest(encoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Compute raw digest bytes.

Finalizes the HMAC state; subsequent `update()` or `digest()` calls throw.

Compute encoded digest string.

Finalizes the HMAC state; subsequent `update()` or `digest()` calls throw.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#digestencoding">DigestEncoding</a></code></td><td>Output string encoding (<code>&quot;hex&quot;</code>, <code>&quot;base64&quot;</code>, <code>&quot;base64url&quot;</code>, <code>&quot;latin1&quot;</code>, or <code>&quot;binary&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Raw HMAC tag bytes as a <code>Buffer</code> (<code>Uint8Array</code> subclass).</li><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Encoded HMAC tag string.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — if <code>digest()</code> was already called.</li><li><code>TypeError</code> — with <code>code = &quot;ERR_UNKNOWN_ENCODING&quot;</code> when <code>encoding</code> is unsupported.</li></ul></div>

## Type Aliases

### DigestEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DigestEncoding = <span class="vael-tok-str">&quot;hex&quot;</span> | <span class="vael-tok-str">&quot;base64&quot;</span> | <span class="vael-tok-str">&quot;base64url&quot;</span> | <span class="vael-tok-str">&quot;latin1&quot;</span> | <span class="vael-tok-str">&quot;binary&quot;</span>;</code></pre>

Supported digest output encodings.

### BinaryLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> BinaryLike = <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>;</code></pre>

Binary or string input accepted by `Hash`, `Hmac`, and `pbkdf2Sync`.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Generate cryptographically strong random bytes. @since 0.0.0-alpha.0 */</span>
  randomBytes: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#randombytes">randomBytes</a>;
  <span class="vael-tok-cmt">/** Generate an RFC 4122/9562 v4 UUID string. @since 0.0.0-alpha.0 */</span>
  randomUUID: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#randomuuid">randomUUID</a>;
  <span class="vael-tok-cmt">/** Create an incremental hash object. @since 0.0.0-alpha.0 */</span>
  createHash: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createhash">createHash</a>;
  <span class="vael-tok-cmt">/** Create an incremental HMAC object. @since 0.0.0-alpha.0 */</span>
  createHmac: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createhmac">createHmac</a>;
  <span class="vael-tok-cmt">/** Derive a key using PBKDF2-HMAC. @since 0.0.0-alpha.0 */</span>
  pbkdf2Sync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#pbkdf2sync">pbkdf2Sync</a>;
  <span class="vael-tok-cmt">/** Compare two equal-length buffers in constant time. @since 0.0.0-alpha.0 */</span>
  timingSafeEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#timingsafeequal">timingSafeEqual</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing all `node:crypto` functions.
