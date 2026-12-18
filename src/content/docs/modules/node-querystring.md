---
title: "node:querystring"
description: "Node-compatible URL query string parsing and serialization (`node:querystring`)."
---

Node-compatible URL query string parsing and serialization (`node:querystring`).

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:querystring"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { parse, stringify } from "node:querystring";

console.log(parse("foo=bar&tag=a&tag=b"));
console.log(stringify({ foo: "bar", tag: ["a", "b"] }));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#parse"><div class="vael-api-toc-name"><code>parse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Parse a URL query string <code>str</code> into a key/value object.</div></a>
<a class="vael-api-toc-item" href="#stringify"><div class="vael-api-toc-name"><code>stringify</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Serialize <code>obj</code> into a URL query string.</div></a>
<a class="vael-api-toc-item" href="#escape"><div class="vael-api-toc-name"><code>escape</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Percent-encode <code>str</code> for use in a URL query string.</div></a>
<a class="vael-api-toc-item" href="#unescape"><div class="vael-api-toc-name"><code>unescape</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Decode percent-encoded sequences in <code>str</code>. A literal <code>&quot;+&quot;</code> is preserved (unlike <code>parse</code>, which decodes <code>&quot;+&quot;</code> to a space), and malformed p...</div></a>
<a class="vael-api-toc-item" href="#unescapebuffer"><div class="vael-api-toc-name"><code>unescapeBuffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Byte-oriented percent-decoding of <code>str</code> into a <code>Buffer</code>: <code>%XX</code> sequences become bytes, other characters become their low byte, and <code>&quot;+&quot;</code>...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#parseoptions"><div class="vael-api-toc-name"><code>ParseOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>parse()</code> and <code>decode()</code>.</div></a>
<a class="vael-api-toc-item" href="#stringifyoptions"><div class="vael-api-toc-name"><code>StringifyOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>stringify()</code> and <code>encode()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#parsedurlquery"><div class="vael-api-toc-name"><code>ParsedUrlQuery</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Parsed query object returned by <code>parse()</code> and <code>decode()</code>.</div></a>
<a class="vael-api-toc-item" href="#parsedurlqueryinput"><div class="vael-api-toc-name"><code>ParsedUrlQueryInput</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Input object accepted by <code>stringify()</code> and <code>encode()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#decode"><div class="vael-api-toc-name"><code>decode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Alias for <code>parse</code>.</div></a>
<a class="vael-api-toc-item" href="#encode"><div class="vael-api-toc-name"><code>encode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Alias for <code>stringify</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing <code>{ parse, stringify, escape, unescape, unescapeBuffer, decode, encode }</code>.</div></a>
</div></div>
</div>

## Functions

### parse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parse(
  str: <span class="vael-tok-kw">string</span>,
  sep?: <span class="vael-tok-kw">string</span>,
  eq?: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#parseoptions">ParseOptions</a>,
): <a class="vael-type-link" href="#parsedurlquery">ParsedUrlQuery</a>;</code></pre>

Parse a URL query string `str` into a key/value object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>str</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Query string to parse.</td></tr><tr><td><code>sep</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Pair delimiter substring (default <code>&quot;&amp;&quot;</code>).</td></tr><tr><td><code>eq</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Key/value assignment delimiter substring (default <code>&quot;=&quot;</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#parseoptions">ParseOptions</a></code></td><td>Optional <code>maxKeys</code> and custom <code>decodeURIComponent</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#parsedurlquery">ParsedUrlQuery</a></code> — Parsed query object.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "node:querystring";

console.log(parse("name=vael&tag=a&tag=b"));
// { name: "vael", tag: ["a", "b"] }
```

### stringify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stringify(
  obj?: <a class="vael-type-link" href="#parsedurlqueryinput">ParsedUrlQueryInput</a>,
  sep?: <span class="vael-tok-kw">string</span>,
  eq?: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#stringifyoptions">StringifyOptions</a>,
): <span class="vael-tok-kw">string</span>;</code></pre>

Serialize `obj` into a URL query string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>obj</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#parsedurlqueryinput">ParsedUrlQueryInput</a></code></td><td>Object of query parameters to serialize.</td></tr><tr><td><code>sep</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Pair delimiter substring (default <code>&quot;&amp;&quot;</code>).</td></tr><tr><td><code>eq</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Key/value assignment delimiter substring (default <code>&quot;=&quot;</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#stringifyoptions">StringifyOptions</a></code></td><td>Optional custom <code>encodeURIComponent</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Serialized query string.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stringify } from "node:querystring";

console.log(stringify({ name: "vael", tag: ["a", "b"] }));
// "name=vael&tag=a&tag=b"
```

### escape

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> escape(str: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Percent-encode `str` for use in a URL query string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>str</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>String to percent-encode.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Percent-encoded string.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { escape } from "node:querystring";

console.log(escape("hello world&more=1")); // "hello%20world%26more%3D1"
```

### unescape

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unescape(str: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Decode percent-encoded sequences in `str`. A literal `"+"` is preserved
(unlike `parse`, which decodes `"+"` to a space), and malformed percent
sequences are decoded byte-wise with U+FFFD replacement.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>str</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Percent-encoded string to decode.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Decoded string.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { unescape } from "node:querystring";

console.log(unescape("hello+world%21")); // "hello+world!"
```

### unescapeBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unescapeBuffer(s: <span class="vael-tok-kw">string</span>, decodeSpaces?: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>;</code></pre>

Byte-oriented percent-decoding of `str` into a `Buffer`: `%XX` sequences
become bytes, other characters become their low byte, and `"+"` becomes
a space only when `decodeSpaces` is true.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>s</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>String to decode.</td></tr><tr><td><code>decodeSpaces</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>When true, decode <code>&quot;+&quot;</code> to a space.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a></code> — Decoded bytes.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { unescapeBuffer } from "node:querystring";

console.log(unescapeBuffer("a+b%20c", true).toString()); // "a b c"
```

## Interfaces

### ParseOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ParseOptions {
  maxKeys?: <span class="vael-tok-kw">number</span>;
  decodeURIComponent?: (str: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">string</span>;
}</code></pre>

Options accepted by `parse()` and `decode()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxKeys</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of keys to parse (<code>0</code> for unlimited, default <code>1000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>decodeURIComponent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(str: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">string</span></code></td><td>Custom percent-decoding function (defaults to <code>unescape</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### StringifyOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StringifyOptions {
  encodeURIComponent?: (str: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">string</span>;
}</code></pre>

Options accepted by `stringify()` and `encode()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>encodeURIComponent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(str: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">string</span></code></td><td>Custom percent-encoding function (defaults to <code>escape</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### ParsedUrlQuery

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ParsedUrlQuery = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Parsed query object returned by `parse()` and `decode()`.

### ParsedUrlQueryInput

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ParsedUrlQueryInput = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;
  <span class="vael-tok-kw">string</span>,
  <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">boolean</span>)[] | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>
&gt;;</code></pre>

Input object accepted by `stringify()` and `encode()`.

## Constants

### decode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> decode: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#parse">parse</a>;</code></pre>

Alias for `parse`.

### encode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> encode: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stringify">stringify</a>;</code></pre>

Alias for `stringify`.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Parse a URL query string. @since 0.0.0-alpha.2 */</span>
  parse: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#parse">parse</a>;
  <span class="vael-tok-cmt">/** Serialize an object into a URL query string. @since 0.0.0-alpha.2 */</span>
  stringify: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stringify">stringify</a>;
  <span class="vael-tok-cmt">/** Percent-encode a query string component. @since 0.0.0-alpha.2 */</span>
  escape: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#escape">escape</a>;
  <span class="vael-tok-cmt">/** Decode a percent-encoded query string component. @since 0.0.0-alpha.2 */</span>
  unescape: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#unescape">unescape</a>;
  <span class="vael-tok-cmt">/** Byte-oriented percent-decoding into a Buffer. @since 0.0.0-alpha.19 */</span>
  unescapeBuffer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#unescapebuffer">unescapeBuffer</a>;
  <span class="vael-tok-cmt">/** Alias for `parse`. @since 0.0.0-alpha.2 */</span>
  decode: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#decode">decode</a>;
  <span class="vael-tok-cmt">/** Alias for `stringify`. @since 0.0.0-alpha.2 */</span>
  encode: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#encode">encode</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing `{ parse, stringify, escape, unescape, unescapeBuffer, decode, encode }`.
