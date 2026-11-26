---
title: "node:buffer"
description: "Node-compatible `Buffer` implementation backed by `Uint8Array`."
---

Node-compatible `Buffer` implementation backed by `Uint8Array`.

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:buffer"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from("hello vaeljs", "utf8");
console.log(buf.toString("hex"));
console.log(buf.toString("base64url"));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#buffer"><div class="vael-api-toc-name"><code>Buffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Fixed-length sequence of bytes extending <code>Uint8Array</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#bufferencoding"><div class="vael-api-toc-name"><code>BufferEncoding</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Supported character encodings for <code>Buffer</code> string conversions.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export object providing <code>{ Buffer }</code>.</div></a>
</div></div>
</div>

## Classes

### Buffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Buffer <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> {
  <span class="vael-tok-kw">static</span> from(value: <span class="vael-tok-kw">string</span>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  <span class="vael-tok-kw">static</span> from(value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>, byteOffset?: <span class="vael-tok-kw">number</span>, length?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  <span class="vael-tok-kw">static</span> from(value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ArrayLike</a>&lt;<span class="vael-tok-kw">number</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  <span class="vael-tok-kw">static</span> alloc(size: <span class="vael-tok-kw">number</span>, fill?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  <span class="vael-tok-kw">static</span> allocUnsafe(size: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  <span class="vael-tok-kw">static</span> concat(list: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>[], totalLength?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  <span class="vael-tok-kw">static</span> isBuffer(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#buffer">Buffer</a>;
  <span class="vael-tok-kw">static</span> byteLength(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <span class="vael-tok-kw">number</span>;
  toString(encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;
  toJSON(): { <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;Buffer&quot;</span>; data: <span class="vael-tok-kw">number</span>[] };
  equals(otherBuffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Fixed-length sequence of bytes extending `Uint8Array`.

Provides Node-compatible static constructors (`from`, `alloc`,
`allocUnsafe`, `concat`, `isBuffer`, `byteLength`) and instance helpers
(`toString`, `toJSON`, `equals`).

```ts
import { Buffer } from "node:buffer";

const a = Buffer.from("vael", "utf8");
const b = Buffer.alloc(4, 0x21);
const combined = Buffer.concat([a, b]);
console.log(combined.toString("utf8")); // "vael!!!!"
```

<div class="vael-api-sublabel">Methods</div>

#### Buffer.from

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> from(value: <span class="vael-tok-kw">string</span>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;
<span class="vael-tok-kw">static</span> from(value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>, byteOffset?: <span class="vael-tok-kw">number</span>, length?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;
<span class="vael-tok-kw">static</span> from(value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ArrayLike</a>&lt;<span class="vael-tok-kw">number</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Create a `Buffer` containing the encoded string `value`.

Decodes up to 16 MiB of input using `encoding` (default `"utf8"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>from(value, encoding?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>String to encode into bytes.</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Character encoding of <code>value</code> (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — Newly allocated <code>Buffer</code> containing the decoded bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>from(value, byteOffset?, length?)</code></div><p>Create a <code>Buffer</code> view over an <code>ArrayBuffer</code> or <code>SharedArrayBuffer</code>. Shares memory with the underlying buffer without copying.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a></code></td><td>Backing <code>ArrayBuffer</code> or <code>SharedArrayBuffer</code>.</td></tr><tr><td><code>byteOffset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to start the view at (default <code>0</code>).</td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to include in the view (default: to end of buffer).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — <code>Buffer</code> view sharing memory with <code>value</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>from(value)</code></div><p>Create a <code>Buffer</code> copied from an array-like or <code>ArrayBufferView</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ArrayLike</a>&lt;<span class="vael-tok-kw">number</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>Array of byte values, <code>TypedArray</code>, or <code>DataView</code> to copy.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — Newly allocated <code>Buffer</code> containing a copy of <code>value</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_UNKNOWN_ENCODING&quot;</code> when <code>encoding</code> is unsupported, or on malformed encoded input (<code>hex</code>, <code>base64</code>, <code>base64url</code>, <code>latin1</code>, <code>ascii</code>); when <code>value</code> is not an array-like object or <code>ArrayBufferView</code>.</li><li><code>RangeError</code> — with <code>code = &quot;ERR_OUT_OF_RANGE&quot;</code> when <code>value</code> exceeds 16 MiB; when <code>byteOffset</code> or <code>length</code> is out of bounds for <code>value</code>.</li></ul></div>

```ts
import { Buffer } from "node:buffer";

const bytes = Buffer.from("6869", "hex");
console.log(bytes.toString("utf8")); // "hi"
```

#### Buffer.alloc

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> alloc(size: <span class="vael-tok-kw">number</span>, fill?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Allocate a zero-filled (or `fill`-initialized) `Buffer` of `size` bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to allocate (non-negative integer).</td></tr><tr><td><code>fill</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Optional byte value, string, or <code>Uint8Array</code> pattern repeated to fill the buffer.</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Encoding used when <code>fill</code> is a string (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — Newly allocated and initialized <code>Buffer</code> of length <code>size</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when <code>size</code> is negative or not an integer.</li><li><code>TypeError</code> — with <code>code = &quot;ERR_UNKNOWN_ENCODING&quot;</code> when <code>encoding</code> is unsupported.</li></ul></div>

```ts
import { Buffer } from "node:buffer";

const padded = Buffer.alloc(6, "ab", "utf8");
console.log(padded.toString("utf8")); // "ababab"
```

#### Buffer.allocUnsafe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> allocUnsafe(size: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Allocate a `Buffer` of `size` bytes.

In `vaeljs`, newly allocated memory is zero-initialized for safety.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to allocate (non-negative integer).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — Newly allocated <code>Buffer</code> of length <code>size</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when <code>size</code> is negative or not an integer.</li></ul></div>

#### Buffer.concat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> concat(list: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>[], totalLength?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Concatenate an array of `Uint8Array` instances into a new `Buffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>list</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>[]</code></td><td>Array of <code>Buffer</code> or <code>Uint8Array</code> instances to concatenate.</td></tr><tr><td><code>totalLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional exact byte length of the resulting <code>Buffer</code> (truncated or zero-padded if different from the sum).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — New <code>Buffer</code> containing the concatenated bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>list</code> is not an array or contains a non-<code>Uint8Array</code> element.</li><li><code>RangeError</code> — when <code>totalLength</code> is negative or not an integer.</li></ul></div>

```ts
import { Buffer } from "node:buffer";

const out = Buffer.concat([Buffer.from("foo"), Buffer.from("bar")]);
console.log(out.toString("utf8")); // "foobar"
```

#### Buffer.isBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> isBuffer(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Return `true` if `value` is a `Buffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#buffer">Buffer</a></code> — <code>true</code> if <code>value</code> is an instance of <code>Buffer</code>, otherwise <code>false</code>.</div></div>

#### Buffer.byteLength

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> byteLength(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <span class="vael-tok-kw">number</span>;</code></pre>

Return the byte length of `value` when encoded with `encoding`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a></code></td><td>String, <code>ArrayBufferView</code>, <code>ArrayBuffer</code>, or <code>SharedArrayBuffer</code> to measure.</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Encoding applied when <code>value</code> is a string (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Byte length of <code>value</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>value</code> has an unsupported type or <code>encoding</code> is unknown (<code>ERR_UNKNOWN_ENCODING</code>).</li></ul></div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.byteLength("€", "utf8")); // 3
```

#### Buffer.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toString(encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Decode bytes `[start, end)` to a string using `encoding` (default `"utf8"`).

Negative `start` or `end` indices are resolved relative to `this.length`.
Invalid UTF-8 sequences are replaced with `U+FFFD`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Output string encoding (default <code>&quot;utf8&quot;</code>).</td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to begin decoding (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to stop decoding, exclusive (default <code>this.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Encoded string representation of the slice.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_UNKNOWN_ENCODING&quot;</code> when <code>encoding</code> is unsupported.</li></ul></div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from("hello", "utf8");
console.log(buf.toString("base64")); // "aGVsbG8="
```

#### Buffer.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toJSON(): { <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;Buffer&quot;</span>; data: <span class="vael-tok-kw">number</span>[] };</code></pre>

Return a JSON representation `{ type: "Buffer", data: number[] }`.

Invoked automatically by `JSON.stringify()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;Buffer&quot;</span>; data: <span class="vael-tok-kw">number</span>[] }</code> — Plain object with <code>type: &quot;Buffer&quot;</code> and byte values in <code>data</code>.</div></div>

#### Buffer.equals

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>equals(otherBuffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `this` and `otherBuffer` have identical bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>otherBuffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Other <code>Buffer</code> or <code>Uint8Array</code> to compare against.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if both buffers have the same length and identical byte values.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>otherBuffer</code> is not a <code>Uint8Array</code>.</li></ul></div>

## Type Aliases

### BufferEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> BufferEncoding = <span class="vael-tok-str">&quot;utf8&quot;</span> | <span class="vael-tok-str">&quot;utf-8&quot;</span> | <span class="vael-tok-str">&quot;hex&quot;</span> | <span class="vael-tok-str">&quot;base64&quot;</span> | <span class="vael-tok-str">&quot;base64url&quot;</span> | <span class="vael-tok-str">&quot;latin1&quot;</span> | <span class="vael-tok-str">&quot;ascii&quot;</span>;</code></pre>

Supported character encodings for `Buffer` string conversions.

Supports `"utf8"` / `"utf-8"`, `"hex"`, `"base64"`, `"base64url"`
(unpadded), `"latin1"`, and `"ascii"`.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** The `Buffer` class constructor. @since 0.0.0-alpha.0 */</span>
  Buffer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#buffer">Buffer</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing `{ Buffer }`.
