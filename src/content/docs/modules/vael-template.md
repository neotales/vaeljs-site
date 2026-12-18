---
title: "vael:template"
description: "Go `text/template` engine with Sprig helpers, template sets, and HTML escaping."
---

Go `text/template` engine with Sprig helpers, template sets, and HTML escaping.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Supports one-shot rendering, pre-compiled `Template` objects, multi-template
`TemplateSet` layouts (`define`/`block`/`template`), bounded execution
limits, and optional automatic HTML escaping.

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

console.log(render("Hello, {{ upper .name }}!", { name: "vael" }));

const set = createTemplateSet({ htmlEscape: true })
  .add("layout", "<html><body>{{ block \"content\" . }}{{ end }}</body></html>")
  .add("page", "{{ template \"layout\" . }}{{ define \"content\" }}<p>{{ .msg }}</p>{{ end }}");
console.log(set.render("page", { msg: "<safe>" }));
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
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export mirroring <code>render</code>, <code>compile</code>, <code>createTemplateSet</code>, and <code>escapeHtml</code>.</div></a>
</div></div>
</div>

## Functions

### render

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> render(
  source: <span class="vael-tok-kw">string</span>,
  data?: { <span class="vael-tok-kw">readonly</span> [key: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">unknown</span> },
  options?: <a class="vael-type-link" href="#templateoptions">TemplateOptions</a>,
): <span class="vael-tok-kw">string</span>;</code></pre>

Compile and render a Go `text/template` once against optional JSON object
`data`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Go <code>text/template</code> source text.</td></tr><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> [key: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">unknown</span> }</code></td><td>Optional JSON object context (defaults to <code>{}</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#templateoptions">TemplateOptions</a></code></td><td>Optional Sprig, HTML-escaping, and resource limit options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Rendered template output string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: TemplateErrorCode</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { render } from "vael:template";

console.log(render("Items: {{ len .items }}", { items: [1, 2, 3] }));
```

```ts
import { render } from "vael:template";

const html = render("<p>{{ .text }}</p>", { text: "<ok>" }, {
  htmlEscape: true,
  hermetic: true,
});
console.log(html); // "<p>&lt;ok&gt;</p>"
```

### compile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> compile(
  source: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#templateoptions">TemplateOptions</a>,
): <a class="vael-type-link" href="#template">Template</a>;</code></pre>

Compile a Go `text/template` once for repeated rendering.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Go <code>text/template</code> source text.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#templateoptions">TemplateOptions</a></code></td><td>Optional Sprig, HTML-escaping, and resource limit options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#template">Template</a></code> — Pre-compiled <code>Template</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: TemplateErrorCode</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { compile } from "vael:template";

const tpl = compile("{{ upper .env }}: {{ .port }}");
console.log(tpl.render({ env: "prod", port: 8080 }));
```

### createTemplateSet

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createTemplateSet(options?: <a class="vael-type-link" href="#templateoptions">TemplateOptions</a>): <a class="vael-type-link" href="#templateset">TemplateSet</a>;</code></pre>

Create an empty `TemplateSet` for composing layouts and partials.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#templateoptions">TemplateOptions</a></code></td><td>Optional Sprig, HTML-escaping, and resource limit options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#templateset">TemplateSet</a></code> — Empty <code>TemplateSet</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;INVALID_DATA&quot;</code> on invalid options.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createTemplateSet } from "vael:template";

const set = createTemplateSet({ hermetic: true })
  .add("hello", "Hello {{ .who }}");
console.log(set.render("hello", { who: "world" }));
```

### escapeHtml

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> escapeHtml(input: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Escape HTML special characters (`&`, `<`, `>`, `"`, `'`) in `input`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Plain text string to HTML-escape.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — HTML-escaped string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;INVALID_DATA&quot;</code> if <code>input</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { escapeHtml } from "vael:template";

console.log(escapeHtml("<script>")); // "&lt;script&gt;"
```

## Interfaces

### TemplateOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TemplateOptions {
  sprig?: <span class="vael-tok-kw">boolean</span>;
  missingValue?: <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-str">&quot;null&quot;</span>;
  hermetic?: <span class="vael-tok-kw">boolean</span>;
  htmlEscape?: <span class="vael-tok-kw">boolean</span>;
  missingValue?: <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-str">&quot;null&quot;</span>;
  maxSourceLength?: <span class="vael-tok-kw">number</span>;
  maxNestingDepth?: <span class="vael-tok-kw">number</span>;
  maxOutputLength?: <span class="vael-tok-kw">number</span>;
  maxIterations?: <span class="vael-tok-kw">number</span>;
  maxFunctionCalls?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options controlling Sprig helpers, HTML auto-escaping, and safety bounds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>sprig</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable safe deterministic Sprig template helpers (default: <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>missingValue</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-str">&quot;null&quot;</span></code></td><td>How a missing final field is treated. <code>&quot;null&quot;</code> (default) evaluates it as nil so <code>if</code>/<code>with</code> can guard it. <code>&quot;error&quot;</code> fails the render. Explicit <code>undefined</code> is the same as omitting the option.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>hermetic</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Restrict Sprig helpers to hermetic functions, omitting clock- and environment-reading helpers such as <code>now</code> and <code>ago</code> (default: <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>htmlEscape</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Automatically HTML-escape interpolated values unless marked with <code>safeHtml</code> (default: <code>false</code> — plain text mode, <strong>not HTML-safe</strong>). Set <code>true</code> for any output rendered into HTML.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>missingValue</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-str">&quot;null&quot;</span></code></td><td>Missing final-field behavior: <code>&quot;null&quot;</code> renders Go's <code>&lt;no value&gt;</code> (default), <code>&quot;error&quot;</code> fails with <code>RENDER</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>maxSourceLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum template source length in UTF-8 bytes (default: <code>1_048_576</code>, hard max <code>16_777_216</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxNestingDepth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum control-structure nesting depth (default: <code>100</code>, hard max <code>128</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxOutputLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum rendered output length in UTF-8 bytes (default: <code>4_194_304</code>, hard max <code>16_777_216</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxIterations</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum <code>range</code> loop iterations per render (default: <code>100_000</code>, hard max <code>1_000_000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxFunctionCalls</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum helper function calls per render (default: <code>100_000</code>, hard max <code>1_000_000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### Template

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Template {
  render(data?: { <span class="vael-tok-kw">readonly</span> [key: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">unknown</span> }): <span class="vael-tok-kw">string</span>;
}</code></pre>

A pre-compiled Go `text/template` ready for repeated rendering.

<div class="vael-api-sublabel">Methods</div>

#### Template.render

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>render(data?: { <span class="vael-tok-kw">readonly</span> [key: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">unknown</span> }): <span class="vael-tok-kw">string</span>;</code></pre>

Render the compiled template against an optional JSON data object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> [key: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">unknown</span> }</code></td><td>Optional JSON object context (defaults to <code>{}</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Rendered template output string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code: TemplateErrorCode</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { compile } from "vael:template";

const tpl = compile("Hi {{ .user }}");
console.log(tpl.render({ user: "Ada" }));
```

```ts
import { compile } from "vael:template";

const tpl = compile("<p>{{ .bio }}</p>", { htmlEscape: true });
console.log(tpl.render({ bio: "<script>" })); // "<p>&lt;script&gt;</p>"
```

### TemplateSet

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TemplateSet {
  add(name: <span class="vael-tok-kw">string</span>, source: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#templateset">TemplateSet</a>;
  render(name: <span class="vael-tok-kw">string</span>, data?: { <span class="vael-tok-kw">readonly</span> [key: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">unknown</span> }): <span class="vael-tok-kw">string</span>;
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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Unique template name.</td></tr><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Go <code>text/template</code> source text.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#templateset">TemplateSet</a></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;INVALID_NAME&quot;</code>, <code>&quot;INVALID_DATA&quot;</code>, <code>&quot;LIMIT_EXCEEDED&quot;</code>, or <code>&quot;PARSE&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createTemplateSet } from "vael:template";

const set = createTemplateSet()
  .add("header", "=== {{ .title }} ===")
  .add("doc", "{{ template \"header\" . }}\n{{ .body }}");
console.log(set.names()); // ["doc", "header"]
```

#### TemplateSet.render

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>render(name: <span class="vael-tok-kw">string</span>, data?: { <span class="vael-tok-kw">readonly</span> [key: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">unknown</span> }): <span class="vael-tok-kw">string</span>;</code></pre>

Render the registered template `name` against optional JSON object `data`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Registered template name to execute.</td></tr><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> [key: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">unknown</span> }</code></td><td>Optional JSON object context (defaults to <code>{}</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Rendered template output string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;TEMPLATE_NOT_FOUND&quot;</code>, <code>&quot;INVALID_NAME&quot;</code>, <code>&quot;INVALID_DATA&quot;</code>, <code>&quot;LIMIT_EXCEEDED&quot;</code>, <code>&quot;PARSE&quot;</code>, or <code>&quot;RENDER&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createTemplateSet } from "vael:template";

const set = createTemplateSet()
  .add("greet", "Hello, {{ .name }}!");
console.log(set.render("greet", { name: "Ada" }));
```

```ts
import { createTemplateSet } from "vael:template";

const set = createTemplateSet({ htmlEscape: true })
  .add("layout", "<div>{{ block \"body\" . }}{{ end }}</div>")
  .add("page", "{{ template \"layout\" . }}{{ define \"body\" }}{{ .msg }}{{ end }}");
console.log(set.render("page", { msg: "<b>ok</b>" }));
```

#### TemplateSet.names

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>names(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return the registered template names in sorted order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Lexicographically sorted list of registered template names.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createTemplateSet } from "vael:template";

const set = createTemplateSet().add("z", "1").add("a", "2");
console.log(set.names()); // ["a", "z"]
```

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
  <span class="vael-tok-cmt">/** @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> render: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#render">render</a>;
  <span class="vael-tok-cmt">/** @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> compile: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#compile">compile</a>;
  <span class="vael-tok-cmt">/** @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> createTemplateSet: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createtemplateset">createTemplateSet</a>;
  <span class="vael-tok-cmt">/** @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> escapeHtml: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#escapehtml">escapeHtml</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export mirroring `render`, `compile`, `createTemplateSet`, and `escapeHtml`.
