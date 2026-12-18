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
<div class="vael-api-toc-cat">Functions (16)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sprintf"><div class="vael-api-toc-name"><code>sprintf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> according to <code>format</code> and return the resulting string.</div></a>
<a class="vael-api-toc-item" href="#printf"><div class="vael-api-toc-name"><code>printf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> according to <code>format</code> and write the result to stdout without appending a trailing newline.</div></a>
<a class="vael-api-toc-item" href="#print"><div class="vael-api-toc-name"><code>print</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Concatenate <code>args</code> with no separator and write them directly to stdout without a trailing newline. Despite the name, <code>print</code> never append...</div></a>
<a class="vael-api-toc-item" href="#echo"><div class="vael-api-toc-name"><code>echo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Write <code>args</code> separated by single spaces to stdout, followed by a newline (<code>\n</code>).</div></a>
<a class="vael-api-toc-item" href="#echof"><div class="vael-api-toc-name"><code>echof</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> according to <code>format</code> and write the result to stdout followed by a newline (<code>\n</code>).</div></a>
<a class="vael-api-toc-item" href="#errorf"><div class="vael-api-toc-name"><code>errorf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> according to <code>format</code> and return a new <code>Error</code> instance whose <code>.message</code> is the formatted string.</div></a>
<a class="vael-api-toc-item" href="#setnocolor"><div class="vael-api-toc-name"><code>setNoColor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Enable or disable ANSI color output in <code>%i</code> and <code>%I</code> inspect formatting.</div></a>
<a class="vael-api-toc-item" href="#inspect"><div class="vael-api-toc-name"><code>inspect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format any JavaScript value into a human-readable diagnostic string.</div></a>
<a class="vael-api-toc-item" href="#stripansicode"><div class="vael-api-toc-name"><code>stripAnsiCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Remove ANSI escape/control sequences and terminal control characters from <code>text</code>. Complete escape/control sequences, unterminated introdu...</div></a>
<a class="vael-api-toc-item" href="#formatbytes"><div class="vael-api-toc-name"><code>formatBytes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format a finite byte count into a human-readable size string. Alias of <code>format</code> from <code>&quot;vael:fmt/bytes&quot;</code>.</div></a>
<a class="vael-api-toc-item" href="#formatduration"><div class="vael-api-toc-name"><code>formatDuration</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format a duration in milliseconds into a human-readable string. Alias of <code>format</code> from <code>&quot;vael:fmt/duration&quot;</code>.</div></a>
<a class="vael-api-toc-item" href="#eprintf"><div class="vael-api-toc-name"><code>eprintf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> and write the result to stderr without appending a newline.</div></a>
<a class="vael-api-toc-item" href="#eprint"><div class="vael-api-toc-name"><code>eprint</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Concatenate <code>args</code> with no separator and write them to stderr.</div></a>
<a class="vael-api-toc-item" href="#eerrorf"><div class="vael-api-toc-name"><code>eerrorf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> and return a new <code>Error</code> instance with the formatted message and a stack starting at the caller.</div></a>
<a class="vael-api-toc-item" href="#write"><div class="vael-api-toc-name"><code>write</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Concatenate <code>args</code> with no separator and write them to stdout (clearer spelling of the raw <code>print</code> helper; appends no newline).</div></a>
<a class="vael-api-toc-item" href="#writeline"><div class="vael-api-toc-name"><code>writeLine</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Write <code>args</code> separated by single spaces to stdout, followed by a newline. Clearer spelling of <code>echo</code>.</div></a>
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
diagnostic markers. `%v` uses JavaScript `String(value)` (with optional
precision/width), `%T` uses `typeof`, `%#v` uses `inspect`, and `%j`
serializes JSON and reports circular/BigInt failures as `%!j(...)` markers.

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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>format</code> is not a string.</li><li><code>Error</code> — with <code>code</code> when writing fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { printf } from "vael:fmt";

printf("Processing: %d%%\n", 75);
```

### print

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> print(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Concatenate `args` with no separator and write them directly to stdout
without a trailing newline. Despite the name, `print` never appends a
newline; use `write`/`writeLine` for clarity or `echo` for a line.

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

This override is realm-global. When never called, `%i`/`%I` follow the
`vael:ansi` policy: `FORCE_COLOR`, `CLICOLOR_FORCE`, `NO_COLOR`,
`CLICOLOR`, `TERM=dumb`, stdout TTY detection, `COLORTERM`, `WT_SESSION`,
and the legacy `COLOR=0`/`COLOR=false` spelling. Calling
`setNoColor(false)` forces colors on for the realm.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>noColor</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Pass <code>true</code> to disable colors or <code>false</code> to enable colors.</td></tr></tbody></table></div>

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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is not a plain object or an option has the wrong type.</li><li><code>RangeError</code> — when a numeric option is negative, non-integer, or <code>NaN</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { inspect } from "vael:fmt";

console.log(inspect({ a: 1, b: [2, 3] }, { compact: false }));
```

### stripAnsiCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stripAnsiCode(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Remove ANSI escape/control sequences and terminal control characters from
`text`. Complete escape/control sequences, unterminated introducers, bare
ESC, and bare C1 controls (`0x80..0x9F`) are removed. The text controls
TAB (`\x09`), LF (`\x0A`), CR (`\x0D`), BS (`\x08`), and DEL (`\x7F`) are
preserved; other C0 controls are removed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string potentially containing ANSI escape sequences.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Plain string with ANSI escape sequences removed.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stripAnsiCode } from "vael:fmt";

console.log(stripAnsiCode("\x1b[31mError\x1b[0m: Something failed"));
```

### formatBytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> formatBytes(
  num: <span class="vael-tok-kw">number</span>,
  options?: {
    bits?: <span class="vael-tok-kw">boolean</span>;
    binary?: <span class="vael-tok-kw">boolean</span>;
    signed?: <span class="vael-tok-kw">boolean</span>;
    locale?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[];
    minimumFractionDigits?: <span class="vael-tok-kw">number</span>;
    maximumFractionDigits?: <span class="vael-tok-kw">number</span>;
  },
): <span class="vael-tok-kw">string</span>;</code></pre>

Format a finite byte count into a human-readable size string. Alias of
`format` from `"vael:fmt/bytes"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>num</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Finite number of bytes (may be negative or fractional).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      bits?: <span class="vael-tok-kw">boolean</span>;
      binary?: <span class="vael-tok-kw">boolean</span>;
      signed?: <span class="vael-tok-kw">boolean</span>;
      locale?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[];
      minimumFractionDigits?: <span class="vael-tok-kw">number</span>;
      maximumFractionDigits?: <span class="vael-tok-kw">number</span>;
    }</code></td><td>Optional formatting configuration (<code>bits</code>, <code>binary</code>, <code>signed</code>, <code>locale</code>, fraction digits).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Human-readable size string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>num</code> is not a finite number or options are invalid.</li><li><code>RangeError</code> — when a locale tag or fraction-digit option is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { formatBytes } from "vael:fmt";

console.log(formatBytes(1024, { binary: true })); // "1 kiB"
```

### formatDuration

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> formatDuration(
  milliseconds: <span class="vael-tok-kw">number</span>,
  options?: { style?: <span class="vael-tok-str">&quot;narrow&quot;</span> | <span class="vael-tok-str">&quot;digital&quot;</span> | <span class="vael-tok-str">&quot;full&quot;</span>; ignoreZero?: <span class="vael-tok-kw">boolean</span> },
): <span class="vael-tok-kw">string</span>;</code></pre>

Format a duration in milliseconds into a human-readable string. Alias of
`format` from `"vael:fmt/duration"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>milliseconds</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Duration in milliseconds (may be fractional).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ style?: <span class="vael-tok-str">&quot;narrow&quot;</span> | <span class="vael-tok-str">&quot;digital&quot;</span> | <span class="vael-tok-str">&quot;full&quot;</span>; ignoreZero?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional style (<code>&quot;narrow&quot;</code>, <code>&quot;full&quot;</code>, <code>&quot;digital&quot;</code>) and <code>ignoreZero</code> settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted duration string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>milliseconds</code> is not a number or the style is invalid.</li><li><code>RangeError</code> — when <code>milliseconds</code> is not finite.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { formatDuration } from "vael:fmt";

console.log(formatDuration(1000, { ignoreZero: true })); // "1s"
```

### eprintf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> eprintf(format: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format `args` and write the result to stderr without appending a newline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Format template string.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values interpolated by directives in <code>format</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>format</code> is not a string.</li><li><code>Error</code> — with <code>code</code> <code>EPIPE</code>, <code>ENOSPC</code>, <code>EWOULDBLOCK</code>, or <code>EIO</code> when writing fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { eprintf } from "vael:fmt";

eprintf("warning: %d items skipped\n", 2);
```

### eprint

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> eprint(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Concatenate `args` with no separator and write them to stderr.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values converted via <code>String(...)</code> and written to stderr.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> when writing fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { eprint } from "vael:fmt";

eprint("diagnostic\n");
```

### eerrorf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> eerrorf(format: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>;</code></pre>

Format `args` and return a new `Error` instance with the formatted
message and a stack starting at the caller.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Format template string.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values interpolated by directives in <code>format</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code> — New <code>Error</code> with formatted message.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>format</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { eerrorf } from "vael:fmt";

const error = eerrorf("bad input: %s", "x");
```

### write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> write(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Concatenate `args` with no separator and write them to stdout (clearer
spelling of the raw `print` helper; appends no newline).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values converted via <code>String(...)</code> and written to stdout.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> when writing fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { write } from "vael:fmt";

write("chunk");
```

### writeLine

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeLine(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Write `args` separated by single spaces to stdout, followed by a newline.
Clearer spelling of `echo`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values converted via <code>String(...)</code> and written to stdout.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> when writing fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeLine } from "vael:fmt";

writeLine("done");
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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>colors</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include ANSI color sequences in formatted output. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>compact</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Collapse nested objects onto fewer lines when <code>true</code>, or force multi-line expansion when <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>depth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum recursion depth when formatting nested objects and collections. Defaults to <code>4</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>breakLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum line length before breaking collections across multiple lines. Defaults to <code>80</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>escapeSequences</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Escape control characters in string values. Defaults to <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>iterableLimit</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of array, <code>Map</code>, <code>Set</code>, or object entries to display before truncating. Defaults to <code>100</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>sorted</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Sort object property keys by UTF-16 code unit (locale-independent), with symbol keys after string keys in deterministic description order. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>trailingComma</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Append a trailing comma on multi-line objects and arrays. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>getters</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Invoke getter properties when inspecting objects instead of printing <code>[Getter]</code>. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>showHidden</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include non-enumerable and symbol-keyed properties. Defaults to <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>strAbbreviateSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Truncate string values longer than this character count with <code>&quot;...&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>
