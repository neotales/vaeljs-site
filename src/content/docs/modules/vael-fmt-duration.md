---
title: "vael:fmt/duration"
description: "Human-readable millisecond duration formatting."
---

Human-readable millisecond duration formatting.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Decomposes a millisecond duration into days, hours, minutes, seconds,
milliseconds, microseconds, and nanoseconds using `"narrow"`, `"full"`, or
`"digital"` formatting styles.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:fmt/duration"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-fmt</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { format } from "vael:fmt/duration";

console.log(format(99_674, { ignoreZero: true })); // "1m 39s 674ms"
console.log(format(99_674, { style: "full", ignoreZero: true }));
// "1 minute, 39 seconds, 674 milliseconds"
console.log(format(99_674, { style: "digital" })); // "00:00:01:39:674:000:000"
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#format"><div class="vael-api-toc-name"><code>format</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format a duration in <code>milliseconds</code> into a human-readable string.</div></a>
<a class="vael-api-toc-item" href="#formatduration"><div class="vael-api-toc-name"><code>formatDuration</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Alias of <code>format</code> with an unambiguous name.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#formatoptions"><div class="vael-api-toc-name"><code>FormatOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Formatting options accepted by <code>format</code> in <code>&quot;vael:fmt/duration&quot;</code>.</div></a>
</div></div>
</div>

## Functions

### format

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> format(milliseconds: <span class="vael-tok-kw">number</span>, options?: <a class="vael-type-link" href="#formatoptions">FormatOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Format a duration in `milliseconds` into a human-readable string.

Negative durations are formatted using their absolute value. Fractional
milliseconds are rounded to the nearest nanosecond before decomposition, so
carries across unit boundaries are preserved.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>milliseconds</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Duration in milliseconds (may include fractional sub-millisecond digits).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#formatoptions">FormatOptions</a></code></td><td>Optional formatting configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted duration string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options.style</code> is invalid or <code>milliseconds</code> is not a number.</li><li><code>RangeError</code> — when <code>milliseconds</code> is not finite (<code>NaN</code>, <code>Infinity</code>, or <code>-Infinity</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { format } from "vael:fmt/duration";

console.log(format(90_061_001, { style: "narrow", ignoreZero: true }));
```

### formatDuration

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> formatDuration(milliseconds: <span class="vael-tok-kw">number</span>, options?: <a class="vael-type-link" href="#formatoptions">FormatOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Alias of `format` with an unambiguous name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>milliseconds</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Duration in milliseconds.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#formatoptions">FormatOptions</a></code></td><td>Optional formatting configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted duration string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>milliseconds</code> is not a number or the style is invalid.</li><li><code>RangeError</code> — when <code>milliseconds</code> is not finite.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { formatDuration } from "vael:fmt/duration";

console.log(formatDuration(1000, { ignoreZero: true })); // "1s"
```

## Interfaces

### FormatOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FormatOptions {
  style?: <span class="vael-tok-str">&quot;narrow&quot;</span> | <span class="vael-tok-str">&quot;digital&quot;</span> | <span class="vael-tok-str">&quot;full&quot;</span>;
  ignoreZero?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Formatting options accepted by `format` in `"vael:fmt/duration"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>style</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;narrow&quot;</span> | <span class="vael-tok-str">&quot;digital&quot;</span> | <span class="vael-tok-str">&quot;full&quot;</span></code></td><td>Output style (<code>&quot;narrow&quot;</code>, <code>&quot;full&quot;</code>, or <code>&quot;digital&quot;</code>). Defaults to <code>&quot;narrow&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ignoreZero</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Omit zero-value components (<code>&quot;narrow&quot;</code> and <code>&quot;full&quot;</code>) or trailing zero components (<code>&quot;digital&quot;</code>), keeping at least one component. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>
