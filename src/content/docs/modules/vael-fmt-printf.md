---
title: "vael:fmt/printf"
description: "POSIX and Go-inspired `sprintf`/`printf` formatting and stdout helpers."
---

POSIX and Go-inspired `sprintf`/`printf` formatting and stdout helpers.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Supports `%s`, `%d`, `%b`, `%o`, `%x`, `%X`, `%e`, `%E`, `%f`, `%F`, `%g`,
`%G`, `%c`, `%t`, `%v`, `%T`, `%j`, `%i`, `%I`, `%%`, width/precision (`*`),
flags (`+`, `-`, `#`, `0`, `' '`, `<`), and Go positional indices (`%[n]`).

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:fmt/printf"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-fmt</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { echo, echof, errorf, sprintf } from "vael:fmt/printf";

console.log(sprintf("Hello %s! Count: %04d", "Vael", 7));
echof("Progress: %.1f%%", 99.5);
echo("Done.");
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (12)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sprintf"><div class="vael-api-toc-name"><code>sprintf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> according to <code>format</code> and return the resulting string.</div></a>
<a class="vael-api-toc-item" href="#printf"><div class="vael-api-toc-name"><code>printf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> according to <code>format</code> and write the result to stdout without appending a trailing newline.</div></a>
<a class="vael-api-toc-item" href="#print"><div class="vael-api-toc-name"><code>print</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Concatenate <code>args</code> with no separator and write them directly to stdout without a trailing newline. <code>print</code> never appends a newline; see...</div></a>
<a class="vael-api-toc-item" href="#echo"><div class="vael-api-toc-name"><code>echo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Write <code>args</code> separated by single spaces to stdout, followed by a newline (<code>\n</code>).</div></a>
<a class="vael-api-toc-item" href="#echof"><div class="vael-api-toc-name"><code>echof</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> according to <code>format</code> and write the result to stdout followed by a newline (<code>\n</code>).</div></a>
<a class="vael-api-toc-item" href="#errorf"><div class="vael-api-toc-name"><code>errorf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> according to <code>format</code> and return a new <code>Error</code> instance whose <code>.message</code> is the formatted string.</div></a>
<a class="vael-api-toc-item" href="#setnocolor"><div class="vael-api-toc-name"><code>setNoColor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Enable or disable ANSI color output in <code>%i</code> and <code>%I</code> inspect formatting.</div></a>
<a class="vael-api-toc-item" href="#eprintf"><div class="vael-api-toc-name"><code>eprintf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> and write the result to stderr without appending a newline.</div></a>
<a class="vael-api-toc-item" href="#eprint"><div class="vael-api-toc-name"><code>eprint</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Concatenate <code>args</code> with no separator and write them to stderr.</div></a>
<a class="vael-api-toc-item" href="#eerrorf"><div class="vael-api-toc-name"><code>eerrorf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>args</code> and return a new <code>Error</code> whose stack starts at the caller.</div></a>
<a class="vael-api-toc-item" href="#write"><div class="vael-api-toc-name"><code>write</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Concatenate <code>args</code> with no separator and write to stdout without a newline.</div></a>
<a class="vael-api-toc-item" href="#writeline"><div class="vael-api-toc-name"><code>writeLine</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Write space-separated <code>args</code> to stdout followed by a newline.</div></a>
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
diagnostic markers. `%v` uses JavaScript `String(value)`, `%T` uses
`typeof`, and `%j` reports circular/BigInt failures as `%!j(...)` markers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Format template string containing literal text and <code>%</code> directives.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values interpolated by directives in <code>format</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>format</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { sprintf } from "vael:fmt/printf";

console.log(sprintf("%[2]s %[1]s", "World", "Hello")); // "Hello World"
console.log(sprintf("%#x %.2f", 255, 3.14159));        // "0xff 3.14"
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
import { printf } from "vael:fmt/printf";

printf("Processing: %d%%\n", 75);
```

### print

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> print(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Concatenate `args` with no separator and write them directly to stdout
without a trailing newline. `print` never appends a newline; see
`writeLine`/`echo` for line output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values converted via <code>String(...)</code>, concatenated, and written to stdout.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { print } from "vael:fmt/printf";

print("Hello", "World"); // writes "HelloWorld"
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
import { echo } from "vael:fmt/printf";

echo("Hello", "World"); // writes "Hello World\n"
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
import { echof } from "vael:fmt/printf";

echof("Server listening on port %d", 8080);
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
import { errorf } from "vael:fmt/printf";

throw errorf("Config %s not found at line %d", "vael.jsonc", 12);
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
import { setNoColor, sprintf } from "vael:fmt/printf";

setNoColor(true);
console.log(sprintf("%I", { ok: true }));
```

### eprintf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> eprintf(format: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format `args` and write the result to stderr without appending a newline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Format template string.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values interpolated by directives in <code>format</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>format</code> is not a string.</li><li><code>Error</code> — with <code>code</code> when writing fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { eprintf } from "vael:fmt/printf";

eprintf("warning: %d\n", 2);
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
import { eprint } from "vael:fmt/printf";

eprint("diagnostic\n");
```

### eerrorf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> eerrorf(format: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>;</code></pre>

Format `args` and return a new `Error` whose stack starts at the caller.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Format template string.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values interpolated by directives in <code>format</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code> — New <code>Error</code> with formatted message.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>format</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { eerrorf } from "vael:fmt/printf";

const error = eerrorf("bad: %s", "x");
```

### write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> write(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Concatenate `args` with no separator and write to stdout without a newline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values converted via <code>String(...)</code> and written to stdout.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> when writing fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { write } from "vael:fmt/printf";

write("chunk");
```

### writeLine

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeLine(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Write space-separated `args` to stdout followed by a newline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values converted via <code>String(...)</code> and written to stdout.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> when writing fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeLine } from "vael:fmt/printf";

writeLine("done");
```
