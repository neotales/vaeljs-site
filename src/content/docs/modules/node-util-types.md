---
title: "node:util/types"
description: "Node-compatible runtime type-checking predicates (`node:util/types`)."
---

Node-compatible runtime type-checking predicates (`node:util/types`).

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:util/types"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { isDate, isMap, isUint8Array } from "node:util/types";

console.log(isDate(new Date())); // true
console.log(isMap(new Map())); // true
console.log(isUint8Array(new Uint8Array(4))); // true
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (38)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isanyarraybuffer"><div class="vael-api-toc-name"><code>isAnyArrayBuffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is an <code>ArrayBuffer</code> or <code>SharedArrayBuffer</code>.</div></a>
<a class="vael-api-toc-item" href="#isargumentsobject"><div class="vael-api-toc-name"><code>isArgumentsObject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is an <code>arguments</code> object.</div></a>
<a class="vael-api-toc-item" href="#isarraybuffer"><div class="vael-api-toc-name"><code>isArrayBuffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is an <code>ArrayBuffer</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isarraybufferview"><div class="vael-api-toc-name"><code>isArrayBufferView</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is an <code>ArrayBufferView</code> (<code>TypedArray</code> or <code>DataView</code>).</div></a>
<a class="vael-api-toc-item" href="#isasyncfunction"><div class="vael-api-toc-name"><code>isAsyncFunction</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is an <code>async</code> function.</div></a>
<a class="vael-api-toc-item" href="#isbigint64array"><div class="vael-api-toc-name"><code>isBigInt64Array</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>BigInt64Array</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isbiguint64array"><div class="vael-api-toc-name"><code>isBigUint64Array</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>BigUint64Array</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isbooleanobject"><div class="vael-api-toc-name"><code>isBooleanObject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a boxed <code>Boolean</code> object.</div></a>
<a class="vael-api-toc-item" href="#isboxedprimitive"><div class="vael-api-toc-name"><code>isBoxedPrimitive</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is any boxed primitive object (<code>Boolean</code>, <code>Number</code>, <code>String</code>, <code>Symbol</code>, <code>BigInt</code>).</div></a>
<a class="vael-api-toc-item" href="#isdataview"><div class="vael-api-toc-name"><code>isDataView</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>DataView</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isdate"><div class="vael-api-toc-name"><code>isDate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>Date</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isfloat32array"><div class="vael-api-toc-name"><code>isFloat32Array</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>Float32Array</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isfloat64array"><div class="vael-api-toc-name"><code>isFloat64Array</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>Float64Array</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isgeneratorfunction"><div class="vael-api-toc-name"><code>isGeneratorFunction</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a generator function.</div></a>
<a class="vael-api-toc-item" href="#isgeneratorobject"><div class="vael-api-toc-name"><code>isGeneratorObject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a generator object returned by a generator function.</div></a>
<a class="vael-api-toc-item" href="#isint8array"><div class="vael-api-toc-name"><code>isInt8Array</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is an <code>Int8Array</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isint16array"><div class="vael-api-toc-name"><code>isInt16Array</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is an <code>Int16Array</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isint32array"><div class="vael-api-toc-name"><code>isInt32Array</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is an <code>Int32Array</code> instance.</div></a>
<a class="vael-api-toc-item" href="#ismap"><div class="vael-api-toc-name"><code>isMap</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>Map</code> instance.</div></a>
<a class="vael-api-toc-item" href="#ismapiterator"><div class="vael-api-toc-name"><code>isMapIterator</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is an iterator returned by a <code>Map</code> instance.</div></a>
<a class="vael-api-toc-item" href="#ismodulenamespaceobject"><div class="vael-api-toc-name"><code>isModuleNamespaceObject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is an ES module namespace object.</div></a>
<a class="vael-api-toc-item" href="#isnativeerror"><div class="vael-api-toc-name"><code>isNativeError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a native <code>Error</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isnumberobject"><div class="vael-api-toc-name"><code>isNumberObject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a boxed <code>Number</code> object.</div></a>
<a class="vael-api-toc-item" href="#ispromise"><div class="vael-api-toc-name"><code>isPromise</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a native <code>Promise</code>.</div></a>
<a class="vael-api-toc-item" href="#isproxy"><div class="vael-api-toc-name"><code>isProxy</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>Proxy</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isregexp"><div class="vael-api-toc-name"><code>isRegExp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>RegExp</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isset"><div class="vael-api-toc-name"><code>isSet</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>Set</code> instance.</div></a>
<a class="vael-api-toc-item" href="#issetiterator"><div class="vael-api-toc-name"><code>isSetIterator</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is an iterator returned by a <code>Set</code> instance.</div></a>
<a class="vael-api-toc-item" href="#issharedarraybuffer"><div class="vael-api-toc-name"><code>isSharedArrayBuffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>SharedArrayBuffer</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isstringobject"><div class="vael-api-toc-name"><code>isStringObject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a boxed <code>String</code> object.</div></a>
<a class="vael-api-toc-item" href="#issymbolobject"><div class="vael-api-toc-name"><code>isSymbolObject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a boxed <code>Symbol</code> object.</div></a>
<a class="vael-api-toc-item" href="#istypedarray"><div class="vael-api-toc-name"><code>isTypedArray</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a built-in <code>TypedArray</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isuint8array"><div class="vael-api-toc-name"><code>isUint8Array</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>Uint8Array</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isuint8clampedarray"><div class="vael-api-toc-name"><code>isUint8ClampedArray</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>Uint8ClampedArray</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isuint16array"><div class="vael-api-toc-name"><code>isUint16Array</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>Uint16Array</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isuint32array"><div class="vael-api-toc-name"><code>isUint32Array</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>Uint32Array</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isweakmap"><div class="vael-api-toc-name"><code>isWeakMap</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>WeakMap</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isweakset"><div class="vael-api-toc-name"><code>isWeakSet</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a <code>WeakSet</code> instance.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing all <code>node:util/types</code> predicates.</div></a>
</div></div>
</div>

## Functions

### isAnyArrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAnyArrayBuffer(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> ArrayBufferLike;</code></pre>

Return `true` if `value` is an `ArrayBuffer` or `SharedArrayBuffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> ArrayBufferLike</code> — <code>true</code> if <code>value</code> is an <code>ArrayBuffer</code> or <code>SharedArrayBuffer</code>.</div></div>

### isArgumentsObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isArgumentsObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is an `arguments` object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>value</code> is an <code>arguments</code> object.</div></div>

### isArrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isArrayBuffer(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;</code></pre>

Return `true` if `value` is an `ArrayBuffer` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code> — <code>true</code> if <code>value</code> is an <code>ArrayBuffer</code>.</div></div>

### isArrayBufferView

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isArrayBufferView(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>;</code></pre>

Return `true` if `value` is an `ArrayBufferView` (`TypedArray` or `DataView`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code> — <code>true</code> if <code>value</code> is an <code>ArrayBufferView</code>.</div></div>

### isAsyncFunction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAsyncFunction(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is an `async` function.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>value</code> is an async function.</div></div>

### isBigInt64Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isBigInt64Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array" target="_blank" rel="noopener">BigInt64Array</a>;</code></pre>

Return `true` if `value` is a `BigInt64Array` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array" target="_blank" rel="noopener">BigInt64Array</a></code> — <code>true</code> if <code>value</code> is a <code>BigInt64Array</code>.</div></div>

### isBigUint64Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isBigUint64Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array" target="_blank" rel="noopener">BigUint64Array</a>;</code></pre>

Return `true` if `value` is a `BigUint64Array` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array" target="_blank" rel="noopener">BigUint64Array</a></code> — <code>true</code> if <code>value</code> is a <code>BigUint64Array</code>.</div></div>

### isBooleanObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isBooleanObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a boxed `Boolean` object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>value</code> is a <code>Boolean</code> object wrapper.</div></div>

### isBoxedPrimitive

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isBoxedPrimitive(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is any boxed primitive object (`Boolean`, `Number`, `String`, `Symbol`, `BigInt`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>value</code> is a boxed primitive object.</div></div>

### isDataView

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isDataView(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> DataView;</code></pre>

Return `true` if `value` is a `DataView` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> DataView</code> — <code>true</code> if <code>value</code> is a <code>DataView</code>.</div></div>

### isDate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isDate(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;</code></pre>

Return `true` if `value` is a `Date` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code> — <code>true</code> if <code>value</code> is a <code>Date</code>.</div></div>

### isFloat32Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isFloat32Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array" target="_blank" rel="noopener">Float32Array</a>;</code></pre>

Return `true` if `value` is a `Float32Array` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array" target="_blank" rel="noopener">Float32Array</a></code> — <code>true</code> if <code>value</code> is a <code>Float32Array</code>.</div></div>

### isFloat64Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isFloat64Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array" target="_blank" rel="noopener">Float64Array</a>;</code></pre>

Return `true` if `value` is a `Float64Array` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array" target="_blank" rel="noopener">Float64Array</a></code> — <code>true</code> if <code>value</code> is a <code>Float64Array</code>.</div></div>

### isGeneratorFunction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isGeneratorFunction(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a generator function.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>value</code> is a generator function.</div></div>

### isGeneratorObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isGeneratorObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a generator object returned by a generator function.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>value</code> is a generator object.</div></div>

### isInt8Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isInt8Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array" target="_blank" rel="noopener">Int8Array</a>;</code></pre>

Return `true` if `value` is an `Int8Array` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array" target="_blank" rel="noopener">Int8Array</a></code> — <code>true</code> if <code>value</code> is an <code>Int8Array</code>.</div></div>

### isInt16Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isInt16Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array" target="_blank" rel="noopener">Int16Array</a>;</code></pre>

Return `true` if `value` is an `Int16Array` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array" target="_blank" rel="noopener">Int16Array</a></code> — <code>true</code> if <code>value</code> is an <code>Int16Array</code>.</div></div>

### isInt32Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isInt32Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array" target="_blank" rel="noopener">Int32Array</a>;</code></pre>

Return `true` if `value` is an `Int32Array` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array" target="_blank" rel="noopener">Int32Array</a></code> — <code>true</code> if <code>value</code> is an <code>Int32Array</code>.</div></div>

### isMap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isMap(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" target="_blank" rel="noopener">Map</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Return `true` if `value` is a `Map` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" target="_blank" rel="noopener">Map</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;</code> — <code>true</code> if <code>value</code> is a <code>Map</code>.</div></div>

### isMapIterator

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isMapIterator(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is an iterator returned by a `Map` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>value</code> is a <code>Map</code> iterator.</div></div>

### isModuleNamespaceObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isModuleNamespaceObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is an ES module namespace object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>value</code> is a module namespace object.</div></div>

### isNativeError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isNativeError(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>;</code></pre>

Return `true` if `value` is a native `Error` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code> — <code>true</code> if <code>value</code> is a native <code>Error</code>.</div></div>

### isNumberObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isNumberObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a boxed `Number` object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>value</code> is a <code>Number</code> object wrapper.</div></div>

### isPromise

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isPromise(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Return `true` if `value` is a native `Promise`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code> — <code>true</code> if <code>value</code> is a <code>Promise</code>.</div></div>

### isProxy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isProxy(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a `Proxy` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>value</code> is a <code>Proxy</code>.</div></div>

### isRegExp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isRegExp(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a>;</code></pre>

Return `true` if `value` is a `RegExp` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a></code> — <code>true</code> if <code>value</code> is a <code>RegExp</code>.</div></div>

### isSet

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isSet(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set" target="_blank" rel="noopener">Set</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Return `true` if `value` is a `Set` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set" target="_blank" rel="noopener">Set</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code> — <code>true</code> if <code>value</code> is a <code>Set</code>.</div></div>

### isSetIterator

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isSetIterator(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is an iterator returned by a `Set` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>value</code> is a <code>Set</code> iterator.</div></div>

### isSharedArrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isSharedArrayBuffer(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>;</code></pre>

Return `true` if `value` is a `SharedArrayBuffer` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a></code> — <code>true</code> if <code>value</code> is a <code>SharedArrayBuffer</code>.</div></div>

### isStringObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isStringObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a boxed `String` object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>value</code> is a <code>String</code> object wrapper.</div></div>

### isSymbolObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isSymbolObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a boxed `Symbol` object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>value</code> is a <code>Symbol</code> object wrapper.</div></div>

### isTypedArray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isTypedArray(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>;</code></pre>

Return `true` if `value` is a built-in `TypedArray` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code> — <code>true</code> if <code>value</code> is a <code>TypedArray</code>.</div></div>

### isUint8Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isUint8Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Return `true` if `value` is a `Uint8Array` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — <code>true</code> if <code>value</code> is a <code>Uint8Array</code>.</div></div>

### isUint8ClampedArray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isUint8ClampedArray(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray" target="_blank" rel="noopener">Uint8ClampedArray</a>;</code></pre>

Return `true` if `value` is a `Uint8ClampedArray` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray" target="_blank" rel="noopener">Uint8ClampedArray</a></code> — <code>true</code> if <code>value</code> is a <code>Uint8ClampedArray</code>.</div></div>

### isUint16Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isUint16Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array" target="_blank" rel="noopener">Uint16Array</a>;</code></pre>

Return `true` if `value` is a `Uint16Array` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array" target="_blank" rel="noopener">Uint16Array</a></code> — <code>true</code> if <code>value</code> is a <code>Uint16Array</code>.</div></div>

### isUint32Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isUint32Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>;</code></pre>

Return `true` if `value` is a `Uint32Array` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a></code> — <code>true</code> if <code>value</code> is a <code>Uint32Array</code>.</div></div>

### isWeakMap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isWeakMap(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> WeakMap&lt;object, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Return `true` if `value` is a `WeakMap` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> WeakMap&lt;object, <span class="vael-tok-kw">unknown</span>&gt;</code> — <code>true</code> if <code>value</code> is a <code>WeakMap</code>.</div></div>

### isWeakSet

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isWeakSet(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> WeakSet&lt;object&gt;;</code></pre>

Return `true` if `value` is a `WeakSet` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> WeakSet&lt;object&gt;</code> — <code>true</code> if <code>value</code> is a <code>WeakSet</code>.</div></div>

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Check for ArrayBuffer or SharedArrayBuffer. @since 0.0.0-alpha.2 */</span>
  isAnyArrayBuffer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isanyarraybuffer">isAnyArrayBuffer</a>;
  <span class="vael-tok-cmt">/** Check for arguments object. @since 0.0.0-alpha.2 */</span>
  isArgumentsObject: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isargumentsobject">isArgumentsObject</a>;
  <span class="vael-tok-cmt">/** Check for ArrayBuffer. @since 0.0.0-alpha.2 */</span>
  isArrayBuffer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isarraybuffer">isArrayBuffer</a>;
  <span class="vael-tok-cmt">/** Check for ArrayBufferView. @since 0.0.0-alpha.2 */</span>
  isArrayBufferView: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isarraybufferview">isArrayBufferView</a>;
  <span class="vael-tok-cmt">/** Check for async function. @since 0.0.0-alpha.2 */</span>
  isAsyncFunction: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isasyncfunction">isAsyncFunction</a>;
  <span class="vael-tok-cmt">/** Check for BigInt64Array. @since 0.0.0-alpha.2 */</span>
  isBigInt64Array: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isbigint64array">isBigInt64Array</a>;
  <span class="vael-tok-cmt">/** Check for BigUint64Array. @since 0.0.0-alpha.2 */</span>
  isBigUint64Array: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isbiguint64array">isBigUint64Array</a>;
  <span class="vael-tok-cmt">/** Check for boxed Boolean object. @since 0.0.0-alpha.2 */</span>
  isBooleanObject: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isbooleanobject">isBooleanObject</a>;
  <span class="vael-tok-cmt">/** Check for boxed primitive object. @since 0.0.0-alpha.2 */</span>
  isBoxedPrimitive: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isboxedprimitive">isBoxedPrimitive</a>;
  <span class="vael-tok-cmt">/** Check for DataView. @since 0.0.0-alpha.2 */</span>
  isDataView: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isdataview">isDataView</a>;
  <span class="vael-tok-cmt">/** Check for Date. @since 0.0.0-alpha.2 */</span>
  isDate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isdate">isDate</a>;
  <span class="vael-tok-cmt">/** Check for Float32Array. @since 0.0.0-alpha.2 */</span>
  isFloat32Array: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isfloat32array">isFloat32Array</a>;
  <span class="vael-tok-cmt">/** Check for Float64Array. @since 0.0.0-alpha.2 */</span>
  isFloat64Array: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isfloat64array">isFloat64Array</a>;
  <span class="vael-tok-cmt">/** Check for generator function. @since 0.0.0-alpha.2 */</span>
  isGeneratorFunction: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isgeneratorfunction">isGeneratorFunction</a>;
  <span class="vael-tok-cmt">/** Check for generator object. @since 0.0.0-alpha.2 */</span>
  isGeneratorObject: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isgeneratorobject">isGeneratorObject</a>;
  <span class="vael-tok-cmt">/** Check for Int8Array. @since 0.0.0-alpha.2 */</span>
  isInt8Array: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isint8array">isInt8Array</a>;
  <span class="vael-tok-cmt">/** Check for Int16Array. @since 0.0.0-alpha.2 */</span>
  isInt16Array: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isint16array">isInt16Array</a>;
  <span class="vael-tok-cmt">/** Check for Int32Array. @since 0.0.0-alpha.2 */</span>
  isInt32Array: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isint32array">isInt32Array</a>;
  <span class="vael-tok-cmt">/** Check for Map. @since 0.0.0-alpha.2 */</span>
  isMap: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#ismap">isMap</a>;
  <span class="vael-tok-cmt">/** Check for Map iterator. @since 0.0.0-alpha.2 */</span>
  isMapIterator: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#ismapiterator">isMapIterator</a>;
  <span class="vael-tok-cmt">/** Check for ES module namespace object. @since 0.0.0-alpha.2 */</span>
  isModuleNamespaceObject: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#ismodulenamespaceobject">isModuleNamespaceObject</a>;
  <span class="vael-tok-cmt">/** Check for native Error. @since 0.0.0-alpha.2 */</span>
  isNativeError: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isnativeerror">isNativeError</a>;
  <span class="vael-tok-cmt">/** Check for boxed Number object. @since 0.0.0-alpha.2 */</span>
  isNumberObject: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isnumberobject">isNumberObject</a>;
  <span class="vael-tok-cmt">/** Check for native Promise. @since 0.0.0-alpha.2 */</span>
  isPromise: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#ispromise">isPromise</a>;
  <span class="vael-tok-cmt">/** Check for Proxy. @since 0.0.0-alpha.2 */</span>
  isProxy: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isproxy">isProxy</a>;
  <span class="vael-tok-cmt">/** Check for RegExp. @since 0.0.0-alpha.2 */</span>
  isRegExp: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isregexp">isRegExp</a>;
  <span class="vael-tok-cmt">/** Check for Set. @since 0.0.0-alpha.2 */</span>
  isSet: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isset">isSet</a>;
  <span class="vael-tok-cmt">/** Check for Set iterator. @since 0.0.0-alpha.2 */</span>
  isSetIterator: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#issetiterator">isSetIterator</a>;
  <span class="vael-tok-cmt">/** Check for SharedArrayBuffer. @since 0.0.0-alpha.2 */</span>
  isSharedArrayBuffer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#issharedarraybuffer">isSharedArrayBuffer</a>;
  <span class="vael-tok-cmt">/** Check for boxed String object. @since 0.0.0-alpha.2 */</span>
  isStringObject: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isstringobject">isStringObject</a>;
  <span class="vael-tok-cmt">/** Check for boxed Symbol object. @since 0.0.0-alpha.2 */</span>
  isSymbolObject: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#issymbolobject">isSymbolObject</a>;
  <span class="vael-tok-cmt">/** Check for TypedArray. @since 0.0.0-alpha.2 */</span>
  isTypedArray: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#istypedarray">isTypedArray</a>;
  <span class="vael-tok-cmt">/** Check for Uint8Array. @since 0.0.0-alpha.2 */</span>
  isUint8Array: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isuint8array">isUint8Array</a>;
  <span class="vael-tok-cmt">/** Check for Uint8ClampedArray. @since 0.0.0-alpha.2 */</span>
  isUint8ClampedArray: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isuint8clampedarray">isUint8ClampedArray</a>;
  <span class="vael-tok-cmt">/** Check for Uint16Array. @since 0.0.0-alpha.2 */</span>
  isUint16Array: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isuint16array">isUint16Array</a>;
  <span class="vael-tok-cmt">/** Check for Uint32Array. @since 0.0.0-alpha.2 */</span>
  isUint32Array: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isuint32array">isUint32Array</a>;
  <span class="vael-tok-cmt">/** Check for WeakMap. @since 0.0.0-alpha.2 */</span>
  isWeakMap: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isweakmap">isWeakMap</a>;
  <span class="vael-tok-cmt">/** Check for WeakSet. @since 0.0.0-alpha.2 */</span>
  isWeakSet: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isweakset">isWeakSet</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing all `node:util/types` predicates.
