---
title: "node:zlib"
description: "Node-compatible synchronous, callback, and streaming zlib compression (`node:zlib`)."
---

Node-compatible synchronous, callback, and streaming zlib compression (`node:zlib`).

Available in both `vjs` and native `vjs-lite` runtimes (synchronous,
callback, and streaming APIs; not available on `wasm32`). Enabled by
default unless `--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:zlib"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Synchronous <code>*Sync</code> helpers, <code>crc32</code>, callback-async, and streaming zlib APIs run on both <code>vjs</code> and native <code>vjs-lite</code> (<code>HostReactor</code>); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { gzipSync, gunzipSync } from "node:zlib";

const compressed = gzipSync("hello vaeljs");
console.log(gunzipSync(compressed).toString());
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (22)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#gzipsync"><div class="vael-api-toc-name"><code>gzipSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously compress <code>buf</code> with gzip.</div></a>
<a class="vael-api-toc-item" href="#gunzipsync"><div class="vael-api-toc-name"><code>gunzipSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously decompress gzip data in <code>buf</code>.</div></a>
<a class="vael-api-toc-item" href="#deflatesync"><div class="vael-api-toc-name"><code>deflateSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously compress <code>buf</code> with zlib deflate.</div></a>
<a class="vael-api-toc-item" href="#inflatesync"><div class="vael-api-toc-name"><code>inflateSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously decompress zlib deflate data in <code>buf</code>.</div></a>
<a class="vael-api-toc-item" href="#deflaterawsync"><div class="vael-api-toc-name"><code>deflateRawSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously compress <code>buf</code> with raw deflate (no zlib/gzip header).</div></a>
<a class="vael-api-toc-item" href="#inflaterawsync"><div class="vael-api-toc-name"><code>inflateRawSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously decompress raw deflate data in <code>buf</code>.</div></a>
<a class="vael-api-toc-item" href="#unzipsync"><div class="vael-api-toc-name"><code>unzipSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously decompress gzip- or deflate-compressed data (auto-detecting header).</div></a>
<a class="vael-api-toc-item" href="#crc32"><div class="vael-api-toc-name"><code>crc32</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Compute an unsigned 32-bit CRC-32 checksum over <code>data</code>.</div></a>
<a class="vael-api-toc-item" href="#gzip"><div class="vael-api-toc-name"><code>gzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously compress <code>buf</code> with gzip and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#gunzip"><div class="vael-api-toc-name"><code>gunzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously decompress gzip data in <code>buf</code> and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#deflate"><div class="vael-api-toc-name"><code>deflate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously compress <code>buf</code> with zlib deflate and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#inflate"><div class="vael-api-toc-name"><code>inflate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously decompress zlib deflate data in <code>buf</code> and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#deflateraw"><div class="vael-api-toc-name"><code>deflateRaw</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously compress <code>buf</code> with raw deflate and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#inflateraw"><div class="vael-api-toc-name"><code>inflateRaw</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously decompress raw deflate data in <code>buf</code> and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#unzip"><div class="vael-api-toc-name"><code>unzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously decompress gzip- or deflate-compressed data and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#creategzip"><div class="vael-api-toc-name"><code>createGzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a streaming gzip compression transform stream.</div></a>
<a class="vael-api-toc-item" href="#creategunzip"><div class="vael-api-toc-name"><code>createGunzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a streaming gzip decompression transform stream.</div></a>
<a class="vael-api-toc-item" href="#createdeflate"><div class="vael-api-toc-name"><code>createDeflate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a streaming zlib deflate compression transform stream.</div></a>
<a class="vael-api-toc-item" href="#createinflate"><div class="vael-api-toc-name"><code>createInflate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a streaming zlib inflate decompression transform stream.</div></a>
<a class="vael-api-toc-item" href="#createdeflateraw"><div class="vael-api-toc-name"><code>createDeflateRaw</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a streaming raw deflate compression transform stream.</div></a>
<a class="vael-api-toc-item" href="#createinflateraw"><div class="vael-api-toc-name"><code>createInflateRaw</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a streaming raw inflate decompression transform stream.</div></a>
<a class="vael-api-toc-item" href="#createunzip"><div class="vael-api-toc-name"><code>createUnzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a streaming auto-detecting gzip/deflate decompression transform stream.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#zliboptions"><div class="vael-api-toc-name"><code>ZlibOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Compression and decompression options accepted by <code>node:zlib</code> functions.</div></a>
<a class="vael-api-toc-item" href="#zlibstream"><div class="vael-api-toc-name"><code>ZlibStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Streaming transform interface returned by <code>createGzip</code>, <code>createGunzip</code>, and siblings.</div></a>
<a class="vael-api-toc-item" href="#zlibconstants"><div class="vael-api-toc-name"><code>ZlibConstants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Numeric constants exposed on <code>zlib.constants</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#inputtype"><div class="vael-api-toc-name"><code>InputType</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Binary or UTF-8 string input accepted by <code>node:zlib</code> functions.</div></a>
<a class="vael-api-toc-item" href="#compresscallback"><div class="vael-api-toc-name"><code>CompressCallback</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Callback signature for asynchronous <code>node:zlib</code> functions.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#constants-1"><div class="vael-api-toc-name"><code>constants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Zlib numeric constants.</div></a>
<a class="vael-api-toc-item" href="#codes"><div class="vael-api-toc-name"><code>codes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Bidirectional zlib status code map (<code>Z_OK</code> -&gt; <code>0</code>, <code>&quot;0&quot;</code> -&gt; <code>&quot;Z_OK&quot;</code>, etc.).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing all <code>node:zlib</code> functions, stream factories, and constants.</div></a>
</div></div>
</div>

## Functions

### gzipSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gzipSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously compress `buf` with gzip.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional compression parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Gzip-compressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { gzipSync } from "node:zlib";

const compressed = gzipSync("hello vaeljs");
console.log(compressed.byteLength);
```

```ts
import { constants, gzipSync } from "node:zlib";

const compressed = gzipSync("payload", { level: constants.Z_BEST_COMPRESSION });
console.log(compressed.byteLength);
```

### gunzipSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gunzipSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously decompress gzip data in `buf`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Gzip-compressed input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Decompressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { gunzipSync, gzipSync } from "node:zlib";

const raw = gunzipSync(gzipSync("hello"));
console.log(new TextDecoder().decode(raw)); // "hello"
```

### deflateSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deflateSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously compress `buf` with zlib deflate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional compression parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Deflate-compressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deflateSync } from "node:zlib";

const deflated = deflateSync("hello vaeljs");
console.log(deflated.byteLength);
```

### inflateSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inflateSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously decompress zlib deflate data in `buf`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Deflate-compressed input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Decompressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deflateSync, inflateSync } from "node:zlib";

const raw = inflateSync(deflateSync("hello"));
console.log(new TextDecoder().decode(raw)); // "hello"
```

### deflateRawSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deflateRawSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously compress `buf` with raw deflate (no zlib/gzip header).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional compression parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Raw-deflate compressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deflateRawSync } from "node:zlib";

const rawDeflated = deflateRawSync("hello raw");
console.log(rawDeflated.byteLength);
```

### inflateRawSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inflateRawSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously decompress raw deflate data in `buf`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Raw-deflate compressed input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Decompressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deflateRawSync, inflateRawSync } from "node:zlib";

const raw = inflateRawSync(deflateRawSync("hello raw"));
console.log(new TextDecoder().decode(raw)); // "hello raw"
```

### unzipSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unzipSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously decompress gzip- or deflate-compressed data (auto-detecting header).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Compressed input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Decompressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { gzipSync, unzipSync } from "node:zlib";

const raw = unzipSync(gzipSync("auto-detected"));
console.log(new TextDecoder().decode(raw));
```

### crc32

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> crc32(data: <a class="vael-type-link" href="#inputtype">InputType</a>, value?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Compute an unsigned 32-bit CRC-32 checksum over `data`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input bytes or UTF-8 string.</td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional initial CRC-32 seed (for incremental updates).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Unsigned 32-bit CRC-32 integer.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { crc32 } from "node:zlib";

const first = crc32("hello ");
const full = crc32("world", first);
console.log(full === crc32("hello world")); // true
```

### gzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gzip(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gzip(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously compress `buf` with gzip and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>gzip(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>gzip(buf, options, callback)</code></div><p>Asynchronously compress <code>buf</code> with gzip using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Compression options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { gzip } from "node:zlib";

gzip("hello", (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

```ts
import { constants, gzip } from "node:zlib";

gzip("hello", { level: constants.Z_BEST_SPEED }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### gunzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gunzip(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gunzip(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously decompress gzip data in `buf` and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>gunzip(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Gzip-compressed input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>gunzip(buf, options, callback)</code></div><p>Asynchronously decompress gzip data in <code>buf</code> using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Gzip-compressed input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Decompression options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { gunzip, gzipSync } from "node:zlib";

gunzip(gzipSync("hello"), (err, result) => {
  if (!err) console.log(new TextDecoder().decode(result));
});
```

```ts
import { gunzip, gzipSync } from "node:zlib";

gunzip(gzipSync("hello"), { maxOutputLength: 1024 }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### deflate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deflate(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deflate(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously compress `buf` with zlib deflate and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>deflate(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>deflate(buf, options, callback)</code></div><p>Asynchronously compress <code>buf</code> with zlib deflate using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Compression options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deflate } from "node:zlib";

deflate("hello", (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

```ts
import { constants, deflate } from "node:zlib";

deflate("hello", { level: constants.Z_BEST_COMPRESSION }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### inflate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inflate(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inflate(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously decompress zlib deflate data in `buf` and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>inflate(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Deflate-compressed input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>inflate(buf, options, callback)</code></div><p>Asynchronously decompress zlib deflate data in <code>buf</code> using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Deflate-compressed input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Decompression options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deflateSync, inflate } from "node:zlib";

inflate(deflateSync("hello"), (err, result) => {
  if (!err) console.log(new TextDecoder().decode(result));
});
```

```ts
import { deflateSync, inflate } from "node:zlib";

inflate(deflateSync("hello"), { maxOutputLength: 1024 }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### deflateRaw

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deflateRaw(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deflateRaw(
  buf: <a class="vael-type-link" href="#inputtype">InputType</a>,
  options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>,
  callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously compress `buf` with raw deflate and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>deflateRaw(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>deflateRaw(buf, options, callback)</code></div><p>Asynchronously compress <code>buf</code> with raw deflate using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Compression options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deflateRaw } from "node:zlib";

deflateRaw("hello", (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

```ts
import { constants, deflateRaw } from "node:zlib";

deflateRaw("hello", { level: constants.Z_BEST_SPEED }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### inflateRaw

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inflateRaw(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inflateRaw(
  buf: <a class="vael-type-link" href="#inputtype">InputType</a>,
  options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>,
  callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously decompress raw deflate data in `buf` and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>inflateRaw(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Raw-deflate compressed input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>inflateRaw(buf, options, callback)</code></div><p>Asynchronously decompress raw deflate data in <code>buf</code> using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Raw-deflate compressed input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Decompression options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deflateRawSync, inflateRaw } from "node:zlib";

inflateRaw(deflateRawSync("hello"), (err, result) => {
  if (!err) console.log(new TextDecoder().decode(result));
});
```

```ts
import { deflateRawSync, inflateRaw } from "node:zlib";

inflateRaw(deflateRawSync("hello"), { maxOutputLength: 1024 }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### unzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unzip(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unzip(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously decompress gzip- or deflate-compressed data and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>unzip(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Compressed input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>unzip(buf, options, callback)</code></div><p>Asynchronously decompress gzip- or deflate-compressed data using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Compressed input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Decompression options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { gzipSync, unzip } from "node:zlib";

unzip(gzipSync("hello"), (err, result) => {
  if (!err) console.log(new TextDecoder().decode(result));
});
```

```ts
import { deflateSync, unzip } from "node:zlib";

unzip(deflateSync("hello"), { maxOutputLength: 1024 }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### createGzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createGzip(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create a streaming gzip compression transform stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional compression options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Gzip <code>ZlibStream</code> transform.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.on("data", (chunk) => console.log(chunk.byteLength));
gzip.end("streaming payload");
```

### createGunzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createGunzip(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create a streaming gzip decompression transform stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Gunzip <code>ZlibStream</code> transform.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGunzip, gzipSync } from "node:zlib";

const gunzip = createGunzip();
gunzip.on("data", (chunk) => console.log(new TextDecoder().decode(chunk)));
gunzip.end(gzipSync("hello"));
```

### createDeflate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createDeflate(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create a streaming zlib deflate compression transform stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional compression options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Deflate <code>ZlibStream</code> transform.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createDeflate } from "node:zlib";

const deflate = createDeflate();
deflate.on("data", (chunk) => console.log(chunk.byteLength));
deflate.end("streaming payload");
```

### createInflate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createInflate(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create a streaming zlib inflate decompression transform stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Inflate <code>ZlibStream</code> transform.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createInflate, deflateSync } from "node:zlib";

const inflate = createInflate();
inflate.on("data", (chunk) => console.log(new TextDecoder().decode(chunk)));
inflate.end(deflateSync("hello"));
```

### createDeflateRaw

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createDeflateRaw(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create a streaming raw deflate compression transform stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional compression options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Raw deflate <code>ZlibStream</code> transform.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createDeflateRaw } from "node:zlib";

const deflateRaw = createDeflateRaw();
deflateRaw.on("data", (chunk) => console.log(chunk.byteLength));
deflateRaw.end("raw stream");
```

### createInflateRaw

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createInflateRaw(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create a streaming raw inflate decompression transform stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Raw inflate <code>ZlibStream</code> transform.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createInflateRaw, deflateRawSync } from "node:zlib";

const inflateRaw = createInflateRaw();
inflateRaw.on("data", (chunk) => console.log(new TextDecoder().decode(chunk)));
inflateRaw.end(deflateRawSync("raw stream"));
```

### createUnzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createUnzip(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create a streaming auto-detecting gzip/deflate decompression transform stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Unzip <code>ZlibStream</code> transform.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createUnzip, gzipSync } from "node:zlib";

const unzip = createUnzip();
unzip.on("data", (chunk) => console.log(new TextDecoder().decode(chunk)));
unzip.end(gzipSync("hello"));
```

## Interfaces

### ZlibOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ZlibOptions {
  flush?: <span class="vael-tok-kw">number</span>;
  finishFlush?: <span class="vael-tok-kw">number</span>;
  chunkSize?: <span class="vael-tok-kw">number</span>;
  windowBits?: <span class="vael-tok-kw">number</span>;
  level?: <span class="vael-tok-kw">number</span>;
  memLevel?: <span class="vael-tok-kw">number</span>;
  strategy?: <span class="vael-tok-kw">number</span>;
  dictionary?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;
  info?: <span class="vael-tok-kw">boolean</span>;
  maxOutputLength?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Compression and decompression options accepted by `node:zlib` functions.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>flush</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Flush mode constant (<code>Z_NO_FLUSH</code>, <code>Z_SYNC_FLUSH</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>finishFlush</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Final flush mode constant (<code>Z_FINISH</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>chunkSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Internal stream chunk size in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>windowBits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Base-2 logarithm of the LZ77 history buffer size (<code>8..=15</code> or negative for raw).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Compression level (<code>-1</code> or <code>0..=9</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>memLevel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Memory usage level (<code>1..=9</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>strategy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Compression strategy constant.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>dictionary</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td>Preset compression dictionary bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>info</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Return <code>{ buffer, engine }</code> metadata when <code>true</code> on sync calls.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxOutputLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum decompressed output bytes allowed (protects against zip bombs).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ZlibStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ZlibStream {
  <span class="vael-tok-kw">readonly</span> bytesWritten: <span class="vael-tok-kw">number</span>;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  pipe&lt;T <span class="vael-tok-kw">extends</span> { write(chunk: <span class="vael-tok-kw">any</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span>; end(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span> }&gt;(
      destination: T,
      options?: { end?: <span class="vael-tok-kw">boolean</span> },
    ): T;
  write(chunk: <a class="vael-type-link" href="#inputtype">InputType</a>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  write(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  end(chunk: <a class="vael-type-link" href="#inputtype">InputType</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  flush(kind?: <span class="vael-tok-kw">number</span> | (() =&gt; <span class="vael-tok-kw">void</span>), callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  close(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;
}</code></pre>

Streaming transform interface returned by `createGzip`, `createGunzip`, and siblings.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bytesWritten</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes written to the underlying zlib engine.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ZlibStream.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.on("data", (chunk) => console.log(chunk.length));
gzip.end("hello");
```

#### ZlibStream.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.once("end", () => console.log("done"));
gzip.end("hello");
```

#### ZlibStream.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove a stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
const onData = () => {};
gzip.on("data", onData);
gzip.off("data", onData);
```

#### ZlibStream.pipe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pipe&lt;T <span class="vael-tok-kw">extends</span> { write(chunk: <span class="vael-tok-kw">any</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span>; end(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span> }&gt;(
  destination: T,
  options?: { end?: <span class="vael-tok-kw">boolean</span> },
): T;</code></pre>

Pipe compressed/decompressed output into `destination`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>destination</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ end?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.pipe(new PassThrough());
gzip.end("hello");
```

#### ZlibStream.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(chunk: <a class="vael-type-link" href="#inputtype">InputType</a>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
write(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Write input chunk to the compression stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>write(chunk, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>write(chunk, encoding, callback?)</code></div><p>Write input chunk with encoding to the compression stream.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.write(new Uint8Array([1, 2, 3]));
gzip.end();
```

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.write("hello", "utf8", () => console.log("chunk written"));
gzip.end();
```

#### ZlibStream.end

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
end(chunk: <a class="vael-type-link" href="#inputtype">InputType</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Finish writing to the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>end(callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>end(chunk, callback?)</code></div><p>Write final chunk and finish the stream.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.end(() => console.log("flushed"));
```

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.end("final payload", () => console.log("done"));
```

#### ZlibStream.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>flush(kind?: <span class="vael-tok-kw">number</span> | (() =&gt; <span class="vael-tok-kw">void</span>), callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Flush pending output from the zlib stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>kind</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | (() =&gt; <span class="vael-tok-kw">void</span>)</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { constants, createGzip } from "node:zlib";

const gzip = createGzip();
gzip.write("chunk");
gzip.flush(constants.Z_SYNC_FLUSH, () => console.log("synced"));
```

#### ZlibStream.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Close and release the underlying zlib state.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.close(() => console.log("closed"));
```

#### ZlibStream.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Destroy the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.destroy();
```

### ZlibConstants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ZlibConstants {
  <span class="vael-tok-kw">readonly</span> Z_NO_FLUSH: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_PARTIAL_FLUSH: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_SYNC_FLUSH: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_FULL_FLUSH: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_FINISH: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_BLOCK: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_OK: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_STREAM_END: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_NEED_DICT: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_ERRNO: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_STREAM_ERROR: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_DATA_ERROR: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MEM_ERROR: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_BUF_ERROR: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_VERSION_ERROR: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_NO_COMPRESSION: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_BEST_SPEED: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_BEST_COMPRESSION: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_DEFAULT_COMPRESSION: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_FILTERED: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_HUFFMAN_ONLY: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_RLE: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_FIXED: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_DEFAULT_STRATEGY: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_DEFAULT_WINDOWBITS: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MIN_WINDOWBITS: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MAX_WINDOWBITS: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_DEFAULT_CHUNK: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MIN_CHUNK: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MAX_CHUNK: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_DEFAULT_MEMLEVEL: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MIN_MEMLEVEL: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MAX_MEMLEVEL: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_DEFAULT_LEVEL: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MIN_LEVEL: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MAX_LEVEL: <span class="vael-tok-kw">number</span>;
}</code></pre>

Numeric constants exposed on `zlib.constants`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>Z_NO_FLUSH</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>No flush (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_PARTIAL_FLUSH</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Partial flush (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_SYNC_FLUSH</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Sync flush (<code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_FULL_FLUSH</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Full flush (<code>3</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_FINISH</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Finish flush (<code>4</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_BLOCK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Block flush (<code>5</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_OK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Success status (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_STREAM_END</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Stream end status (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_NEED_DICT</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Preset dictionary needed (<code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_ERRNO</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>System error status (<code>-1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_STREAM_ERROR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Stream error status (<code>-2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_DATA_ERROR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Data error status (<code>-3</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MEM_ERROR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Memory error status (<code>-4</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_BUF_ERROR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Buffer error status (<code>-5</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_VERSION_ERROR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Version mismatch status (<code>-6</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_NO_COMPRESSION</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Compression level <code>0</code> (no compression).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_BEST_SPEED</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Compression level <code>1</code> (fastest).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_BEST_COMPRESSION</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Compression level <code>9</code> (best ratio).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_DEFAULT_COMPRESSION</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default compression level (<code>-1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_FILTERED</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Filtered strategy (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_HUFFMAN_ONLY</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Huffman-only strategy (<code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_RLE</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Run-length encoding strategy (<code>3</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_FIXED</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Fixed Huffman strategy (<code>4</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_DEFAULT_STRATEGY</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default compression strategy (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_DEFAULT_WINDOWBITS</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default <code>windowBits</code> (<code>15</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MIN_WINDOWBITS</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum <code>windowBits</code> (<code>8</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MAX_WINDOWBITS</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum <code>windowBits</code> (<code>15</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_DEFAULT_CHUNK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default chunk size (<code>16384</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MIN_CHUNK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum chunk size (<code>64</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MAX_CHUNK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum chunk size (<code>Infinity</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_DEFAULT_MEMLEVEL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default memory level (<code>8</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MIN_MEMLEVEL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum memory level (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MAX_MEMLEVEL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum memory level (<code>9</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_DEFAULT_LEVEL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default compression level (<code>-1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MIN_LEVEL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum compression level (<code>-1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MAX_LEVEL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum compression level (<code>9</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### InputType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> InputType = <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;</code></pre>

Binary or UTF-8 string input accepted by `node:zlib` functions.

### CompressCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CompressCallback = (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Callback signature for asynchronous `node:zlib` functions.

## Constants

### constants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> constants: <a class="vael-type-link" href="#zlibconstants">ZlibConstants</a>;</code></pre>

Zlib numeric constants.

### codes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> codes: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>&gt;&gt;;</code></pre>

Bidirectional zlib status code map (`Z_OK` -> `0`, `"0"` -> `"Z_OK"`, etc.).

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Synchronously gzip-compress data. @since 0.0.0-alpha.2 */</span>
  gzipSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#gzipsync">gzipSync</a>;
  <span class="vael-tok-cmt">/** Synchronously gzip-decompress data. @since 0.0.0-alpha.2 */</span>
  gunzipSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#gunzipsync">gunzipSync</a>;
  <span class="vael-tok-cmt">/** Synchronously deflate-compress data. @since 0.0.0-alpha.2 */</span>
  deflateSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deflatesync">deflateSync</a>;
  <span class="vael-tok-cmt">/** Synchronously deflate-decompress data. @since 0.0.0-alpha.2 */</span>
  inflateSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#inflatesync">inflateSync</a>;
  <span class="vael-tok-cmt">/** Synchronously raw-deflate-compress data. @since 0.0.0-alpha.2 */</span>
  deflateRawSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deflaterawsync">deflateRawSync</a>;
  <span class="vael-tok-cmt">/** Synchronously raw-deflate-decompress data. @since 0.0.0-alpha.2 */</span>
  inflateRawSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#inflaterawsync">inflateRawSync</a>;
  <span class="vael-tok-cmt">/** Synchronously auto-decompress gzip or deflate data. @since 0.0.0-alpha.2 */</span>
  unzipSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#unzipsync">unzipSync</a>;
  <span class="vael-tok-cmt">/** Compute CRC-32 checksum. @since 0.0.0-alpha.2 */</span>
  crc32: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#crc32">crc32</a>;
  <span class="vael-tok-cmt">/** Asynchronously gzip-compress data. @since 0.0.0-alpha.2 */</span>
  gzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#gzip">gzip</a>;
  <span class="vael-tok-cmt">/** Asynchronously gzip-decompress data. @since 0.0.0-alpha.2 */</span>
  gunzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#gunzip">gunzip</a>;
  <span class="vael-tok-cmt">/** Asynchronously deflate-compress data. @since 0.0.0-alpha.2 */</span>
  deflate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deflate">deflate</a>;
  <span class="vael-tok-cmt">/** Asynchronously deflate-decompress data. @since 0.0.0-alpha.2 */</span>
  inflate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#inflate">inflate</a>;
  <span class="vael-tok-cmt">/** Asynchronously raw-deflate-compress data. @since 0.0.0-alpha.2 */</span>
  deflateRaw: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deflateraw">deflateRaw</a>;
  <span class="vael-tok-cmt">/** Asynchronously raw-deflate-decompress data. @since 0.0.0-alpha.2 */</span>
  inflateRaw: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#inflateraw">inflateRaw</a>;
  <span class="vael-tok-cmt">/** Asynchronously auto-decompress gzip or deflate data. @since 0.0.0-alpha.2 */</span>
  unzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#unzip">unzip</a>;
  <span class="vael-tok-cmt">/** Create a gzip transform stream. @since 0.0.0-alpha.2 */</span>
  createGzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#creategzip">createGzip</a>;
  <span class="vael-tok-cmt">/** Create a gunzip transform stream. @since 0.0.0-alpha.2 */</span>
  createGunzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#creategunzip">createGunzip</a>;
  <span class="vael-tok-cmt">/** Create a deflate transform stream. @since 0.0.0-alpha.2 */</span>
  createDeflate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createdeflate">createDeflate</a>;
  <span class="vael-tok-cmt">/** Create an inflate transform stream. @since 0.0.0-alpha.2 */</span>
  createInflate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createinflate">createInflate</a>;
  <span class="vael-tok-cmt">/** Create a raw deflate transform stream. @since 0.0.0-alpha.2 */</span>
  createDeflateRaw: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createdeflateraw">createDeflateRaw</a>;
  <span class="vael-tok-cmt">/** Create a raw inflate transform stream. @since 0.0.0-alpha.2 */</span>
  createInflateRaw: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createinflateraw">createInflateRaw</a>;
  <span class="vael-tok-cmt">/** Create an unzip transform stream. @since 0.0.0-alpha.2 */</span>
  createUnzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createunzip">createUnzip</a>;
  <span class="vael-tok-cmt">/** Zlib numeric constants. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> constants: <a class="vael-type-link" href="#zlibconstants">ZlibConstants</a>;
  <span class="vael-tok-cmt">/** Bidirectional zlib status code map. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> codes: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>&gt;&gt;;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing all `node:zlib` functions, stream factories, and constants.
