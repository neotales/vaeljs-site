---
title: "node:string_decoder"
description: "Node-compatible incremental multi-byte character decoder (`node:string_decoder`)."
---

Node-compatible incremental multi-byte character decoder (`node:string_decoder`).

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:string_decoder"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { Buffer } from "node:buffer";
import { StringDecoder } from "node:string_decoder";

const decoder = new StringDecoder("utf8");
console.log(decoder.write(Buffer.from([0xe2, 0x82]))); // ""
console.log(decoder.write(Buffer.from([0xac]))); // "€"
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#stringdecoder"><div class="vael-api-toc-name"><code>StringDecoder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Stateful byte-to-string decoder preserving incomplete multi-byte sequences across <code>write()</code> calls.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#stringdecoderencoding"><div class="vael-api-toc-name"><code>StringDecoderEncoding</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Supported character encodings for <code>StringDecoder</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing <code>{ StringDecoder }</code>.</div></a>
</div></div>
</div>

## Classes

### StringDecoder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> StringDecoder {
  encoding: <a class="vael-type-link" href="#stringdecoderencoding">StringDecoderEncoding</a>;
  <span class="vael-tok-kw">readonly</span> lastChar: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  <span class="vael-tok-kw">readonly</span> lastNeed: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> lastTotal: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">constructor</span>(encoding?: <a class="vael-type-link" href="#stringdecoderencoding">StringDecoderEncoding</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>);
  write(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  end(buffer?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  text(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <span class="vael-tok-kw">string</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;
}</code></pre>

Stateful byte-to-string decoder preserving incomplete multi-byte sequences
across `write()` calls.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(encoding?: <a class="vael-type-link" href="#stringdecoderencoding">StringDecoderEncoding</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>);</code></pre>

Construct a `StringDecoder` for `encoding` (default `"utf8"`).
`null`, `undefined`, and `""` all select `"utf8"`, matching Node.js.
Calling without `new` throws a `TypeError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#stringdecoderencoding">StringDecoderEncoding</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Character encoding name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_UNKNOWN_ENCODING&quot;</code> when <code>encoding</code> is unsupported.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { StringDecoder } from "node:string_decoder";

const decoder = new StringDecoder("utf8");
console.log(decoder.encoding); // "utf8"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>encoding</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#stringdecoderencoding">StringDecoderEncoding</a></code></td><td>Normalized encoding name used by this decoder. Writable, but assigning to it is only a mirror: it does not change the encoding used for decoding (matching the runtime).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>lastChar</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Pending incomplete-sequence scratch buffer (legacy Node.js surface). A fresh view is returned on each access; the view exposes the full 4-byte pending buffer, so bytes beyond <code>lastTotal - lastNeed</code> may be stale leftovers from earlier input. Prefer <code>write()</code>/<code>end()</code> results.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>lastNeed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Bytes still needed to complete the pending multi-byte sequence (legacy Node.js surface).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>lastTotal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total expected length of the pending multi-byte sequence (legacy Node.js surface).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### StringDecoder.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Decode `buffer` to a string, retaining any incomplete trailing sequence
until the next `write()` or `end()` call.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <span class="vael-tok-kw">string</span></code></td><td>Byte buffer or view to decode.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Decoded string for all complete characters so far.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";
import { StringDecoder } from "node:string_decoder";

const decoder = new StringDecoder("utf8");
console.log(decoder.write(Buffer.from([0xe2, 0x82]))); // ""
console.log(decoder.write(Buffer.from([0xac]))); // "€"
```

#### StringDecoder.end

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>end(buffer?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Flush any remaining buffered bytes (and optionally decode a final `buffer`),
returning replacement characters for incomplete trailing sequences.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <span class="vael-tok-kw">string</span></code></td><td>Optional final byte buffer or view.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Remaining decoded string.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";
import { StringDecoder } from "node:string_decoder";

const decoder = new StringDecoder("utf8");
decoder.write(Buffer.from([0xe2, 0x82]));
console.log(decoder.end(Buffer.from([0xac]))); // "€"
```

#### StringDecoder.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>text(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <span class="vael-tok-kw">string</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Decode `buffer` starting at `offset`, discarding any pending bytes
from earlier `write()` calls first (matching Node.js).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <span class="vael-tok-kw">string</span></code></td><td>Byte buffer or view (or string) to decode.</td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional start offset (default <code>0</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Decoded string.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";
import { StringDecoder } from "node:string_decoder";

const decoder = new StringDecoder("utf8");
console.log(decoder.text(Buffer.from("hello"), 2)); // "llo"
```

## Type Aliases

### StringDecoderEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> StringDecoderEncoding =
  | <span class="vael-tok-str">&quot;utf8&quot;</span>
  | <span class="vael-tok-str">&quot;utf-8&quot;</span>
  | <span class="vael-tok-str">&quot;utf16le&quot;</span>
  | <span class="vael-tok-str">&quot;utf-16le&quot;</span>
  | <span class="vael-tok-str">&quot;ucs2&quot;</span>
  | <span class="vael-tok-str">&quot;ucs-2&quot;</span>
  | <span class="vael-tok-str">&quot;base64&quot;</span>
  | <span class="vael-tok-str">&quot;base64url&quot;</span>
  | <span class="vael-tok-str">&quot;latin1&quot;</span>
  | <span class="vael-tok-str">&quot;binary&quot;</span>
  | <span class="vael-tok-str">&quot;hex&quot;</span>
  | <span class="vael-tok-str">&quot;ascii&quot;</span>;</code></pre>

Supported character encodings for `StringDecoder`.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Stateful multi-byte `StringDecoder` class. @since 0.0.0-alpha.2 */</span>
  StringDecoder: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stringdecoder">StringDecoder</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing `{ StringDecoder }`.
