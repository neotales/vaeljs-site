---
title: "vael:fmt"
description: "Cross-runtime string formatting (`sprintf`, `printf`), value inspection (`inspect`), and ANSI escape code stripping (`stripAnsiCode`)."
---

Cross-runtime string formatting (`sprintf`, `printf`), value inspection
(`inspect`), and ANSI escape code stripping (`stripAnsiCode`).

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Byte and duration formatters are exposed from `"vael:fmt/bytes"` and
`"vael:fmt/duration"`; subpath modules `"vael:fmt/printf"`,
`"vael:fmt/inspect"`, and `"vael:fmt/strip-ansi-code"` provide focused
entry points for the symbols exported here.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:fmt"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-fmt</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { echof, errorf, inspect, sprintf, stripAnsiCode } from "vael:fmt";

const msg = sprintf("Hello %s! You have %d messages.", "Alice", 5);
echof("%s", msg);
console.log(inspect({ user: "bob", scores: [95, 87, 92] }));
console.log(stripAnsiCode("\x1b[31mError\x1b[0m: Failed"));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sprintf"><div class="vael-api-toc-name"><code>sprintf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> according to <code>format</code> and return the resulting string.</div></a>
<a class="vael-api-toc-item" href="#printf"><div class="vael-api-toc-name"><code>printf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> according to <code>format</code> and write the result to stdout without appending a trailing newline.</div></a>
<a class="vael-api-toc-item" href="#print"><div class="vael-api-toc-name"><code>print</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Concatenate <code>args</code> with no separator and write them directly to stdout without a trailing newline.</div></a>
<a class="vael-api-toc-item" href="#echo"><div class="vael-api-toc-name"><code>echo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Write <code>args</code> separated by single spaces to stdout, followed by a newline (<code>\n</code>).</div></a>
<a class="vael-api-toc-item" href="#echof"><div class="vael-api-toc-name"><code>echof</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> according to <code>format</code> and write the result to stdout followed by a newline (<code>\n</code>).</div></a>
<a class="vael-api-toc-item" href="#errorf"><div class="vael-api-toc-name"><code>errorf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> according to <code>format</code> and return a new <code>Error</code> instance whose <code>.message</code> is the formatted string.</div></a>
<a class="vael-api-toc-item" href="#setnocolor"><div class="vael-api-toc-name"><code>setNoColor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Enable or disable ANSI color output in <code>%i</code> and <code>%I</code> inspect formatting.</div></a>
<a class="vael-api-toc-item" href="#inspect"><div class="vael-api-toc-name"><code>inspect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format any JavaScript value into a human-readable diagnostic string.</div></a>
<a class="vael-api-toc-item" href="#stripansicode"><div class="vael-api-toc-name"><code>stripAnsiCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Remove all ANSI escape sequences from <code>text</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#inspectoptions"><div class="vael-api-toc-name"><code>InspectOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Formatting options accepted by <code>inspect</code>.</div></a>
</div></div>
</div>

## Functions

### sprintf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> sprintf(format: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">string</span>;</code></pre>

Format `args` according to `format` and return the resulting string.

Supports POSIX/Go verbs (`%s`, `%d`, `%b`, `%o`, `%x`, `%X`, `%e`, `%E`,
`%f`, `%F`, `%g`, `%G`, `%c`, `%t`, `%v`, `%#v`, `%T`, `%j`, `%i`, `%I`,
`%%`), flags (`+`, `-`, `#`, `0`, space, `<`), width/precision (including
`*`), and Go 1-based positional indices (`%[2]s`). Unmatched verbs,
missing arguments, and unused extra arguments produce inline `%!(...)`
diagnostic markers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Format template string containing literal text and <code>%</code> directives.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values interpolated by directives in <code>format</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>format</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { sprintf } from "vael:fmt";

console.log(sprintf("Value: %d, Hex: %#x, Float: %.2f", 255, 255, 3.14159));
```

### printf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> printf(format: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format `args` according to `format` and write the result to stdout
without appending a trailing newline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Format template string.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values interpolated by directives in <code>format</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>format</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { printf } from "vael:fmt";

printf("Processing: %d%%\n", 75);
```

### print

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> print(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Concatenate `args` with no separator and write them directly to stdout
without a trailing newline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values converted via <code>String(...)</code>, concatenated, and written to stdout.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { print } from "vael:fmt";

print("Hello", "World");
```

### echo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> echo(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Write `args` separated by single spaces to stdout, followed by a newline
(`\n`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values converted via <code>String(...)</code>, joined with spaces, and written to stdout.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { echo } from "vael:fmt";

echo("Hello", "World");
```

### echof

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> echof(format: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format `args` according to `format` and write the result to stdout
followed by a newline (`\n`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Format template string.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values interpolated by directives in <code>format</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>format</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { echof } from "vael:fmt";

echof("Name: %-10s Age: %d", "Alice", 30);
```

### errorf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> errorf(format: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>;</code></pre>

Format `args` according to `format` and return a new `Error` instance whose
`.message` is the formatted string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Format template string.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values interpolated by directives in <code>format</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code> — New <code>Error</code> with formatted message.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>format</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { errorf } from "vael:fmt";

throw errorf("File %s not found at line %d", "config.json", 42);
```

### setNoColor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setNoColor(noColor: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Enable or disable ANSI color output in `%i` and `%I` inspect formatting.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>noColor</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Pass <code>true</code> to disable colors or <code>false</code> to allow colors.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>noColor</code> is not a boolean.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setNoColor, sprintf } from "vael:fmt";

setNoColor(true);
console.log(sprintf("%i", { ok: true }));
```

### inspect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inspect(value: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#inspectoptions">InspectOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Format any JavaScript value into a human-readable diagnostic string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Any value to inspect.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inspectoptions">InspectOptions</a></code></td><td>Optional formatting configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted string representation of <code>value</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is provided and not an object.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { inspect } from "vael:fmt";

console.log(inspect({ a: 1, b: [2, 3] }, { compact: false }));
```

### stripAnsiCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stripAnsiCode(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Remove all ANSI escape sequences from `text`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string potentially containing ANSI escape sequences.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Plain string with ANSI escape sequences removed.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stripAnsiCode } from "vael:fmt";

console.log(stripAnsiCode("\x1b[31mError\x1b[0m: Something failed"));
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
  showProxy?: <span class="vael-tok-kw">boolean</span>;
  sorted?: <span class="vael-tok-kw">boolean</span>;
  trailingComma?: <span class="vael-tok-kw">boolean</span>;
  getters?: <span class="vael-tok-kw">boolean</span>;
  showHidden?: <span class="vael-tok-kw">boolean</span>;
  strAbbreviateSize?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Formatting options accepted by `inspect`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>colors</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include ANSI color sequences in formatted output. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>compact</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Collapse nested objects onto fewer lines when <code>true</code>, or force multi-line expansion when <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>depth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum recursion depth when formatting nested objects and collections. Defaults to <code>4</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>breakLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum line length before breaking collections across multiple lines. Defaults to <code>80</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>escapeSequences</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Escape control characters in string values. Defaults to <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>iterableLimit</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of array, <code>Map</code>, <code>Set</code>, or object entries to display before truncating. Defaults to <code>100</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>showProxy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Inspect <code>Proxy</code> target and handler details when supported.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>sorted</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Sort object property keys lexicographically. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>trailingComma</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Append a trailing comma on multi-line objects and arrays. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>getters</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Invoke getter properties when inspecting objects instead of printing <code>[Getter]</code>. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>showHidden</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include non-enumerable and symbol-keyed properties. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>strAbbreviateSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Truncate string values longer than this character count with <code>&quot;...&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>
