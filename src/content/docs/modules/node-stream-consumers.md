---
title: "node:stream/consumers"
description: "Node-compatible stream consumption utilities (`node:stream/consumers`)."
---

Node-compatible stream consumption utilities (`node:stream/consumers`).

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

Policy divergence from Node: consumption is bounded to guard memory. Each
helper rejects with `ERR_OUT_OF_RANGE` when the collected output exceeds
64 MiB or the stream yields more than 65,536 chunks. `blob()` applies the
same 64 MiB byte budget.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:stream/consumers"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { Readable } from "node:stream";
import { text, json } from "node:stream/consumers";

const out = await text(Readable.from(["hello ", "world"]));
console.log(out); // "hello world"
const parsed = await json(Readable.from(['{"ok":true}']));
console.log(parsed);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#arraybuffer"><div class="vael-api-toc-name"><code>arrayBuffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Consume <code>stream</code> completely and resolve with an <code>ArrayBuffer</code> of its bytes.</div></a>
<a class="vael-api-toc-item" href="#blob"><div class="vael-api-toc-name"><code>blob</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Consume <code>stream</code> completely and resolve with a <code>Blob</code> of its bytes.</div></a>
<a class="vael-api-toc-item" href="#buffer"><div class="vael-api-toc-name"><code>buffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Consume <code>stream</code> completely and resolve with a <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></a>
<a class="vael-api-toc-item" href="#bytes"><div class="vael-api-toc-name"><code>bytes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Consume <code>stream</code> completely and resolve with a <code>Uint8Array</code> of its bytes.</div></a>
<a class="vael-api-toc-item" href="#json"><div class="vael-api-toc-name"><code>json</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Consume <code>stream</code> completely, decode as UTF-8, and parse with <code>JSON.parse</code>.</div></a>
<a class="vael-api-toc-item" href="#text"><div class="vael-api-toc-name"><code>text</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Consume <code>stream</code> completely and decode as a UTF-8 string.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#bloblike"><div class="vael-api-toc-name"><code>BlobLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Minimal <code>Blob</code> structural interface returned by <code>blob()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#streamconsumerinput"><div class="vael-api-toc-name"><code>StreamConsumerInput</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Stream-like input accepted by <code>node:stream/consumers</code> helpers (Node <code>Readable</code>, Web <code>ReadableStream</code>, or any <code>AsyncIterable</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing <code>{ arrayBuffer, blob, buffer, bytes, json, text }</code>.</div></a>
</div></div>
</div>

## Functions

### arrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> arrayBuffer(stream: <a class="vael-type-link" href="#streamconsumerinput">StreamConsumerInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Consume `stream` completely and resolve with an `ArrayBuffer` of its bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streamconsumerinput">StreamConsumerInput</a></code></td><td>Readable Node stream, Web stream, or async iterable.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code> — Promise resolving to the collected <code>ArrayBuffer</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";
import { arrayBuffer } from "node:stream/consumers";

const ab = await arrayBuffer(Readable.from(["hello"]));
console.log(ab.byteLength); // 5
```

### blob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> blob(stream: <a class="vael-type-link" href="#streamconsumerinput">StreamConsumerInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#bloblike">BlobLike</a>&gt;;</code></pre>

Consume `stream` completely and resolve with a `Blob` of its bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streamconsumerinput">StreamConsumerInput</a></code></td><td>Readable Node stream, Web stream, or async iterable.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#bloblike">BlobLike</a>&gt;</code> — Promise resolving to a <code>Blob</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";
import { blob } from "node:stream/consumers";

const b = await blob(Readable.from(["payload"]));
console.log(b.size, await b.text());
```

### buffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> buffer(stream: <a class="vael-type-link" href="#streamconsumerinput">StreamConsumerInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Consume `stream` completely and resolve with a `Buffer` (`Uint8Array` subclass).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streamconsumerinput">StreamConsumerInput</a></code></td><td>Readable Node stream, Web stream, or async iterable.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Promise resolving to the collected <code>Buffer</code> bytes.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";
import { buffer } from "node:stream/consumers";

const buf = await buffer(Readable.from(["hello"]));
console.log(buf.byteLength); // 5
```

### bytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bytes(stream: <a class="vael-type-link" href="#streamconsumerinput">StreamConsumerInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Consume `stream` completely and resolve with a `Uint8Array` of its bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streamconsumerinput">StreamConsumerInput</a></code></td><td>Readable Node stream, Web stream, or async iterable.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Promise resolving to the collected <code>Uint8Array</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";
import { bytes } from "node:stream/consumers";

const raw = await bytes(Readable.from(["hello"]));
console.log(raw.byteLength); // 5
```

### json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> json(stream: <a class="vael-type-link" href="#streamconsumerinput">StreamConsumerInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Consume `stream` completely, decode as UTF-8, and parse with `JSON.parse`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streamconsumerinput">StreamConsumerInput</a></code></td><td>Readable Node stream, Web stream, or async iterable.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code> — Promise resolving to the parsed JSON value.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";
import { json } from "node:stream/consumers";

const data = await json(Readable.from(['{"ok":true}']));
console.log(data); // { ok: true }
```

### text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> text(stream: <a class="vael-type-link" href="#streamconsumerinput">StreamConsumerInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Consume `stream` completely and decode as a UTF-8 string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streamconsumerinput">StreamConsumerInput</a></code></td><td>Readable Node stream, Web stream, or async iterable.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to the decoded UTF-8 string.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";
import { text } from "node:stream/consumers";

const out = await text(Readable.from(["hello ", "world"]));
console.log(out); // "hello world"
```

## Interfaces

### BlobLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> BlobLike {
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>;
  arrayBuffer(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>, contentType?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#bloblike">BlobLike</a>;
  stream(): <span class="vael-tok-kw">unknown</span>;
  <span class="vael-tok-kw">readonly</span> [Symbol.toStringTag]: <span class="vael-tok-kw">string</span>;
}</code></pre>

Minimal `Blob` structural interface returned by `blob()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total size of the blob in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>MIME media type string (empty string if unspecified).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>[Symbol.toStringTag]</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Brand string for <code>Object.prototype.toString.call(blob)</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### BlobLike.arrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>arrayBuffer(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Read blob contents into a new `ArrayBuffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";
import { blob } from "node:stream/consumers";

const b = await blob(Readable.from(["abc"]));
const ab = await b.arrayBuffer();
console.log(ab.byteLength); // 3
```

#### BlobLike.bytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Read blob contents into a `Uint8Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";
import { blob } from "node:stream/consumers";

const b = await blob(Readable.from(["abc"]));
console.log(await b.bytes());
```

#### BlobLike.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Decode blob contents as UTF-8 text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";
import { blob } from "node:stream/consumers";

const b = await blob(Readable.from(["hello"]));
console.log(await b.text()); // "hello"
```

#### BlobLike.slice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>, contentType?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#bloblike">BlobLike</a>;</code></pre>

Create a sliced `Blob` sharing the underlying data range.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>contentType</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#bloblike">BlobLike</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";
import { blob } from "node:stream/consumers";

const b = await blob(Readable.from(["abcdef"]));
console.log(await b.slice(0, 3).text()); // "abc"
```

#### BlobLike.stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>stream(): <span class="vael-tok-kw">unknown</span>;</code></pre>

Stream blob contents as byte chunks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";
import { blob } from "node:stream/consumers";

const b = await blob(Readable.from(["hello"]));
console.log(typeof b.stream().getReader);
```

## Type Aliases

### StreamConsumerInput

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> StreamConsumerInput = <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> };</code></pre>

Stream-like input accepted by `node:stream/consumers` helpers (Node `Readable`,
Web `ReadableStream`, or any `AsyncIterable`).

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Consume stream into an ArrayBuffer. @since 0.0.0-alpha.2 */</span>
  arrayBuffer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#arraybuffer">arrayBuffer</a>;
  <span class="vael-tok-cmt">/** Consume stream into a Blob. @since 0.0.0-alpha.2 */</span>
  blob: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#blob">blob</a>;
  <span class="vael-tok-cmt">/** Consume stream into a Buffer. @since 0.0.0-alpha.2 */</span>
  buffer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#buffer">buffer</a>;
  <span class="vael-tok-cmt">/** Consume stream into a Uint8Array. @since 0.0.0-alpha.2 */</span>
  bytes: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#bytes">bytes</a>;
  <span class="vael-tok-cmt">/** Consume stream and parse JSON. @since 0.0.0-alpha.2 */</span>
  json: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#json">json</a>;
  <span class="vael-tok-cmt">/** Consume stream and decode UTF-8 text. @since 0.0.0-alpha.2 */</span>
  text: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#text">text</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing `{ arrayBuffer, blob, buffer, bytes, json, text }`.
