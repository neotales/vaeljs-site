---
title: "vael:fmt/bytes"
description: "Human-readable byte and bit size formatting."
---

Human-readable byte and bit size formatting.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Formats numeric byte counts into decimal (`kB`, `MB`, ...) or binary IEC
(`kiB`, `MiB`, ...) and bit-rate strings.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:fmt/bytes"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-fmt</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { format } from "vael:fmt/bytes";

console.log(format(1337)); // "1.34 kB"
console.log(format(1024, { binary: true })); // "1 kiB"
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#format"><div class="vael-api-toc-name"><code>format</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format a finite byte count <code>num</code> into a human-readable string.</div></a>
<a class="vael-api-toc-item" href="#formatbytes"><div class="vael-api-toc-name"><code>formatBytes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Alias of <code>format</code> with an unambiguous name.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#formatoptions"><div class="vael-api-toc-name"><code>FormatOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Formatting options accepted by <code>format</code> in <code>&quot;vael:fmt/bytes&quot;</code>.</div></a>
</div></div>
</div>

## Functions

### format

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> format(num: <span class="vael-tok-kw">number</span>, options?: <a class="vael-type-link" href="#formatoptions">FormatOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Format a finite byte count `num` into a human-readable string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>num</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Finite number of bytes (may be negative or fractional).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#formatoptions">FormatOptions</a></code></td><td>Optional formatting configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Human-readable size string (for example <code>&quot;1.34 kB&quot;</code> or <code>&quot;1 kiB&quot;</code>).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>num</code> is not a finite number or <code>options</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { format } from "vael:fmt/bytes";

console.log(format(42, { signed: true })); // "+42 B"
console.log(format(1001, { bits: true })); // "1 kbit"
```

### formatBytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> formatBytes(num: <span class="vael-tok-kw">number</span>, options?: <a class="vael-type-link" href="#formatoptions">FormatOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Alias of `format` with an unambiguous name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>num</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Finite number of bytes (may be negative or fractional).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#formatoptions">FormatOptions</a></code></td><td>Optional formatting configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Human-readable size string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>num</code> is not a finite number or options are invalid.</li><li><code>RangeError</code> — when a locale tag or fraction-digit option is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { formatBytes } from "vael:fmt/bytes";

console.log(formatBytes(1337)); // "1.34 kB"
```

## Interfaces

### FormatOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FormatOptions {
  bits?: <span class="vael-tok-kw">boolean</span>;
  binary?: <span class="vael-tok-kw">boolean</span>;
  signed?: <span class="vael-tok-kw">boolean</span>;
  locale?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[];
  minimumFractionDigits?: <span class="vael-tok-kw">number</span>;
  maximumFractionDigits?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Formatting options accepted by `format` in `"vael:fmt/bytes"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Format using bit units (<code>b</code>, <code>kbit</code>, <code>Mbit</code>, ...) instead of byte units. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>binary</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Use binary IEC base-1024 prefixes (<code>kiB</code>, <code>MiB</code>, ...) instead of SI base-1000 prefixes (<code>kB</code>, <code>MB</code>, ...). Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signed</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include an explicit <code>+</code> sign for positive numbers and leading space for <code>0</code>. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>locale</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]</code></td><td>Use localized number formatting (<code>true</code> for default locale, or a BCP 47 locale tag / tag list). Defaults to <code>false</code>. Malformed tags throw <code>RangeError</code> on both runtimes. On runtimes without locale separators (for example Lite), common languages use a deterministic decimal separator.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>minimumFractionDigits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum number of fraction digits to display.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maximumFractionDigits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of fraction digits to display.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>
