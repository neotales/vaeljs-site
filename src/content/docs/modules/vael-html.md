---
title: "vael:html"
description: "Synchronous HTML5 parsing, CSS selector querying, DOM traversal, attribute and `dataset` helpers, URL resolution, and safe tree manipulat..."
---

Synchronous HTML5 parsing, CSS selector querying, DOM traversal, attribute
and `dataset` helpers, URL resolution, and safe tree manipulation.

Available identically in `vjs` (`vaeljs`), `vjs-lite` (`vaeljs-lite`), and
`wasm32`. Never installed on `globalThis` — import explicitly from
`"vael:html"`.

Parsed documents hold native DOM arenas inside bounded runtime handle tables
and implement `[Symbol.dispose]()` (`using doc = parse(html)`), freeing
memory deterministically when disposed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:html"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-html</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Pure-Rust synchronous HTML5 parser and CSS selector DOM subset (<code>dom_query</code>) — works on <code>vjs</code>, <code>vjs-lite</code>, and <code>wasm32</code>.</div>
</div>

## Example

```ts
import { parse } from "vael:html";

using doc = parse(
  '<base href="/releases/"><a class="dl" href="v1.0.0.tar.zst">Download</a>',
  { baseUrl: "https://example.com/pkg/" },
);
const link = doc.querySelector("a.dl");
console.log(link?.resolveUrl()); // "https://example.com/releases/v1.0.0.tar.zst"
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#parse"><div class="vael-api-toc-name"><code>parse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parse a full HTML5 source string into a disposable <code>HtmlDocument</code>.</div></a>
<a class="vael-api-toc-item" href="#parsefragment"><div class="vael-api-toc-name"><code>parseFragment</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parse an HTML5 fragment string (in a <code>&lt;body&gt;</code> context) into a disposable <code>HtmlDocument</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#htmlerror"><div class="vael-api-toc-name"><code>HtmlError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Typed error thrown by <code>vael:html</code> parsing, selector, and DOM operations, carrying a stable <code>VAEL_HTML_*</code> error code.</div></a>
<a class="vael-api-toc-item" href="#classlist"><div class="vael-api-toc-name"><code>ClassList</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Live token-list view over an element's <code>class</code> attribute.</div></a>
<a class="vael-api-toc-item" href="#htmlelement"><div class="vael-api-toc-name"><code>HtmlElement</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Element handle belonging to an open <code>HtmlDocument</code>.</div></a>
<a class="vael-api-toc-item" href="#htmldocument"><div class="vael-api-toc-name"><code>HtmlDocument</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parsed HTML5 DOM tree or fragment backed by an engine-managed native DOM store. Supports deterministic disposal via <code>dispose()</code> and...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#parseoptions"><div class="vael-api-toc-name"><code>ParseOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>parse()</code> and <code>parseFragment()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#htmlerrorcode"><div class="vael-api-toc-name"><code>HtmlErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Stable machine-readable <code>VAEL_HTML_*</code> error codes exposed on <code>HtmlError.code</code>.</div></a>
</div></div>
</div>

## Functions

### parse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parse(html: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#parseoptions">ParseOptions</a>): <a class="vael-type-link" href="#htmldocument">HtmlDocument</a>;</code></pre>

Parse a full HTML5 source string into a disposable `HtmlDocument`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>html</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTML5 source string.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#parseoptions">ParseOptions</a></code></td><td>Optional <code>baseUrl</code> and <code>maxBytes</code> limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#htmldocument">HtmlDocument</a></code> — Parsed <code>HtmlDocument</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — on oversized input (<code>&quot;VAEL_HTML_TOO_LARGE&quot;</code>), invalid <code>baseUrl</code> (<code>&quot;VAEL_HTML_INVALID_URL&quot;</code>), invalid <code>maxBytes</code> (<code>&quot;VAEL_HTML_INVALID_OPTION&quot;</code>), or open-handle limit (<code>&quot;VAEL_HTML_TOO_MANY_DOCUMENTS&quot;</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<!DOCTYPE html><html><body><h1>Hi</h1></body></html>');
console.log(doc.querySelector("h1")?.textContent); // "Hi"
```

### parseFragment

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseFragment(html: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#parseoptions">ParseOptions</a>): <a class="vael-type-link" href="#htmldocument">HtmlDocument</a>;</code></pre>

Parse an HTML5 fragment string (in a `<body>` context) into a disposable
`HtmlDocument`.

Internally, the HTML5 fragment parser attaches top-level fragment nodes
beneath a synthetic `<html>` wrapper element. That wrapper is hidden from
`documentElement`, `head`, `body`, `parentElement`, `closest()`,
`outerHTML`, and `querySelector("html")` so fragment roots behave as
top-level siblings, though descendant selectors targeting `html` against
the underlying DOM tree may still match ancestors.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>html</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTML5 fragment source string.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#parseoptions">ParseOptions</a></code></td><td>Optional <code>baseUrl</code> and <code>maxBytes</code> limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#htmldocument">HtmlDocument</a></code> — Parsed <code>HtmlDocument</code> representing the fragment.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — on oversized input (<code>&quot;VAEL_HTML_TOO_LARGE&quot;</code>), invalid <code>baseUrl</code> (<code>&quot;VAEL_HTML_INVALID_URL&quot;</code>), invalid <code>maxBytes</code> (<code>&quot;VAEL_HTML_INVALID_OPTION&quot;</code>), or open-handle limit (<code>&quot;VAEL_HTML_TOO_MANY_DOCUMENTS&quot;</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseFragment } from "vael:html";

using frag = parseFragment('<li class="row">v0.4.2</li><li class="row">v0.4.1</li>');
console.log(frag.querySelectorAll("li.row").length); // 2
```

## Classes

### HtmlError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> HtmlError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-str">&quot;HtmlError&quot;</span>;
  <span class="vael-tok-kw">readonly</span> code: <a class="vael-type-link" href="#htmlerrorcode">HtmlErrorCode</a>;
  <span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#htmlerrorcode">HtmlErrorCode</a>, message: <span class="vael-tok-kw">string</span>);
}</code></pre>

Typed error thrown by `vael:html` parsing, selector, and DOM operations,
carrying a stable `VAEL_HTML_*` error code.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#htmlerrorcode">HtmlErrorCode</a>, message: <span class="vael-tok-kw">string</span>);</code></pre>

Construct an `HtmlError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#htmlerrorcode">HtmlErrorCode</a></code></td><td>Machine-readable <code>HtmlErrorCode</code>.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable error message.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { HtmlError } from "vael:html";

const err = new HtmlError("VAEL_HTML_INVALID_SELECTOR", "unexpected token");
console.log(err.name, err.code); // "HtmlError" "VAEL_HTML_INVALID_SELECTOR"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;HtmlError&quot;</span></code></td><td>Error name (<code>&quot;HtmlError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#htmlerrorcode">HtmlErrorCode</a></code></td><td>Machine-readable <code>VAEL_HTML_*</code> error classification.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### ClassList

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ClassList {
  private <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> length: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> value: <span class="vael-tok-kw">string</span>;
  contains(token: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  add(...tokens: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">void</span>;
  remove(...tokens: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">void</span>;
  toggle(token: <span class="vael-tok-kw">string</span>, force?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">boolean</span>;
  replace(oldToken: <span class="vael-tok-kw">string</span>, newToken: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  item(index: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  toArray(): <span class="vael-tok-kw">string</span>[];
  toString(): <span class="vael-tok-kw">string</span>;
  [Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
}</code></pre>

Live token-list view over an element's `class` attribute.

Operations on a `ClassList` whose owning `HtmlDocument` has been disposed
throw `HtmlError` with code `"VAEL_HTML_DISPOSED"`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code>private <span class="vael-tok-kw">constructor</span>();</code></pre>

Cannot be constructed directly; access via `HtmlElement.classList`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of unique class tokens currently on the element.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw <code>class</code> attribute string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ClassList.contains

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>contains(token: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `token` is present in the element's class list.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>token</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Single class token (no whitespace).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>token</code> is present.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div class="card active"></div>');
const el = doc.querySelector("div")!;
console.log(el.classList.contains("active")); // true
```

#### ClassList.add

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>add(...tokens: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Add one or more class tokens to the element if not already present.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...tokens</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Non-empty class tokens without ASCII whitespace.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_INVALID_OPTION&quot;</code> on empty or whitespace tokens, or <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div class="card"></div>');
const el = doc.querySelector("div")!;
el.classList.add("active", "highlighted");
console.log(el.className); // "card active highlighted"
```

#### ClassList.remove

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>remove(...tokens: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Remove one or more class tokens from the element.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...tokens</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Non-empty class tokens without ASCII whitespace.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_INVALID_OPTION&quot;</code> on empty or whitespace tokens, or <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div class="card active"></div>');
const el = doc.querySelector("div")!;
el.classList.remove("active");
console.log(el.className); // "card"
```

#### ClassList.toggle

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>toggle(token: <span class="vael-tok-kw">string</span>, force?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Toggle `token` on the element (or force presence when `force` is given).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>token</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Class token to toggle.</td></tr><tr><td><code>force</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Optional boolean forcing add (<code>true</code>) or remove (<code>false</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>token</code> is present after the operation.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_INVALID_OPTION&quot;</code> if <code>token</code> is empty or contains ASCII whitespace, or <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div class="card"></div>');
const el = doc.querySelector("div")!;
console.log(el.classList.toggle("active")); // true
console.log(el.classList.toggle("active")); // false
```

#### ClassList.replace

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>replace(oldToken: <span class="vael-tok-kw">string</span>, newToken: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Replace `oldToken` with `newToken` in place if `oldToken` is present.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>oldToken</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Existing class token to replace.</td></tr><tr><td><code>newToken</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Replacement class token.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>oldToken</code> existed and was replaced.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_INVALID_OPTION&quot;</code> if <code>oldToken</code> or <code>newToken</code> is empty or contains ASCII whitespace, or <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div class="btn btn-old"></div>');
const el = doc.querySelector("div")!;
console.log(el.classList.replace("btn-old", "btn-new")); // true
console.log(el.className); // "btn btn-new"
```

#### ClassList.item

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>item(index: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the class token at zero-based `index`, or `null` if out of bounds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>index</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zero-based token index.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Token string or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div class="card primary"></div>');
const el = doc.querySelector("div")!;
console.log(el.classList.item(1)); // "primary"
```

#### ClassList.toArray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>toArray(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return all unique class tokens in order as a plain array.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of class token strings.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div class="a b a"></div>');
const el = doc.querySelector("div")!;
console.log(el.classList.toArray()); // ["a", "b"]
```

#### ClassList.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>toString(): <span class="vael-tok-kw">string</span>;</code></pre>

Serialize the normalized class list as a space-delimited string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Space-separated class tokens.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div class="a b"></div>');
const el = doc.querySelector("div")!;
console.log(el.classList.toString()); // "a b"
```

#### ClassList.[Symbol.iterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>[Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Iterate over unique class tokens in order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Iterator yielding each class token string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div class="a b"></div>');
const el = doc.querySelector("div")!;
console.log([...el.classList]); // ["a", "b"]
```

### HtmlElement

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> HtmlElement {
  private <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> tagName: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> localName: <span class="vael-tok-kw">string</span>;
  id: <span class="vael-tok-kw">string</span>;
  className: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> classList: <a class="vael-type-link" href="#classlist">ClassList</a>;
  <span class="vael-tok-kw">readonly</span> dataset: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> textContent: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> ownText: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> innerHTML: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> outerHTML: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> parentElement: <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> children: <a class="vael-type-link" href="#htmlelement">HtmlElement</a>[];
  <span class="vael-tok-kw">readonly</span> firstElementChild: <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> lastElementChild: <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> nextElementSibling: <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> previousElementSibling: <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;
  getAttribute(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  setAttribute(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  removeAttribute(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  hasAttribute(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  getAttributeNames(): <span class="vael-tok-kw">string</span>[];
  resolveUrl(attr?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  querySelector(selector: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;
  querySelectorAll(selector: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a>[];
  getElementsByTagName(tagName: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a>[];
  getElementsByClassName(classNames: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a>[];
  closest(selector: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;
  matches(selector: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  isSameNode(other: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  remove(): <span class="vael-tok-kw">void</span>;
  replaceWith(html: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  append(html: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  appendText(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  prependText(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  setTextContent(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  resolveSafeUrl(value?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  prepend(html: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Element handle belonging to an open `HtmlDocument`.

Operations on elements whose owning `HtmlDocument` has been disposed throw
`HtmlError` with code `"VAEL_HTML_DISPOSED"`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code>private <span class="vael-tok-kw">constructor</span>();</code></pre>

Cannot be constructed directly; obtain handles via `HtmlDocument` or
`HtmlElement` traversal and query methods.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>tagName</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Element tag name in ASCII uppercase for HTML elements (e.g. <code>&quot;DIV&quot;</code>, <code>&quot;A&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>localName</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Element local name in lowercase for HTML elements (e.g. <code>&quot;div&quot;</code>, <code>&quot;a&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>id</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Value of the <code>id</code> attribute (<code>&quot;&quot;</code> when absent).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>className</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw <code>class</code> attribute string (<code>&quot;&quot;</code> when absent).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>classList</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#classlist">ClassList</a></code></td><td>Live <code>ClassList</code> helper for inspecting and mutating classes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>dataset</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Read-only snapshot object mapping camelCase keys derived from <code>data-*</code> attributes (<code>data-foo-bar</code> -&gt; <code>fooBar</code>) to their string values.<br><br>Because <code>dataset</code> returns a read-only snapshot, assigning properties on it does not mutate the element; use <code>setAttribute(&quot;data-...&quot;, ...)</code> or <code>removeAttribute(&quot;data-...&quot;)</code> to modify <code>data-*</code> attributes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>textContent</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Concatenated text content of this element and all descendants.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>ownText</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Concatenated text of direct text child nodes only (excluding descendant elements' text).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>innerHTML</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Serialized HTML of this element's children.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>outerHTML</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Serialized HTML of this element including its own start and end tags.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>parentElement</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span></code></td><td>Parent element, or <code>null</code> when this node is at the root or detached.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>children</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a>[]</code></td><td>Direct child elements in tree order as a plain array.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>firstElementChild</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span></code></td><td>First direct child element, or <code>null</code> if none.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>lastElementChild</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span></code></td><td>Last direct child element, or <code>null</code> if none.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>nextElementSibling</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span></code></td><td>Immediately following sibling element, or <code>null</code> if none.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>previousElementSibling</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span></code></td><td>Immediately preceding sibling element, or <code>null</code> if none.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### HtmlElement.getAttribute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>getAttribute(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the value of attribute `name`, or `null` if absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Attribute name (case-insensitive on HTML elements).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Attribute value or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<a href="/about">About</a>');
console.log(doc.querySelector("a")!.getAttribute("href")); // "/about"
```

#### HtmlElement.setAttribute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>setAttribute(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Set attribute `name` to `value`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Valid HTML attribute name.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Attribute value string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_INVALID_ATTRIBUTE&quot;</code> if <code>name</code> is invalid, or <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<a>Link</a>');
const a = doc.querySelector("a")!;
a.setAttribute("href", "https://vaeljs.com");
console.log(a.getAttribute("href")); // "https://vaeljs.com"
```

#### HtmlElement.removeAttribute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>removeAttribute(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove attribute `name` from this element if present.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Attribute name to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<button disabled>Go</button>');
const btn = doc.querySelector("button")!;
btn.removeAttribute("disabled");
console.log(btn.hasAttribute("disabled")); // false
```

#### HtmlElement.hasAttribute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>hasAttribute(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if attribute `name` exists on this element.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Attribute name to check.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when present.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<input type="text" required>');
console.log(doc.querySelector("input")!.hasAttribute("required")); // true
```

#### HtmlElement.getAttributeNames

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>getAttributeNames(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return all attribute names on this element in attribute order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of attribute names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<a id="top" href="#top">Top</a>');
console.log(doc.querySelector("a")!.getAttributeNames()); // ["id", "href"]
```

#### HtmlElement.resolveUrl

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>resolveUrl(attr?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Resolve the URL in attribute `attr` (default `"href"`) against the
owning `HtmlDocument`'s effective `baseURI` (`<base href>` resolved over
`ParseOptions.baseUrl`). Returns `null` if the attribute is absent or
relative without a base URL.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>attr</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Attribute name containing a URL (defaults to <code>&quot;href&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Resolved absolute URL string, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<img src="logo.png">', {
  baseUrl: "https://example.com/assets/",
});
console.log(doc.querySelector("img")!.resolveUrl("src")); // "https://example.com/assets/logo.png"
```

#### HtmlElement.querySelector

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>querySelector(selector: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the first descendant element matching CSS `selector`, or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>selector</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>CSS selector string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span></code> — First matching descendant <code>HtmlElement</code> or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_INVALID_SELECTOR&quot;</code> on invalid selector syntax, or <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div class="card"><a href="/x">Go</a></div>');
const card = doc.querySelector("div.card")!;
console.log(card.querySelector("a")?.getAttribute("href")); // "/x"
```

#### HtmlElement.querySelectorAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>querySelectorAll(selector: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a>[];</code></pre>

Return all descendant elements matching CSS `selector` in tree order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>selector</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>CSS selector string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a>[]</code> — Plain array of matching <code>HtmlElement</code> objects.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_INVALID_SELECTOR&quot;</code> on invalid selector syntax, or <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<ul><li>a</li><li>b</li></ul>');
const ul = doc.querySelector("ul")!;
console.log(ul.querySelectorAll("li").map((li) => li.textContent)); // ["a", "b"]
```

#### HtmlElement.getElementsByTagName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>getElementsByTagName(tagName: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a>[];</code></pre>

Return all descendant elements with matching tag name (`"*"` matches all).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tagName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Tag name (ASCII case-insensitive for HTML elements).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a>[]</code> — Plain array of matching <code>HtmlElement</code> objects.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div><span>1</span><span>2</span></div>');
const div = doc.querySelector("div")!;
console.log(div.getElementsByTagName("span").length); // 2
```

#### HtmlElement.getElementsByClassName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>getElementsByClassName(classNames: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a>[];</code></pre>

Return all descendant elements possessing all whitespace-separated
class tokens in `classNames`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>classNames</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Space-separated class names.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a>[]</code> — Plain array of matching <code>HtmlElement</code> objects.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div><p class="item active">1</p><p class="item">2</p></div>');
const div = doc.querySelector("div")!;
console.log(div.getElementsByClassName("item active").length); // 1
```

#### HtmlElement.closest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>closest(selector: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Walk up from this element (inclusive) and return the closest ancestor
matching CSS `selector`, or `null` if none matches.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>selector</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>CSS selector string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span></code> — Closest matching <code>HtmlElement</code> or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_INVALID_SELECTOR&quot;</code> on invalid selector syntax, or <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<table><tr data-id="7"><td><a href="#">edit</a></td></tr></table>');
const link = doc.querySelector("a")!;
console.log(link.closest("tr")?.dataset.id); // "7"
```

#### HtmlElement.matches

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>matches(selector: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if this element matches CSS `selector`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>selector</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>CSS selector string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if the element matches.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_INVALID_SELECTOR&quot;</code> on invalid selector syntax, or <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<a class="btn primary" href="/go">Go</a>');
console.log(doc.querySelector("a")!.matches("a.btn[href]")); // true
```

#### HtmlElement.isSameNode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>isSameNode(other: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when `other` is an `HtmlElement` wrapper for the same native
node in the same parsed doc. Repeated lookups of the same node may return
distinct wrapper objects (`el !== doc.querySelector("div")`), so use this
method for DOM-style node identity checks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>other</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Candidate value (non-elements return <code>false</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when both wrappers address the same doc and node.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument count or forged receiver.</li><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning doc was disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div id="a"></div>');
const one = doc.getElementById("a");
const two = doc.querySelector("div");
console.log(one !== two, one!.isSameNode(two)); // true true
```

#### HtmlElement.remove

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>remove(): <span class="vael-tok-kw">void</span>;</code></pre>

Detach this element from its parent in the DOM tree.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div><span class="ad">ad</span><p>keep</p></div>');
doc.querySelector("span.ad")?.remove();
console.log(doc.querySelector("div")!.innerHTML); // "<p>keep</p>"
```

#### HtmlElement.replaceWith

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>replaceWith(html: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Replace this element with nodes parsed from the HTML fragment `html`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>html</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Replacement HTML fragment string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_TOO_LARGE&quot;</code> if <code>html</code> or cumulative mutated bytes exceed the owning <code>HtmlDocument</code>'s byte budget, or <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div><em>old</em></div>');
doc.querySelector("em")!.replaceWith("<strong>new</strong>");
console.log(doc.querySelector("div")!.innerHTML); // "<strong>new</strong>"
```

#### HtmlElement.append

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>append(html: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Parse `html` as a fragment and append its nodes as the last children of
this element.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>html</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTML fragment string to append.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_TOO_LARGE&quot;</code> if <code>html</code> or cumulative mutated bytes exceed the owning <code>HtmlDocument</code>'s byte budget, or <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<ul><li>1</li></ul>');
doc.querySelector("ul")!.append("<li>2</li>");
console.log(doc.querySelector("ul")!.innerHTML); // "<li>1</li><li>2</li>"
```

#### HtmlElement.appendText

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>appendText(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Append text without parsing it as HTML. Empty text is a no-op.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Text to append.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";
const doc = parse("<div id=\"d\"></div>");
doc.getElementById("d").appendText("hi");
doc.dispose();
```

#### HtmlElement.prependText

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>prependText(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Prepend text without parsing it as HTML. Empty text is a no-op.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Text to prepend.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";
const doc = parse("<div id=\"d\">tail</div>");
doc.getElementById("d").prependText("hi");
doc.dispose();
```

#### HtmlElement.setTextContent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>setTextContent(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Replace text content. Empty text clears the node without adding an empty text node.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Replacement text.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";
const doc = parse("<div id=\"d\">old</div>");
doc.getElementById("d").setTextContent("new");
doc.dispose();
```

#### HtmlElement.resolveSafeUrl

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>resolveSafeUrl(value?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Resolve a URL and return it only for http, https, mailto, or tel.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional URL or path to resolve against the base URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — The safe URL, or null.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";
const doc = parse("<a id=\"a\" href=\"https://example.test\"></a>");
doc.getElementById("a").resolveSafeUrl();
doc.dispose();
```

#### HtmlElement.prepend

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>prepend(html: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Parse `html` as a fragment and prepend its nodes as the first children of
this element.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>html</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTML fragment string to prepend.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_TOO_LARGE&quot;</code> if <code>html</code> or cumulative mutated bytes exceed the owning <code>HtmlDocument</code>'s byte budget, or <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if the owning <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<ul><li>2</li></ul>');
doc.querySelector("ul")!.prepend("<li>1</li>");
console.log(doc.querySelector("ul")!.innerHTML); // "<li>1</li><li>2</li>"
```

### HtmlDocument

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> HtmlDocument {
  private <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> title: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> head: <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> body: <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> documentElement: <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> baseURI: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> outerHTML: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> textContent: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> disposed: <span class="vael-tok-kw">boolean</span>;
  querySelector(selector: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;
  querySelectorAll(selector: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a>[];
  getElementById(id: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;
  getElementsByTagName(tagName: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a>[];
  getElementsByClassName(classNames: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a>[];
  dispose(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Parsed HTML5 DOM tree or fragment backed by an engine-managed native DOM
store. Supports deterministic disposal via `dispose()` and
`using doc = parse(...)` (`[Symbol.dispose]()`).

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code>private <span class="vael-tok-kw">constructor</span>();</code></pre>

Cannot be constructed directly; create via `parse()` or `parseFragment()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>title</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Document title (<code>&lt;title&gt;</code> text with collapsed ASCII whitespace), or <code>&quot;&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>head</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span></code></td><td>The <code>&lt;head&gt;</code> element, or <code>null</code> if absent (e.g. on fragments).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>body</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span></code></td><td>The <code>&lt;body&gt;</code> element, or <code>null</code> if absent (e.g. on fragments).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>documentElement</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span></code></td><td>Root <code>&lt;html&gt;</code> element of a full HTML tree, or <code>null</code> for fragments.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>baseURI</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Effective <code>baseURI</code> respecting <code>&lt;base href&gt;</code> resolved against <code>ParseOptions.baseUrl</code>, or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>outerHTML</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Serialized HTML of the full page or fragment contents.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>textContent</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Concatenated text content of the parsed HTML or fragment.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>disposed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether this <code>HtmlDocument</code> handle has already been disposed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### HtmlDocument.querySelector

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>querySelector(selector: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the first element in tree order matching CSS `selector`, or
`null` if none matches.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>selector</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>CSS selector string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span></code> — First matching <code>HtmlElement</code> or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_INVALID_SELECTOR&quot;</code> on invalid selector syntax, or <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if this <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<main><h1 class="title">Hello</h1></main>');
console.log(doc.querySelector("h1.title")?.textContent); // "Hello"
```

#### HtmlDocument.querySelectorAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>querySelectorAll(selector: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a>[];</code></pre>

Return all elements matching CSS `selector` in tree order as a plain
array.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>selector</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>CSS selector string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a>[]</code> — Plain array of matching <code>HtmlElement</code> objects.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_INVALID_SELECTOR&quot;</code> on invalid selector syntax, or <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if this <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<a href="/a">A</a><a href="/b">B</a>');
console.log(doc.querySelectorAll("a").length); // 2
```

#### HtmlDocument.getElementById

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>getElementById(id: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the first element whose `id` attribute equals `id`, or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>id</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Exact element ID string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a> | <span class="vael-tok-kw">null</span></code> — Matching <code>HtmlElement</code> or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if this <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div id="app">ready</div>');
console.log(doc.getElementById("app")?.textContent); // "ready"
```

#### HtmlDocument.getElementsByTagName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>getElementsByTagName(tagName: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a>[];</code></pre>

Return all elements matching `tagName` (`"*"` matches every element).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tagName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Tag name (ASCII case-insensitive for HTML elements).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a>[]</code> — Plain array of matching <code>HtmlElement</code> objects.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if this <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<p>one</p><p>two</p>');
console.log(doc.getElementsByTagName("p").length); // 2
```

#### HtmlDocument.getElementsByClassName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>getElementsByClassName(classNames: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#htmlelement">HtmlElement</a>[];</code></pre>

Return all elements possessing every whitespace-separated class token in
`classNames`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>classNames</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Space-separated class names.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#htmlelement">HtmlElement</a>[]</code> — Plain array of matching <code>HtmlElement</code> objects.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HtmlError</code> — with <code>&quot;VAEL_HTML_DISPOSED&quot;</code> if this <code>HtmlDocument</code> has been disposed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

using doc = parse('<div class="card active"></div><div class="card"></div>');
console.log(doc.getElementsByClassName("card active").length); // 1
```

#### HtmlDocument.dispose

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>dispose(): <span class="vael-tok-kw">void</span>;</code></pre>

Release the native DOM arena associated with this `HtmlDocument`. Idempotent;
`dispose()` itself may be called repeatedly and `doc.disposed` returns `true`
after disposal, while other operations on the `HtmlDocument` or its elements
throw `HtmlError` with code `"VAEL_HTML_DISPOSED"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

const doc = parse('<p>hi</p>');
doc.dispose();
doc.dispose(); // safe no-op
```

#### HtmlDocument.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Alias of `dispose()` enabling deterministic cleanup with `using doc = parse(...)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:html";

{
  using doc = parse('<p>scoped</p>');
  console.log(doc.querySelector("p")?.textContent);
}
```

## Interfaces

### ParseOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ParseOptions {
  baseUrl?: <span class="vael-tok-kw">string</span>;
  maxBytes?: <span class="vael-tok-kw">number</span>;
  maxNodes?: <span class="vael-tok-kw">number</span>;
  maxDepth?: <span class="vael-tok-kw">number</span>;
  maxQueryResults?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `parse()` and `parseFragment()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>baseUrl</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional absolute base URL used for <code>baseURI</code> and <code>resolveUrl()</code>. Must be a valid absolute URL when provided.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum HTML input size in bytes (default <code>16 MiB</code>, hard ceiling <code>64 MiB</code>). Inputs exceeding this limit throw <code>HtmlError</code> with code <code>&quot;VAEL_HTML_TOO_LARGE&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>maxNodes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum retained nodes (default <code>1_000_000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>maxDepth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum nesting depth, including <code>&lt;template&gt;</code> contents (default <code>4096</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>maxQueryResults</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum materialized query or child-list results.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr></tbody></table></div>

## Type Aliases

### HtmlErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> HtmlErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_HTML_DISPOSED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_HTML_INVALID_DOCUMENT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_HTML_INVALID_NODE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_HTML_INVALID_SELECTOR&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_HTML_INVALID_URL&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_HTML_INVALID_OPTION&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_HTML_INVALID_ATTRIBUTE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_HTML_TOO_LARGE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_HTML_TOO_MANY_DOCUMENTS&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_HTML_LIMIT_EXCEEDED&quot;</span>;</code></pre>

Stable machine-readable `VAEL_HTML_*` error codes exposed on
`HtmlError.code`.
