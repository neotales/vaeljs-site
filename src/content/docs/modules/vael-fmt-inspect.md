---
title: "vael:fmt/inspect"
description: "Human-readable value inspection for debugging and diagnostic output."
---

Human-readable value inspection for debugging and diagnostic output.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Formats primitives, objects, arrays, maps, sets, typed arrays, dates,
regular expressions, errors, symbols, and circular references.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:fmt/inspect"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-fmt</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { inspect } from "vael:fmt/inspect";

console.log(inspect({ user: "alice", scores: [95, 87, 92] }));
console.log(inspect({ b: 1, a: 2 }, { sorted: true, compact: true }));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#inspect"><div class="vael-api-toc-name"><code>inspect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format any JavaScript value into a human-readable diagnostic string.</div></a>
<a class="vael-api-toc-item" href="#setnocolor"><div class="vael-api-toc-name"><code>setNoColor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Enable or disable ANSI colors in <code>%i</code>/<code>%I</code> formatting for this realm.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#inspectoptions"><div class="vael-api-toc-name"><code>InspectOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Formatting options accepted by <code>inspect</code>.</div></a>
</div></div>
</div>

## Functions

### inspect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inspect(value: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#inspectoptions">InspectOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Format any JavaScript value into a human-readable diagnostic string.

Handles circular references safely (`[Circular]`), respects `depth` and
`iterableLimit`, and avoids invoking getters unless `options.getters` is `true`.

Rendered output, recursion depth, and rendered node/entry counts are
bounded, and arrays/typed arrays use bounded index scans. Discovering the
own keys of a plain object necessarily uses the only non-prototype-walking
key primitives JS provides (`Object.keys`/`Reflect.ownKeys`), so
plain-object own-key discovery is O(number of own keys) even though only a
bounded prefix is rendered.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Any value to inspect.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inspectoptions">InspectOptions</a></code></td><td>Optional formatting configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted string representation of <code>value</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is not a plain object or an option has the wrong type.</li><li><code>RangeError</code> — when a numeric option is negative, non-integer, or <code>NaN</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { inspect } from "vael:fmt/inspect";

console.log(inspect("hello")); // "'hello'"
console.log(inspect(new Map([["k", 1]]))); // "Map(1) { 'k' => 1 }"
```

### setNoColor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setNoColor(noColor: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Enable or disable ANSI colors in `%i`/`%I` formatting for this realm.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>noColor</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> disables colors; <code>false</code> forces them on.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>noColor</code> is not a boolean.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { inspect, setNoColor } from "vael:fmt/inspect";

setNoColor(true);
console.log(inspect({ ok: true }));
```

## Interfaces

### InspectOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> InspectOptions {
  colors?: <span class="vael-tok-kw">boolean</span>;
  compact?: <span class="vael-tok-kw">boolean</span>;
  depth?: <span class="vael-tok-kw">number</span>;
  breakLength?: <span class="vael-tok-kw">number</span>;
  escapeSequences?: <span class="vael-tok-kw">boolean</span>;
  iterableLimit?: <span class="vael-tok-kw">number</span>;
  sorted?: <span class="vael-tok-kw">boolean</span>;
  trailingComma?: <span class="vael-tok-kw">boolean</span>;
  getters?: <span class="vael-tok-kw">boolean</span>;
  showHidden?: <span class="vael-tok-kw">boolean</span>;
  strAbbreviateSize?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Formatting options accepted by `inspect`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>colors</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include ANSI color sequences in formatted output. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>compact</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Collapse nested objects onto fewer lines when <code>true</code>, or force multi-line expansion when <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>depth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum recursion depth when formatting nested objects and collections. Defaults to <code>4</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>breakLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum line length before breaking collections across multiple lines. Defaults to <code>80</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>escapeSequences</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Escape control characters in string values. Defaults to <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>iterableLimit</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of array, <code>Map</code>, <code>Set</code>, or object entries to display before truncating. Defaults to <code>100</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>sorted</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Sort object property keys by UTF-16 code unit (locale-independent), with symbol keys after string keys. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>trailingComma</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Append a trailing comma on multi-line objects and arrays. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>getters</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Invoke getter properties when inspecting objects instead of printing <code>[Getter]</code>. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>showHidden</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include non-enumerable and symbol-keyed properties. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>strAbbreviateSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Truncate string values longer than this character count with <code>&quot;...&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>
