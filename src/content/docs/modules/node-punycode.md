---
title: "node:punycode"
description: "RFC 3492 Punycode conversion without WHATWG/IDNA normalization. Per-operation input limits (exceeding any of them throws RangeError)..."
---

RFC 3492 Punycode conversion without WHATWG/IDNA normalization.
Per-operation input limits (exceeding any of them throws RangeError):
`encode` accepts at most 4,096 UTF-16 units; `decode` accepts at
most 32,768 input units and produces at most 4,096 decoded code
points; `ucs2.decode`, `toASCII`, and `toUnicode` accept at most
8,192 UTF-16 units.
String inputs must be primitive strings (non-strings throw TypeError);
this strictness is a documented deviation from Node.js coercion.

The bare `punycode` specifier resolves to this same module object at
runtime in both engines, but following the repository-wide convention
for `node:*` aliases (see `node:sys`), only `node:punycode` is declared
for TypeScript; use the `node:` spelling in typed code.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:punycode"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">RFC 3492 Punycode conversion without WHATWG/IDNA normalization on <code>vjs</code> and native <code>vjs-lite</code> (inputs exceeding 4,096 UTF-16 code units throw <code>RangeError</code>); not available on <code>wasm32</code>.</div>
</div>

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#encode"><div class="vael-api-toc-name"><code>encode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Encode one label, without adding an <code>xn--</code> prefix.</div></a>
<a class="vael-api-toc-item" href="#decode"><div class="vael-api-toc-name"><code>decode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Decode one label, without an <code>xn--</code> prefix. Invalid input throws RangeError.</div></a>
<a class="vael-api-toc-item" href="#toascii"><div class="vael-api-toc-name"><code>toASCII</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#tounicode"><div class="vael-api-toc-name"><code>toUnicode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#version"><div class="vael-api-toc-name"><code>version</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#ucs2"><div class="vael-api-toc-name"><code>ucs2</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Default export of <code>node:punycode</code>.</div></a>
</div></div>
</div>

## Functions

### encode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> encode(input: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Encode one label, without adding an `xn--` prefix.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { encode } from "node:punycode";
console.log(encode("mañana"));
```

### decode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> decode(input: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Decode one label, without an `xn--` prefix. Invalid input throws RangeError.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { decode } from "node:punycode";
console.log(decode("maana-pta"));
```

### toASCII

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> toASCII(domain: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { toASCII } from "node:punycode";
console.log(toASCII("bücher.example"));
```

### toUnicode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> toUnicode(domain: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { toUnicode } from "node:punycode";
console.log(toUnicode("xn--bcher-kva.example"));
```

## Constants

### version

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> version: <span class="vael-tok-kw">string</span>;</code></pre>

### ucs2

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ucs2: {
  decode(input: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">number</span>[];
  encode(points: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<span class="vael-tok-kw">number</span>&gt;): <span class="vael-tok-kw">string</span>;
};</code></pre>

<div class="vael-api-sublabel">Methods</div>

#### ucs2.decode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>decode(input: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">number</span>[];</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ucs2 } from "node:punycode";
console.log(ucs2.decode("💩"));
```

#### ucs2.encode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>encode(points: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<span class="vael-tok-kw">number</span>&gt;): <span class="vael-tok-kw">string</span>;</code></pre>

Encode code points from an iterable of numbers (array, TypedArray,
generator). Non-iterable array-likes throw TypeError, matching Node.js.
Invalid code points throw `RangeError: Invalid code point N` on both
engines.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>points</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ucs2 } from "node:punycode";
console.log(ucs2.encode([0x1f4a9]));
```

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> punycode: {
  version: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#version">version</a>;
  ucs2: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#ucs2">ucs2</a>;
  encode: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#encode">encode</a>;
  decode: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#decode">decode</a>;
  toASCII: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#toascii">toASCII</a>;
  toUnicode: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#tounicode">toUnicode</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> punycode;</code></pre>

Default export of `node:punycode`.
