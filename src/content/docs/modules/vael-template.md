---
title: "vael:template"
description: "Go `text/template` engine with Sprig helpers, template sets, and HTML escaping."
---

Go `text/template` engine with Sprig helpers, template sets, and HTML escaping.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:template"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-template</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { createTemplateSet, render } from "vael:template";

const html = render(
  "<h1>{{ .title | upper }}</h1><p>{{ .msg }}</p>",
  { title: "vaeljs", msg: "<safe>" },
  { htmlEscape: true, hermetic: true },
);
console.log(html);

const set = createTemplateSet({ htmlEscape: true }).add("greeting", "Hello, {{ .name }}!");
console.log(set.render("greeting", { name: "Dragon" }));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#render"><div class="vael-api-toc-name"><code>render</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compile and render a Go <code>text/template</code> once against optional JSON object <code>data</code>.</div></a>
<a class="vael-api-toc-item" href="#compile"><div class="vael-api-toc-name"><code>compile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compile a Go <code>text/template</code> once for repeated rendering.</div></a>
<a class="vael-api-toc-item" href="#createtemplateset"><div class="vael-api-toc-name"><code>createTemplateSet</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create an empty <code>TemplateSet</code> for composing layouts and partials.</div></a>
<a class="vael-api-toc-item" href="#escapehtml"><div class="vael-api-toc-name"><code>escapeHtml</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Escape HTML special characters (<code>&amp;</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&quot;</code>, <code>'</code>) in <code>input</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#templateoptions"><div class="vael-api-toc-name"><code>TemplateOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options controlling Sprig helpers, HTML auto-escaping, and safety bounds.</div></a>
<a class="vael-api-toc-item" href="#template"><div class="vael-api-toc-name"><code>Template</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">A pre-compiled Go <code>text/template</code> ready for repeated rendering.</div></a>
<a class="vael-api-toc-item" href="#templateset"><div class="vael-api-toc-name"><code>TemplateSet</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">A named collection of templates supporting <code>define</code>, <code>template</code>, and <code>block</code> layouts and partials.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#templateerrorcode"><div class="vael-api-toc-name"><code>TemplateErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error codes reported on <code>Error.code</code> by <code>vael:template</code> operations.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export mirroring the named <code>vael:template</code> exports.</div></a>
</div></div>
</div>

## Functions

### render

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> render(
  source: <span class="vael-tok-kw">string</span>,
  data?: <span class="vael-tok-kw">unknown</span>,
  options?: <a class="vael-type-link" href="#templateoptions">TemplateOptions</a>,
): <span class="vael-tok-kw">string</span>;</code></pre>

Compile and render a Go `text/template` once against optional JSON object
`data`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#templateoptions">TemplateOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code: TemplateErrorCode</code>.</li></ul></div>

### compile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> compile(
  source: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#templateoptions">TemplateOptions</a>,
): <a class="vael-type-link" href="#template">Template</a>;</code></pre>

Compile a Go `text/template` once for repeated rendering.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#templateoptions">TemplateOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#template">Template</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code: TemplateErrorCode</code>.</li></ul></div>

### createTemplateSet

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createTemplateSet(options?: <a class="vael-type-link" href="#templateoptions">TemplateOptions</a>): <a class="vael-type-link" href="#templateset">TemplateSet</a>;</code></pre>

Create an empty `TemplateSet` for composing layouts and partials.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#templateoptions">TemplateOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#templateset">TemplateSet</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;INVALID_DATA&quot;</code> on invalid options.</li></ul></div>

### escapeHtml

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> escapeHtml(input: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Escape HTML special characters (`&`, `<`, `>`, `"`, `'`) in `input`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;INVALID_DATA&quot;</code> if <code>input</code> is not a string.</li></ul></div>

## Interfaces

### TemplateOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TemplateOptions {
  sprig?: <span class="vael-tok-kw">boolean</span>;
  hermetic?: <span class="vael-tok-kw">boolean</span>;
  htmlEscape?: <span class="vael-tok-kw">boolean</span>;
  maxSourceLength?: <span class="vael-tok-kw">number</span>;
  maxNestingDepth?: <span class="vael-tok-kw">number</span>;
  maxOutputLength?: <span class="vael-tok-kw">number</span>;
  maxIterations?: <span class="vael-tok-kw">number</span>;
  maxFunctionCalls?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options controlling Sprig helpers, HTML auto-escaping, and safety bounds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>sprig</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable safe deterministic Sprig template helpers (default: <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>hermetic</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Restrict Sprig helpers to hermetic functions, omitting clock- and environment-reading helpers such as <code>now</code> and <code>ago</code> (default: <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>htmlEscape</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Automatically HTML-escape interpolated values unless marked with <code>safeHtml</code> (default: <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxSourceLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum template source length in UTF-8 bytes (default: <code>1_048_576</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxNestingDepth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum control-structure nesting depth (default: <code>100</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxOutputLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum rendered output length in UTF-8 bytes (default: <code>4_194_304</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxIterations</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum <code>range</code> loop iterations per render (default: <code>100_000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxFunctionCalls</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum helper function calls per render (default: <code>100_000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### Template

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Template {
  render(data?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">string</span>;
}</code></pre>

A pre-compiled Go `text/template` ready for repeated rendering.

<div class="vael-api-sublabel">Methods</div>

#### Template.render

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>render(data?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Render the compiled template against an optional JSON data object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional JSON object context (defaults to <code>{}</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code: TemplateErrorCode</code>.</li></ul></div>

### TemplateSet

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TemplateSet {
  add(name: <span class="vael-tok-kw">string</span>, source: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#templateset">TemplateSet</a>;
  render(name: <span class="vael-tok-kw">string</span>, data?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">string</span>;
  names(): <span class="vael-tok-kw">string</span>[];
}</code></pre>

A named collection of templates supporting `define`, `template`, and
`block` layouts and partials.

<div class="vael-api-sublabel">Methods</div>

#### TemplateSet.add

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>add(name: <span class="vael-tok-kw">string</span>, source: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#templateset">TemplateSet</a>;</code></pre>

Validate and register a named template in the set, replacing any existing
entry with the same name. Returns `this` for chaining.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#templateset">TemplateSet</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;INVALID_NAME&quot;</code>, <code>&quot;INVALID_DATA&quot;</code>, <code>&quot;LIMIT_EXCEEDED&quot;</code>, or <code>&quot;PARSE&quot;</code>.</li></ul></div>

#### TemplateSet.render

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>render(name: <span class="vael-tok-kw">string</span>, data?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Render the registered template `name` against optional JSON object `data`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;TEMPLATE_NOT_FOUND&quot;</code>, <code>&quot;INVALID_NAME&quot;</code>, <code>&quot;INVALID_DATA&quot;</code>, <code>&quot;LIMIT_EXCEEDED&quot;</code>, <code>&quot;PARSE&quot;</code>, or <code>&quot;RENDER&quot;</code>.</li></ul></div>

#### TemplateSet.names

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>names(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return the registered template names in sorted order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

## Type Aliases

### TemplateErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TemplateErrorCode =
  | <span class="vael-tok-str">&quot;PARSE&quot;</span>
  | <span class="vael-tok-str">&quot;RENDER&quot;</span>
  | <span class="vael-tok-str">&quot;LIMIT_EXCEEDED&quot;</span>
  | <span class="vael-tok-str">&quot;TEMPLATE_NOT_FOUND&quot;</span>
  | <span class="vael-tok-str">&quot;INVALID_NAME&quot;</span>
  | <span class="vael-tok-str">&quot;INVALID_DATA&quot;</span>;</code></pre>

Error codes reported on `Error.code` by `vael:template` operations.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-kw">readonly</span> render: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#render">render</a>;
  <span class="vael-tok-kw">readonly</span> compile: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#compile">compile</a>;
  <span class="vael-tok-kw">readonly</span> createTemplateSet: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createtemplateset">createTemplateSet</a>;
  <span class="vael-tok-kw">readonly</span> escapeHtml: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#escapehtml">escapeHtml</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export mirroring the named `vael:template` exports.
