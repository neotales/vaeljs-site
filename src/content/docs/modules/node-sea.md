---
title: "node:sea"
description: "Single-executable application asset access (`node:sea`)."
---

Single-executable application asset access (`node:sea`).

`node:sea` is prefix-only: import `"node:sea"`, never `"sea"`. In a normal
`vjs` / `vjs-lite` process `isSea()` returns `false`; every asset getter then
throws an `Error` with code `ERR_NOT_IN_SINGLE_EXECUTABLE_APPLICATION`.

Embedders may inject a bounded, read-only asset bundle with
`RuntimeOptions::with_sea_assets` (Rust). Asset bytes are copied into fresh
`ArrayBuffer` and `Blob` values on every read, so guest mutation never
changes the underlying bundle.

Injected assets are capped at 128 MiB each, but `getAsset(key, encoding)` and
`getAssetAsBlob()` decode through the runtime's shared 64 MiB Blob /
`TextDecoder` budget: those two accessors throw a `RangeError` above 64 MiB,
while `getRawAsset()` still copies the full asset.

Available in `vjs`, `vjs-lite`, and the `wasm32` playground.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:sea"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; also built on <code>wasm32</code> when <code>node-compat</code> is compiled; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Prefix-only <code>node:sea</code> asset inspection (<code>isSea()</code>, <code>getAsset</code>, <code>getRawAsset</code>, <code>getAssetAsBlob</code>, <code>getAssetKeys</code>) with bounded host bundle injection via Rust <code>RuntimeOptions::with_sea_assets</code> (128 MiB per asset; 64 MiB TextDecoder/Blob decode budget). In normal <code>vjs</code> / <code>vjs-lite</code> CLI processes, <code>isSea()</code> returns <code>false</code>.</div>
</div>

## Example

```ts
import { isSea, getAsset, getAssetKeys } from "node:sea";

if (isSea()) {
  console.log(getAssetKeys());
  console.log(getAsset("config.json", "utf-8"));
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#issea"><div class="vael-api-toc-name"><code>isSea</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Return whether the current process runs inside a single-executable application with an injected asset bundle.</div></a>
<a class="vael-api-toc-item" href="#getasset"><div class="vael-api-toc-name"><code>getAsset</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Return a fresh copy of an asset as an <code>ArrayBuffer</code>, or decode it as a string when <code>encoding</code> is supplied.</div></a>
<a class="vael-api-toc-item" href="#getrawasset"><div class="vael-api-toc-name"><code>getRawAsset</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Return a fresh copy of an asset as an <code>ArrayBuffer</code>.</div></a>
<a class="vael-api-toc-item" href="#getassetasblob"><div class="vael-api-toc-name"><code>getAssetAsBlob</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Return an asset as a <code>Blob</code>. <code>options.type</code> sets the Blob MIME type.</div></a>
<a class="vael-api-toc-item" href="#getassetkeys"><div class="vael-api-toc-name"><code>getAssetKeys</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Return every asset key in insertion order.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Default export of <code>node:sea</code>.</div></a>
</div></div>
</div>

## Functions

### isSea

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isSea(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return whether the current process runs inside a single-executable
application with an injected asset bundle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isSea } from "node:sea";
console.log(isSea()); // false in a normal vjs/vjs-lite process
```

### getAsset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getAsset(key: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getAsset(key: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return a fresh copy of an asset as an `ArrayBuffer`, or decode it as a
string when `encoding` is supplied.

The encoding is interpreted by the WHATWG `TextDecoder`, so labels such as
`"utf-8"`, `"utf-16le"`, and `"latin1"` are accepted. `"base64"` and
`"hex"` are not `TextDecoder` labels and throw `RangeError`.

Throws `Error` with code `ERR_NOT_IN_SINGLE_EXECUTABLE_APPLICATION` outside
a single-executable application and
`ERR_SINGLE_EXECUTABLE_APPLICATION_ASSET_NOT_FOUND` for an unknown key.

Decode an asset with the named `TextDecoder` encoding.

Decoding is bounded by the runtime's 64 MiB Blob/`TextDecoder` budget; an
asset above that limit throws `RangeError`. Use `getRawAsset()` to read
larger assets.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></li><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { getAsset } from "node:sea";

const bytes = getAsset("logo.bin");          // ArrayBuffer copy
const text = getAsset("config.json", "utf-8"); // decoded string
```

```ts
import { getAsset } from "node:sea";
const text = getAsset("README.md", "utf-8");
```

### getRawAsset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getRawAsset(key: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;</code></pre>

Return a fresh copy of an asset as an `ArrayBuffer`.

Mutating the result never changes the injected bundle or later reads.
This accessor has no 64 MiB decode limit and returns assets up to the
128 MiB injection cap.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getRawAsset } from "node:sea";
const raw = getRawAsset("data.bin");
new Uint8Array(raw)[0] = 0; // affects only this copy
```

### getAssetAsBlob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getAssetAsBlob(
  key: <span class="vael-tok-kw">string</span>,
  options?: { <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>; endings?: <span class="vael-tok-str">&quot;transparent&quot;</span> | <span class="vael-tok-str">&quot;native&quot;</span> },
): Blob;</code></pre>

Return an asset as a `Blob`. `options.type` sets the Blob MIME type.

Building the Blob is bounded by the runtime's 64 MiB Blob budget; an asset
above that limit throws `RangeError` (`ERR_OUT_OF_RANGE`). Use
`getRawAsset()` to read larger assets.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>; endings?: <span class="vael-tok-str">&quot;transparent&quot;</span> | <span class="vael-tok-str">&quot;native&quot;</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">Blob</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getAssetAsBlob } from "node:sea";
const blob = getAssetAsBlob("image.png", { type: "image/png" });
console.log(blob.type);
```

### getAssetKeys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getAssetKeys(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return every asset key in insertion order.

Throws `Error` with code `ERR_NOT_IN_SINGLE_EXECUTABLE_APPLICATION` outside
a single-executable application.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getAssetKeys } from "node:sea";
for (const key of getAssetKeys()) console.log(key);
```

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> sea: {
  isSea: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#issea">isSea</a>;
  getAsset: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getasset">getAsset</a>;
  getRawAsset: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getrawasset">getRawAsset</a>;
  getAssetAsBlob: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getassetasblob">getAssetAsBlob</a>;
  getAssetKeys: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getassetkeys">getAssetKeys</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> sea;</code></pre>

Default export of `node:sea`.
