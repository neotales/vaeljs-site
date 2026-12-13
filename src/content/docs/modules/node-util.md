---
title: "node:util"
description: "Node-compatible formatting, inspection, promisification, CLI argument parsing, VT/ANSI helpers, and UTF-8 text encoding utilities."
---

Node-compatible formatting, inspection, promisification, CLI argument parsing,
VT/ANSI helpers, and UTF-8 text encoding utilities.

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:util"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note"><code>aborted(signal, resource)</code> uses <code>WeakRef</code> / <code>FinalizationRegistry</code>; <code>parseEnv</code> uses a linear parser on both engines.</div>
</div>

## Example

```ts
import { format, inspect, isDeepStrictEqual, parseArgs } from "node:util";

console.log(format("%s=%d", "count", 3));
console.log(inspect({ ok: true }, { depth: 2 }));
console.log(isDeepStrictEqual({ a: 1 }, { a: 1 }));
const parsed = parseArgs({ args: ["--flag", "pos"], options: { flag: { type: "boolean" } } });
console.log(parsed.values.flag, parsed.positionals);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (13)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#format"><div class="vael-api-toc-name"><code>format</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format a string using <code>printf</code>-style placeholders (<code>%s</code>, <code>%d</code>, <code>%i</code>, <code>%f</code>, <code>%j</code>, <code>%o</code>, <code>%O</code>, <code>%c</code>, <code>%%</code>).</div></a>
<a class="vael-api-toc-item" href="#formatwithoptions"><div class="vael-api-toc-name"><code>formatWithOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format a string using <code>printf</code>-style placeholders and <code>inspectOptions</code>.</div></a>
<a class="vael-api-toc-item" href="#callbackify"><div class="vael-api-toc-name"><code>callbackify</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Wrap an <code>async</code> (or <code>Promise</code>-returning) function to accept an error-first callback.</div></a>
<a class="vael-api-toc-item" href="#deprecate"><div class="vael-api-toc-name"><code>deprecate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Wrap <code>fn</code> to mark it deprecated and emit a deprecation warning once with <code>msg</code>.</div></a>
<a class="vael-api-toc-item" href="#inherits"><div class="vael-api-toc-name"><code>inherits</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Inherit prototype methods from <code>superConstructor</code> onto <code>constructor</code>.</div></a>
<a class="vael-api-toc-item" href="#parseargs"><div class="vael-api-toc-name"><code>parseArgs</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Parse command-line option flags and positional arguments.</div></a>
<a class="vael-api-toc-item" href="#parseenv"><div class="vael-api-toc-name"><code>parseEnv</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Parse <code>.env</code>-formatted key/value configuration text into a null-prototype object.</div></a>
<a class="vael-api-toc-item" href="#styletext"><div class="vael-api-toc-name"><code>styleText</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Apply ANSI/VT formatting <code>format</code> to <code>text</code>.</div></a>
<a class="vael-api-toc-item" href="#stripvtcontrolcharacters"><div class="vael-api-toc-name"><code>stripVTControlCharacters</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Remove VT / ANSI escape sequences from <code>str</code>.</div></a>
<a class="vael-api-toc-item" href="#isdeepstrictequal"><div class="vael-api-toc-name"><code>isDeepStrictEqual</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>val1</code> and <code>val2</code> are strictly deeply equal.</div></a>
<a class="vael-api-toc-item" href="#aborted"><div class="vael-api-toc-name"><code>aborted</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Return a promise that resolves when <code>signal</code> becomes aborted while tracking <code>resource</code> weakly.</div></a>
<a class="vael-api-toc-item" href="#debuglog"><div class="vael-api-toc-name"><code>debuglog</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Create a <code>NODE_DEBUG</code> logger for <code>section</code>.</div></a>
<a class="vael-api-toc-item" href="#debug"><div class="vael-api-toc-name"><code>debug</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Alias of debuglog.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#textencoder"><div class="vael-api-toc-name"><code>TextEncoder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">WHATWG UTF-8 <code>TextEncoder</code> implementation.</div></a>
<a class="vael-api-toc-item" href="#textdecoder"><div class="vael-api-toc-name"><code>TextDecoder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">WHATWG <code>TextDecoder</code> implementation.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (12)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#inspectoptions"><div class="vael-api-toc-name"><code>InspectOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options controlling <code>inspect()</code> and <code>formatWithOptions()</code> output.</div></a>
<a class="vael-api-toc-item" href="#inspectfunction"><div class="vael-api-toc-name"><code>InspectFunction</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Callable <code>inspect</code> helper interface exposing <code>inspect.custom</code>.</div></a>
<a class="vael-api-toc-item" href="#promisifyfunction"><div class="vael-api-toc-name"><code>PromisifyFunction</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Callable <code>promisify</code> helper interface exposing <code>promisify.custom</code>.</div></a>
<a class="vael-api-toc-item" href="#parseargsoptionconfig"><div class="vael-api-toc-name"><code>ParseArgsOptionConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Single option specification accepted by <code>parseArgs({ options })</code>.</div></a>
<a class="vael-api-toc-item" href="#parseargsconfig"><div class="vael-api-toc-name"><code>ParseArgsConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Configuration object accepted by <code>parseArgs(config)</code>.</div></a>
<a class="vael-api-toc-item" href="#parsedargs"><div class="vael-api-toc-name"><code>ParsedArgs</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Result returned by <code>parseArgs()</code>.</div></a>
<a class="vael-api-toc-item" href="#styletextoptions"><div class="vael-api-toc-name"><code>StyleTextOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>styleText()</code>.</div></a>
<a class="vael-api-toc-item" href="#textdecoderoptions"><div class="vael-api-toc-name"><code>TextDecoderOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new TextDecoder(label, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#textdecodeoptions"><div class="vael-api-toc-name"><code>TextDecodeOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>TextDecoder.prototype.decode(input, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#utiltypes"><div class="vael-api-toc-name"><code>UtilTypes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Runtime type-checking predicates exposed on <code>util.types</code> (<code>node:util/types</code>).</div></a>
<a class="vael-api-toc-item" href="#utilabortsignallike"><div class="vael-api-toc-name"><code>UtilAbortSignalLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Minimal abort-signal contract accepted by aborted.</div></a>
<a class="vael-api-toc-item" href="#debuglogger"><div class="vael-api-toc-name"><code>DebugLogger</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Debug logger created by debuglog.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#parseargstoken"><div class="vael-api-toc-name"><code>ParseArgsToken</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Parsed token emitted when <code>parseArgs({ tokens: true })</code> is used.</div></a>
<a class="vael-api-toc-item" href="#styletextformat"><div class="vael-api-toc-name"><code>StyleTextFormat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Supported style names accepted by <code>styleText()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#inspect"><div class="vael-api-toc-name"><code>inspect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format any JavaScript value into a human-readable diagnostic string.</div></a>
<a class="vael-api-toc-item" href="#promisify"><div class="vael-api-toc-name"><code>promisify</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Convert an error-first callback function into a <code>Promise</code>-returning function.</div></a>
<a class="vael-api-toc-item" href="#types"><div class="vael-api-toc-name"><code>types</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Runtime type-checking predicates (<code>node:util/types</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing all <code>node:util</code> helpers and classes.</div></a>
</div></div>
</div>

## Functions

### format

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> format(format?: <span class="vael-tok-kw">unknown</span>, ...param: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">string</span>;</code></pre>

Format a string using `printf`-style placeholders (`%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%O`, `%c`, `%%`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Format template or first value to format.</td></tr><tr><td><code>...param</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Additional values interpolated or appended to the output.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted string.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { format } from "node:util";

console.log(format("%s:%d", "port", 8080)); // "port:8080"
```

```ts
import { format } from "node:util";

console.log(format("items:", { count: 2 }, [1, 2]));
```

### formatWithOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> formatWithOptions(
  inspectOptions: <a class="vael-type-link" href="#inspectoptions">InspectOptions</a>,
  format?: <span class="vael-tok-kw">unknown</span>,
  ...param: <span class="vael-tok-kw">unknown</span>[]
): <span class="vael-tok-kw">string</span>;</code></pre>

Format a string using `printf`-style placeholders and `inspectOptions`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>inspectOptions</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inspectoptions">InspectOptions</a></code></td><td>Inspection options applied to <code>%o</code>, <code>%O</code>, and trailing object arguments.</td></tr><tr><td><code>format</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Format template or first value to format.</td></tr><tr><td><code>...param</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Additional values interpolated or appended to the output.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted string.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { formatWithOptions } from "node:util";

console.log(formatWithOptions({ colors: false, depth: 3 }, "data: %O", { nested: { ok: true } }));
```

### callbackify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> callbackify&lt;TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[], TResult&gt;(
  fn: (...args: TArgs) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;TResult&gt;,
): (...args: [...TArgs, (err: <span class="vael-tok-kw">unknown</span>, result: TResult) =&gt; <span class="vael-tok-kw">void</span>]) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Wrap an `async` (or `Promise`-returning) function to accept an error-first callback.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(...args: TArgs) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;TResult&gt;</code></td><td>Async function to wrap.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">(...args: [...TArgs, (err: <span class="vael-tok-kw">unknown</span>, result: TResult) =&gt; <span class="vael-tok-kw">void</span>]) =&gt; <span class="vael-tok-kw">void</span></code> — Callback-style wrapper function.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { callbackify } from "node:util";

const fn = callbackify(async (n: number) => n * 2);
fn(21, (err, res) => {
  if (!err) console.log(res); // 42
});
```

### deprecate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deprecate&lt;T <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>&gt;(
  fn: T,
  msg: <span class="vael-tok-kw">string</span>,
  code?: <span class="vael-tok-kw">string</span>,
): T;</code></pre>

Wrap `fn` to mark it deprecated and emit a deprecation warning once with `msg`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">T</code></td><td>Function to wrap.</td></tr><tr><td><code>msg</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Deprecation warning message.</td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional deprecation code (for example <code>&quot;DEP0001&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code> — Wrapped function forwarding all arguments and <code>this</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deprecate } from "node:util";

const oldApi = deprecate((x: number) => x + 1, "oldApi is deprecated", "DEP0001");
console.log(oldApi(41)); // 42
```

### inherits

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inherits(<span class="vael-tok-kw">constructor</span>: <span class="vael-tok-kw">unknown</span>, superConstructor: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Inherit prototype methods from `superConstructor` onto `constructor`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>constructor</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Subclass constructor function.</td></tr><tr><td><code>superConstructor</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Superclass constructor function.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when either argument is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";
import { inherits } from "node:util";

function MyBus(this: EventEmitter) {
  EventEmitter.call(this);
}
inherits(MyBus, EventEmitter);
```

### parseArgs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseArgs(config?: <a class="vael-type-link" href="#parseargsconfig">ParseArgsConfig</a>): <a class="vael-type-link" href="#parsedargs">ParsedArgs</a>;</code></pre>

Parse command-line option flags and positional arguments.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>config</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#parseargsconfig">ParseArgsConfig</a></code></td><td>Optional argument vector, option schema, and parser flags.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#parsedargs">ParsedArgs</a></code> — Parsed <code>values</code>, <code>positionals</code>, and optional <code>tokens</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid configuration or unknown/malformed arguments in strict mode.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
  args: ["-v", "--port", "3000", "serve"],
  options: { verbose: { type: "boolean", short: "v" }, port: { type: "string" } },
  allowPositionals: true,
});
console.log(values.verbose, values.port, positionals);
```

```ts
import { parseArgs } from "node:util";

const { tokens } = parseArgs({ args: ["--flag", "file.ts"], options: { flag: { type: "boolean" } }, allowPositionals: true, tokens: true });
console.log(tokens?.length);
```

### parseEnv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseEnv(content: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;;</code></pre>

Parse `.env`-formatted key/value configuration text into a null-prototype object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>content</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw <code>.env</code> file contents.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code> — Null-prototype dictionary mapping parsed environment variable names to strings.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — <code>ERR_INVALID_ARG_TYPE</code> when <code>content</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseEnv } from "node:util";

const parsed = parseEnv("PORT=3000\nHOST=localhost\n");
console.log(parsed.PORT);
```

### styleText

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> styleText(
  format: <a class="vael-type-link" href="#styletextformat">StyleTextFormat</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#styletextformat">StyleTextFormat</a>[],
  text: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#styletextoptions">StyleTextOptions</a>,
): <span class="vael-tok-kw">string</span>;</code></pre>

Apply ANSI/VT formatting `format` to `text`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#styletextformat">StyleTextFormat</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#styletextformat">StyleTextFormat</a>[]</code></td><td>Style name or array of style names.</td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input text to style.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#styletextoptions">StyleTextOptions</a></code></td><td>Optional stream validation settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string (or <code>text</code> unchanged when color is disabled).</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { styleText } from "node:util";

console.log(styleText("green", "ok"));
```

```ts
import { styleText } from "node:util";

console.log(styleText(["bold", "red"], "failed", { validateStream: false }));
```

### stripVTControlCharacters

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stripVTControlCharacters(str: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Remove VT / ANSI escape sequences from `str`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>str</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>String potentially containing ANSI/VT control sequences.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Plain string with control sequences stripped.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>str</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stripVTControlCharacters } from "node:util";

console.log(stripVTControlCharacters("\x1b[31merror\x1b[0m")); // "error"
```

### isDeepStrictEqual

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isDeepStrictEqual(val1: <span class="vael-tok-kw">unknown</span>, val2: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `val1` and `val2` are strictly deeply equal.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>val1</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>First value to compare.</td></tr><tr><td><code>val2</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Second value to compare.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if deeply strictly equal, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isDeepStrictEqual } from "node:util";

console.log(isDeepStrictEqual({ a: [1, 2] }, { a: [1, 2] })); // true
console.log(isDeepStrictEqual({ a: 1 }, { a: "1" })); // false
```

### aborted

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> aborted(signal: <a class="vael-type-link" href="#utilabortsignallike">UtilAbortSignalLike</a>, resource: object): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Return a promise that resolves when `signal` becomes aborted while
tracking `resource` weakly.

Validates `signal` and `resource` before checking `signal.aborted`. When
`resource` is garbage-collected before `signal` aborts, the internal abort
listener is removed and the returned promise remains pending.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#utilabortsignallike">UtilAbortSignalLike</a></code></td><td>Abort signal to observe.</td></tr><tr><td><code>resource</code></td><td><code class="vael-type-inline">object</code></td><td>Required object or function associated weakly with this subscription.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving once <code>signal</code> aborts while <code>resource</code> is still alive, or rejecting with <code>TypeError</code> (<code>ERR_INVALID_ARG_TYPE</code>).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { aborted } from "node:util";

const ac = new AbortController();
const resource = {};
const done = aborted(ac.signal, resource);
ac.abort();
await done;
```

### debuglog

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> debuglog(section: <span class="vael-tok-kw">string</span>, callback?: (logger: <a class="vael-type-link" href="#debuglogger">DebugLogger</a>) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#debuglogger">DebugLogger</a>;</code></pre>

Create a `NODE_DEBUG` logger for `section`.

Available in both `vjs` and `vjs-lite`, including `wasm32`. `NODE_DEBUG`
is a comma- or whitespace-separated, case-insensitive list of section names
with `*` glob support. Enabled loggers write `<SECTION> <pid>: ` plus the
formatted message to stderr.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>section</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Debug section name such as <code>&quot;http&quot;</code> or <code>&quot;net&quot;</code>.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(logger: <a class="vael-type-link" href="#debuglogger">DebugLogger</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional function invoked once, on the first log call, with the logger.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#debuglogger">DebugLogger</a></code> — Logger function with an <code>enabled</code> property.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>section</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { debuglog } from "node:util";

const log = debuglog("http");
console.log(log.enabled);
log("status %s", "ok");
```

### debug

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> debug(section: <span class="vael-tok-kw">string</span>, callback?: (logger: <a class="vael-type-link" href="#debuglogger">DebugLogger</a>) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#debuglogger">DebugLogger</a>;</code></pre>

Alias of debuglog.

Available in both `vjs` and `vjs-lite`, including `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>section</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Debug section name.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(logger: <a class="vael-type-link" href="#debuglogger">DebugLogger</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional function invoked once on the first log call.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#debuglogger">DebugLogger</a></code> — Logger function with an <code>enabled</code> property.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>section</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { debug } from "node:util";

const log = debug("net");
console.log(typeof log, log.enabled);
```

## Classes

### TextEncoder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> TextEncoder {
  <span class="vael-tok-kw">readonly</span> encoding: <span class="vael-tok-str">&quot;utf-8&quot;</span>;
  encode(input?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  encodeInto(source: <span class="vael-tok-kw">string</span>, destination: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): { read: <span class="vael-tok-kw">number</span>; written: <span class="vael-tok-kw">number</span> };
}</code></pre>

WHATWG UTF-8 `TextEncoder` implementation.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;utf-8&quot;</span></code></td><td>Always <code>&quot;utf-8&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### TextEncoder.encode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>encode(input?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Encode `input` as a UTF-8 `Uint8Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string (default <code>&quot;&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Newly allocated UTF-8 byte array.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TextEncoder } from "node:util";

const encoder = new TextEncoder();
console.log(encoder.encode("hi")); // Uint8Array(2) [ 104, 105 ]
```

#### TextEncoder.encodeInto

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>encodeInto(source: <span class="vael-tok-kw">string</span>, destination: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): { read: <span class="vael-tok-kw">number</span>; written: <span class="vael-tok-kw">number</span> };</code></pre>

Encode `source` into the existing `destination` `Uint8Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to encode.</td></tr><tr><td><code>destination</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Destination buffer receiving UTF-8 bytes.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ read: <span class="vael-tok-kw">number</span>; written: <span class="vael-tok-kw">number</span> }</code> — Object reporting UTF-16 code units <code>read</code> and UTF-8 bytes <code>written</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TextEncoder } from "node:util";

const encoder = new TextEncoder();
const out = new Uint8Array(8);
console.log(encoder.encodeInto("abc", out)); // { read: 3, written: 3 }
```

### TextDecoder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> TextDecoder {
  <span class="vael-tok-kw">readonly</span> encoding: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> fatal: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> ignoreBOM: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">constructor</span>(label?: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#textdecoderoptions">TextDecoderOptions</a>);
  decode(input?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>, options?: <a class="vael-type-link" href="#textdecodeoptions">TextDecodeOptions</a>): <span class="vael-tok-kw">string</span>;
}</code></pre>

WHATWG `TextDecoder` implementation.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(label?: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#textdecoderoptions">TextDecoderOptions</a>);</code></pre>

Construct a `TextDecoder` for `label` (default `"utf-8"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Encoding label.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textdecoderoptions">TextDecoderOptions</a></code></td><td>Decoder options (<code>fatal</code>, <code>ignoreBOM</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when <code>label</code> is unsupported.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TextDecoder } from "node:util";

const decoder = new TextDecoder("utf-8", { fatal: true });
console.log(decoder.encoding, decoder.fatal); // "utf-8", true
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Normalized encoding label (for example <code>&quot;utf-8&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>fatal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether invalid byte sequences throw <code>TypeError</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ignoreBOM</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether a leading byte order mark (BOM) is preserved.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### TextDecoder.decode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>decode(input?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>, options?: <a class="vael-type-link" href="#textdecodeoptions">TextDecodeOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Decode `input` bytes into a JavaScript string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td>Byte buffer or view to decode.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textdecodeoptions">TextDecodeOptions</a></code></td><td>Optional streaming flag.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Decoded string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fatal</code> is <code>true</code> and input contains invalid byte sequences.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TextDecoder } from "node:util";

const decoder = new TextDecoder();
console.log(decoder.decode(new Uint8Array([104, 105]))); // "hi"
```

## Interfaces

### InspectOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> InspectOptions {
  showHidden?: <span class="vael-tok-kw">boolean</span>;
  depth?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  colors?: <span class="vael-tok-kw">boolean</span>;
  customInspect?: <span class="vael-tok-kw">boolean</span>;
  showProxy?: <span class="vael-tok-kw">boolean</span>;
  maxArrayLength?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  maxStringLength?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  breakLength?: <span class="vael-tok-kw">number</span>;
  compact?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">number</span>;
  sorted?: <span class="vael-tok-kw">boolean</span> | ((a: <span class="vael-tok-kw">string</span>, b: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">number</span>);
  getters?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-str">&quot;get&quot;</span> | <span class="vael-tok-str">&quot;set&quot;</span>;
  numericSeparator?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options controlling `inspect()` and `formatWithOptions()` output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>showHidden</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include non-enumerable properties and symbols when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>depth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Maximum object recursion depth (<code>null</code> for unlimited).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>colors</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable ANSI color codes in formatted output.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>customInspect</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Invoke custom <code>[inspect.custom]</code> hooks when <code>true</code> (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>showProxy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Show <code>Proxy</code> target and handler details when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxArrayLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Maximum number of array/typed-array/collection elements to display (<code>null</code> for unlimited).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxStringLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Maximum string length before truncation (<code>null</code> for unlimited).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>breakLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Column width where multi-line formatting breaks.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>compact</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">number</span></code></td><td>Compact formatting threshold (<code>boolean</code> or max single-line fields).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>sorted</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | ((a: <span class="vael-tok-kw">string</span>, b: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">number</span>)</code></td><td>Sort object keys lexicographically when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>getters</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-str">&quot;get&quot;</span> | <span class="vael-tok-str">&quot;set&quot;</span></code></td><td>Include <code>get</code>/<code>set</code> indicator for accessor properties when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>numericSeparator</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Insert numeric separators in bigints and numbers when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### InspectFunction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> InspectFunction {
  (object: <span class="vael-tok-kw">unknown</span>, showHidden?: <span class="vael-tok-kw">boolean</span>, depth?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, color?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">string</span>;
  (object: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#inspectoptions">InspectOptions</a>): <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> custom: <span class="vael-tok-kw">symbol</span>;
}</code></pre>

Callable `inspect` helper interface exposing `inspect.custom`.

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(object: <span class="vael-tok-kw">unknown</span>, showHidden?: <span class="vael-tok-kw">boolean</span>, depth?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, color?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Format `object` into a human-readable diagnostic string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>object</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr><tr><td><code>showHidden</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include non-enumerable properties when <code>true</code>.</td></tr><tr><td><code>depth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Maximum recursion depth (<code>null</code> for unlimited).</td></tr><tr><td><code>color</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable ANSI colors when <code>true</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted representation of <code>object</code>.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { inspect } from "node:util";

console.log(inspect({ a: { b: [1, 2] } }, false, 2, false));
```

```ts
import { inspect } from "node:util";

console.log(inspect({ user: "dev", roles: ["admin"] }, { depth: null, compact: true }));
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(object: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#inspectoptions">InspectOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Format `object` into a human-readable diagnostic string using `options`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>object</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inspectoptions">InspectOptions</a></code></td><td>Formatting options object.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted representation of <code>object</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>custom</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">symbol</span></code></td><td>Symbol key allowing objects to define custom <code>inspect()</code> formatting.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### PromisifyFunction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PromisifyFunction {
  (fn: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).read): import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).PromisifiedRead;
  (fn: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).write): import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).PromisifiedWrite;
  &lt;TResult&gt;(fn: (callback: (err: <span class="vael-tok-kw">unknown</span>, result: TResult) =&gt; <span class="vael-tok-kw">void</span>) =&gt; <span class="vael-tok-kw">void</span>): () =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;TResult&gt;;
  &lt;TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[], TResult&gt;(
      fn: (...args: [...TArgs, (err: <span class="vael-tok-kw">unknown</span>, result: TResult) =&gt; <span class="vael-tok-kw">void</span>]) =&gt; <span class="vael-tok-kw">void</span>,
    ): (...args: TArgs) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;TResult&gt;;
  (fn: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>): (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">any</span>&gt;;
  <span class="vael-tok-kw">readonly</span> custom: <span class="vael-tok-kw">symbol</span>;
}</code></pre>

Callable `promisify` helper interface exposing `promisify.custom`.

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(fn: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).read): import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).PromisifiedRead;</code></pre>

Promisify a descriptor read, preserving both the count and the destination view.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).read</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).PromisifiedRead</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { close, openSync, read } from "node:fs";
import { promisify } from "node:util";
const fd = openSync("note.txt", "r");
try { console.log((await promisify(read)(fd)).bytesRead); } finally { close(fd); }
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(fn: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).write): import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).PromisifiedWrite;</code></pre>

Promisify a descriptor write, preserving both the count and the original input.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).write</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).PromisifiedWrite</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { close, openSync, write } from "node:fs";
import { promisify } from "node:util";
const fd = openSync("note.txt", "r+");
try { console.log((await promisify(write)(fd, "A")).bytesWritten); } finally { close(fd); }
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>&lt;TResult&gt;(fn: (callback: (err: <span class="vael-tok-kw">unknown</span>, result: TResult) =&gt; <span class="vael-tok-kw">void</span>) =&gt; <span class="vael-tok-kw">void</span>): () =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;TResult&gt;;</code></pre>

Convert a Node-style callback function taking no extra arguments into one returning a `Promise`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(callback: (err: <span class="vael-tok-kw">unknown</span>, result: TResult) =&gt; <span class="vael-tok-kw">void</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback-style function <code>(callback) =&gt; void</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">() =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;TResult&gt;</code> — Function returning <code>Promise&lt;TResult&gt;</code>.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { promisify } from "node:util";

function getPort(cb: (err: unknown, port: number) => void): void {
  cb(null, 8080);
}
const getPortAsync = promisify(getPort);
console.log(await getPortAsync()); // 8080
```

```ts
import { promisify } from "node:util";

function addCb(a: number, b: number, cb: (err: unknown, sum: number) => void): void {
  cb(null, a + b);
}
const addAsync = promisify(addCb);
console.log(await addAsync(2, 3)); // 5
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>&lt;TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[], TResult&gt;(
  fn: (...args: [...TArgs, (err: <span class="vael-tok-kw">unknown</span>, result: TResult) =&gt; <span class="vael-tok-kw">void</span>]) =&gt; <span class="vael-tok-kw">void</span>,
): (...args: TArgs) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;TResult&gt;;</code></pre>

Convert a Node-style callback function taking `(arg1, ..., callback)` into one returning a `Promise`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(...args: [...TArgs, (err: <span class="vael-tok-kw">unknown</span>, result: TResult) =&gt; <span class="vael-tok-kw">void</span>]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback-style function.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">(...args: TArgs) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;TResult&gt;</code> — Function returning <code>Promise&lt;TResult&gt;</code>.</div></div>

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(fn: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>): (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">any</span>&gt;;</code></pre>

Convert a custom or variadic callback function into one returning a `Promise`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span></code></td><td>Function to wrap.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">any</span>&gt;</code> — Promisified wrapper function.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>custom</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">symbol</span></code></td><td>Symbol key allowing functions to provide a custom <code>promisify()</code> implementation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ParseArgsOptionConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ParseArgsOptionConfig {
  <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;string&quot;</span> | <span class="vael-tok-str">&quot;boolean&quot;</span>;
  multiple?: <span class="vael-tok-kw">boolean</span>;
  short?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">default</span>?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">boolean</span>[];
}</code></pre>

Single option specification accepted by `parseArgs({ options })`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>type</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;string&quot;</span> | <span class="vael-tok-str">&quot;boolean&quot;</span></code></td><td>Expected value type (<code>&quot;string&quot;</code> or <code>&quot;boolean&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>multiple</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Allow passing the option multiple times, returning an array of values.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>short</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional single-character short alias (for example <code>&quot;v&quot;</code> for <code>-v</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>default</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">boolean</span>[]</code></td><td>Default value when the option is not supplied.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ParseArgsConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ParseArgsConfig {
  args?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  options?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#parseargsoptionconfig">ParseArgsOptionConfig</a>&gt;;
  strict?: <span class="vael-tok-kw">boolean</span>;
  allowPositionals?: <span class="vael-tok-kw">boolean</span>;
  allowNegative?: <span class="vael-tok-kw">boolean</span>;
  tokens?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Configuration object accepted by `parseArgs(config)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Argument vector to parse (defaults to <code>process.argv.slice(2)</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#parseargsoptionconfig">ParseArgsOptionConfig</a>&gt;</code></td><td>Named option definitions keyed by long option name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>strict</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Throw on unknown options or unexpected positional arguments (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>allowPositionals</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Allow positional arguments (defaults to <code>!strict</code> or <code>true</code> when <code>allowPositionals</code> is set).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>allowNegative</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Allow <code>--no-&lt;flag&gt;</code> negations for boolean options.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>tokens</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Return raw ordered parse tokens alongside <code>values</code> and <code>positionals</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ParsedArgs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ParsedArgs {
  values: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">boolean</span>&gt; | <span class="vael-tok-kw">undefined</span>&gt;;
  positionals: <span class="vael-tok-kw">string</span>[];
  tokens?: <a class="vael-type-link" href="#parseargstoken">ParseArgsToken</a>[];
}</code></pre>

Result returned by `parseArgs()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>values</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">boolean</span>&gt; | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td>Map from option name to parsed value(s).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>positionals</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Ordered array of positional argument strings.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>tokens</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#parseargstoken">ParseArgsToken</a>[]</code></td><td>Ordered parse tokens when <code>tokens: true</code> was requested.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### StyleTextOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StyleTextOptions {
  validateStream?: <span class="vael-tok-kw">boolean</span>;
  stream?: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Options accepted by `styleText()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>validateStream</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Validate whether the target stream supports color output.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stream</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Target output stream checked when <code>validateStream</code> is <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### TextDecoderOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TextDecoderOptions {
  fatal?: <span class="vael-tok-kw">boolean</span>;
  ignoreBOM?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `new TextDecoder(label, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>fatal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Throw a <code>TypeError</code> on invalid byte sequences instead of emitting <code>U+FFFD</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ignoreBOM</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Preserve a leading UTF-8/UTF-16 BOM instead of stripping it.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### TextDecodeOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TextDecodeOptions {
  stream?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `TextDecoder.prototype.decode(input, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>stream</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Defer incomplete multi-byte trailing sequences to the next <code>decode()</code> call.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### UtilTypes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> UtilTypes {
  isAnyArrayBuffer(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> ArrayBufferLike;
  isArgumentsObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  isArrayBuffer(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;
  isArrayBufferView(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>;
  isAsyncFunction(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  isBigInt64Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array" target="_blank" rel="noopener">BigInt64Array</a>;
  isBigUint64Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array" target="_blank" rel="noopener">BigUint64Array</a>;
  isBooleanObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  isBoxedPrimitive(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  isDataView(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> DataView;
  isDate(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;
  isFloat32Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array" target="_blank" rel="noopener">Float32Array</a>;
  isFloat64Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array" target="_blank" rel="noopener">Float64Array</a>;
  isGeneratorFunction(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  isGeneratorObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  isInt8Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array" target="_blank" rel="noopener">Int8Array</a>;
  isInt16Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array" target="_blank" rel="noopener">Int16Array</a>;
  isInt32Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array" target="_blank" rel="noopener">Int32Array</a>;
  isMap(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" target="_blank" rel="noopener">Map</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  isMapIterator(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  isModuleNamespaceObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  isNativeError(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>;
  isNumberObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  isPromise(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;
  isProxy(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  isRegExp(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a>;
  isSet(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set" target="_blank" rel="noopener">Set</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;
  isSetIterator(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  isSharedArrayBuffer(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>;
  isStringObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  isSymbolObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  isTypedArray(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>;
  isUint8Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  isUint8ClampedArray(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray" target="_blank" rel="noopener">Uint8ClampedArray</a>;
  isUint16Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array" target="_blank" rel="noopener">Uint16Array</a>;
  isUint32Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>;
  isWeakMap(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> WeakMap&lt;object, <span class="vael-tok-kw">unknown</span>&gt;;
  isWeakSet(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> WeakSet&lt;object&gt;;
}</code></pre>

Runtime type-checking predicates exposed on `util.types` (`node:util/types`).

<div class="vael-api-sublabel">Methods</div>

#### UtilTypes.isAnyArrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isAnyArrayBuffer(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> ArrayBufferLike;</code></pre>

Return `true` if `value` is an `ArrayBuffer` or `SharedArrayBuffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> ArrayBufferLike</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isAnyArrayBuffer(new ArrayBuffer(8))); // true
```

#### UtilTypes.isArgumentsObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isArgumentsObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is an `arguments` object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

function check(..._args: unknown[]) {
  console.log(types.isArgumentsObject(arguments)); // true
}
check(1, 2);
```

#### UtilTypes.isArrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isArrayBuffer(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;</code></pre>

Return `true` if `value` is an `ArrayBuffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isArrayBuffer(new ArrayBuffer(4))); // true
```

#### UtilTypes.isArrayBufferView

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isArrayBufferView(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>;</code></pre>

Return `true` if `value` is an `ArrayBufferView` (`TypedArray` or `DataView`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isArrayBufferView(new Uint8Array(4))); // true
```

#### UtilTypes.isAsyncFunction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isAsyncFunction(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is an `async` function.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isAsyncFunction(async () => {})); // true
```

#### UtilTypes.isBigInt64Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isBigInt64Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array" target="_blank" rel="noopener">BigInt64Array</a>;</code></pre>

Return `true` if `value` is a `BigInt64Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array" target="_blank" rel="noopener">BigInt64Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isBigInt64Array(new BigInt64Array(2))); // true
```

#### UtilTypes.isBigUint64Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isBigUint64Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array" target="_blank" rel="noopener">BigUint64Array</a>;</code></pre>

Return `true` if `value` is a `BigUint64Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array" target="_blank" rel="noopener">BigUint64Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isBigUint64Array(new BigUint64Array(2))); // true
```

#### UtilTypes.isBooleanObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isBooleanObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a boxed `Boolean` object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isBooleanObject(new Boolean(true))); // true
console.log(types.isBooleanObject(true)); // false
```

#### UtilTypes.isBoxedPrimitive

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isBoxedPrimitive(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a boxed primitive object (`Boolean`, `Number`, `String`, `Symbol`, `BigInt`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isBoxedPrimitive(new Number(42))); // true
```

#### UtilTypes.isDataView

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isDataView(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> DataView;</code></pre>

Return `true` if `value` is a `DataView`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> DataView</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isDataView(new DataView(new ArrayBuffer(8)))); // true
```

#### UtilTypes.isDate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isDate(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;</code></pre>

Return `true` if `value` is a `Date`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isDate(new Date())); // true
```

#### UtilTypes.isFloat32Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isFloat32Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array" target="_blank" rel="noopener">Float32Array</a>;</code></pre>

Return `true` if `value` is a `Float32Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array" target="_blank" rel="noopener">Float32Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isFloat32Array(new Float32Array(4))); // true
```

#### UtilTypes.isFloat64Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isFloat64Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array" target="_blank" rel="noopener">Float64Array</a>;</code></pre>

Return `true` if `value` is a `Float64Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array" target="_blank" rel="noopener">Float64Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isFloat64Array(new Float64Array(4))); // true
```

#### UtilTypes.isGeneratorFunction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isGeneratorFunction(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a generator function.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

function* gen() { yield 1; }
console.log(types.isGeneratorFunction(gen)); // true
```

#### UtilTypes.isGeneratorObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isGeneratorObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a generator object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

function* gen() { yield 1; }
console.log(types.isGeneratorObject(gen())); // true
```

#### UtilTypes.isInt8Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isInt8Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array" target="_blank" rel="noopener">Int8Array</a>;</code></pre>

Return `true` if `value` is an `Int8Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array" target="_blank" rel="noopener">Int8Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isInt8Array(new Int8Array(4))); // true
```

#### UtilTypes.isInt16Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isInt16Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array" target="_blank" rel="noopener">Int16Array</a>;</code></pre>

Return `true` if `value` is an `Int16Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array" target="_blank" rel="noopener">Int16Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isInt16Array(new Int16Array(4))); // true
```

#### UtilTypes.isInt32Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isInt32Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array" target="_blank" rel="noopener">Int32Array</a>;</code></pre>

Return `true` if `value` is an `Int32Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array" target="_blank" rel="noopener">Int32Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isInt32Array(new Int32Array(4))); // true
```

#### UtilTypes.isMap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isMap(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" target="_blank" rel="noopener">Map</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Return `true` if `value` is a `Map`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" target="_blank" rel="noopener">Map</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isMap(new Map())); // true
```

#### UtilTypes.isMapIterator

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isMapIterator(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a `Map` iterator.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isMapIterator(new Map().entries())); // true
```

#### UtilTypes.isModuleNamespaceObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isModuleNamespaceObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is an ES module namespace object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import * as utilNs from "node:util";

console.log(utilNs.types.isModuleNamespaceObject(utilNs)); // true
```

#### UtilTypes.isNativeError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isNativeError(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>;</code></pre>

Return `true` if `value` is a native `Error` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isNativeError(new TypeError("bad"))); // true
```

#### UtilTypes.isNumberObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isNumberObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a boxed `Number` object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isNumberObject(new Number(1))); // true
console.log(types.isNumberObject(1)); // false
```

#### UtilTypes.isPromise

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isPromise(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Return `true` if `value` is a native `Promise`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isPromise(Promise.resolve(1))); // true
```

#### UtilTypes.isProxy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isProxy(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a `Proxy`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isProxy(new Proxy({}, {}))); // true
```

#### UtilTypes.isRegExp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isRegExp(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a>;</code></pre>

Return `true` if `value` is a `RegExp`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isRegExp(/abc/)); // true
```

#### UtilTypes.isSet

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isSet(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set" target="_blank" rel="noopener">Set</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Return `true` if `value` is a `Set`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set" target="_blank" rel="noopener">Set</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isSet(new Set([1, 2]))); // true
```

#### UtilTypes.isSetIterator

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isSetIterator(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a `Set` iterator.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isSetIterator(new Set().values())); // true
```

#### UtilTypes.isSharedArrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isSharedArrayBuffer(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>;</code></pre>

Return `true` if `value` is a `SharedArrayBuffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isSharedArrayBuffer(new SharedArrayBuffer(8))); // true
```

#### UtilTypes.isStringObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isStringObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a boxed `String` object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isStringObject(new String("hi"))); // true
console.log(types.isStringObject("hi")); // false
```

#### UtilTypes.isSymbolObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isSymbolObject(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a boxed `Symbol` object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isSymbolObject(Object(Symbol("id")))); // true
```

#### UtilTypes.isTypedArray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isTypedArray(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>;</code></pre>

Return `true` if `value` is a `TypedArray`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isTypedArray(new Int16Array(4))); // true
```

#### UtilTypes.isUint8Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isUint8Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Return `true` if `value` is a `Uint8Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isUint8Array(new Uint8Array(4))); // true
```

#### UtilTypes.isUint8ClampedArray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isUint8ClampedArray(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray" target="_blank" rel="noopener">Uint8ClampedArray</a>;</code></pre>

Return `true` if `value` is a `Uint8ClampedArray`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray" target="_blank" rel="noopener">Uint8ClampedArray</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isUint8ClampedArray(new Uint8ClampedArray(4))); // true
```

#### UtilTypes.isUint16Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isUint16Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array" target="_blank" rel="noopener">Uint16Array</a>;</code></pre>

Return `true` if `value` is a `Uint16Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array" target="_blank" rel="noopener">Uint16Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isUint16Array(new Uint16Array(4))); // true
```

#### UtilTypes.isUint32Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isUint32Array(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>;</code></pre>

Return `true` if `value` is a `Uint32Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isUint32Array(new Uint32Array(4))); // true
```

#### UtilTypes.isWeakMap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isWeakMap(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> WeakMap&lt;object, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Return `true` if `value` is a `WeakMap`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> WeakMap&lt;object, <span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isWeakMap(new WeakMap())); // true
```

#### UtilTypes.isWeakSet

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isWeakSet(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> WeakSet&lt;object&gt;;</code></pre>

Return `true` if `value` is a `WeakSet`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> WeakSet&lt;object&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:util";

console.log(types.isWeakSet(new WeakSet())); // true
```

### UtilAbortSignalLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> UtilAbortSignalLike {
  <span class="vael-tok-kw">readonly</span> aborted: <span class="vael-tok-kw">boolean</span>;
  addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>, options?: { once?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;
  removeEventListener?(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Minimal abort-signal contract accepted by aborted.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>aborted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### UtilAbortSignalLike.addEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>, options?: { once?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;</code></pre>

Subscribe an abort listener to this signal.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ once?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { UtilAbortSignalLike } from "node:util";

function watch(sig: UtilAbortSignalLike) {
  sig.addEventListener("abort", () => {}, { once: true });
}
```

#### UtilAbortSignalLike.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>removeEventListener?(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove a previously subscribed abort listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { UtilAbortSignalLike } from "node:util";

function unwatch(sig: UtilAbortSignalLike, fn: () => void) {
  sig.removeEventListener?.("abort", fn);
}
```

### DebugLogger

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DebugLogger {
  (...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  enabled: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Debug logger created by debuglog.

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Write a formatted debug line when this section is enabled.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Format string and substitution values, passed to <code>format</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when formatting the message fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { debuglog } from "node:util";

const log = debuglog("http");
log("request %s", "ok");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>enabled</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>NODE_DEBUG</code> enables this section.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr></tbody></table></div>

## Type Aliases

### ParseArgsToken

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ParseArgsToken =
  | {
      <span class="vael-tok-cmt">/** Token kind (`&quot;option&quot;`). @since 0.0.0-alpha.2 */</span>
      kind: <span class="vael-tok-str">&quot;option&quot;</span>;
      <span class="vael-tok-cmt">/** Canonical long option name. @since 0.0.0-alpha.2 */</span>
      name: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-cmt">/** Raw flag token as passed in `args`. @since 0.0.0-alpha.2 */</span>
      rawName: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-cmt">/** Zero-based index in `args`. @since 0.0.0-alpha.2 */</span>
      index: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/** Parsed string value when `type === &quot;string&quot;`. @since 0.0.0-alpha.2 */</span>
      value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
      <span class="vael-tok-cmt">/** Raw inline value indicator (`true` for `--foo=bar`). @since 0.0.0-alpha.2 */</span>
      inlineValue: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">undefined</span>;
    }
  | {
      <span class="vael-tok-cmt">/** Token kind (`&quot;positional&quot;`). @since 0.0.0-alpha.2 */</span>
      kind: <span class="vael-tok-str">&quot;positional&quot;</span>;
      <span class="vael-tok-cmt">/** Positional argument string. @since 0.0.0-alpha.2 */</span>
      value: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-cmt">/** Zero-based index in `args`. @since 0.0.0-alpha.2 */</span>
      index: <span class="vael-tok-kw">number</span>;
    }
  | {
      <span class="vael-tok-cmt">/** Token kind (`&quot;option-terminator&quot;`). @since 0.0.0-alpha.2 */</span>
      kind: <span class="vael-tok-str">&quot;option-terminator&quot;</span>;
      <span class="vael-tok-cmt">/** Zero-based index of `&quot;--&quot;` in `args`. @since 0.0.0-alpha.2 */</span>
      index: <span class="vael-tok-kw">number</span>;
    };</code></pre>

Parsed token emitted when `parseArgs({ tokens: true })` is used.

### StyleTextFormat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> StyleTextFormat =
  | <span class="vael-tok-str">&quot;reset&quot;</span>
  | <span class="vael-tok-str">&quot;bold&quot;</span>
  | <span class="vael-tok-str">&quot;dim&quot;</span>
  | <span class="vael-tok-str">&quot;italic&quot;</span>
  | <span class="vael-tok-str">&quot;underline&quot;</span>
  | <span class="vael-tok-str">&quot;blink&quot;</span>
  | <span class="vael-tok-str">&quot;inverse&quot;</span>
  | <span class="vael-tok-str">&quot;hidden&quot;</span>
  | <span class="vael-tok-str">&quot;strikethrough&quot;</span>
  | <span class="vael-tok-str">&quot;doubleunderline&quot;</span>
  | <span class="vael-tok-str">&quot;black&quot;</span>
  | <span class="vael-tok-str">&quot;red&quot;</span>
  | <span class="vael-tok-str">&quot;green&quot;</span>
  | <span class="vael-tok-str">&quot;yellow&quot;</span>
  | <span class="vael-tok-str">&quot;blue&quot;</span>
  | <span class="vael-tok-str">&quot;magenta&quot;</span>
  | <span class="vael-tok-str">&quot;cyan&quot;</span>
  | <span class="vael-tok-str">&quot;white&quot;</span>
  | <span class="vael-tok-str">&quot;gray&quot;</span>
  | <span class="vael-tok-str">&quot;grey&quot;</span>
  | <span class="vael-tok-str">&quot;blackBright&quot;</span>
  | <span class="vael-tok-str">&quot;redBright&quot;</span>
  | <span class="vael-tok-str">&quot;greenBright&quot;</span>
  | <span class="vael-tok-str">&quot;yellowBright&quot;</span>
  | <span class="vael-tok-str">&quot;blueBright&quot;</span>
  | <span class="vael-tok-str">&quot;magentaBright&quot;</span>
  | <span class="vael-tok-str">&quot;cyanBright&quot;</span>
  | <span class="vael-tok-str">&quot;whiteBright&quot;</span>
  | <span class="vael-tok-str">&quot;bgBlack&quot;</span>
  | <span class="vael-tok-str">&quot;bgRed&quot;</span>
  | <span class="vael-tok-str">&quot;bgGreen&quot;</span>
  | <span class="vael-tok-str">&quot;bgYellow&quot;</span>
  | <span class="vael-tok-str">&quot;bgBlue&quot;</span>
  | <span class="vael-tok-str">&quot;bgMagenta&quot;</span>
  | <span class="vael-tok-str">&quot;bgCyan&quot;</span>
  | <span class="vael-tok-str">&quot;bgWhite&quot;</span>
  | <span class="vael-tok-str">&quot;bgGray&quot;</span>
  | <span class="vael-tok-str">&quot;bgGrey&quot;</span>
  | <span class="vael-tok-str">&quot;bgBlackBright&quot;</span>
  | <span class="vael-tok-str">&quot;bgRedBright&quot;</span>
  | <span class="vael-tok-str">&quot;bgGreenBright&quot;</span>
  | <span class="vael-tok-str">&quot;bgYellowBright&quot;</span>
  | <span class="vael-tok-str">&quot;bgBlueBright&quot;</span>
  | <span class="vael-tok-str">&quot;bgMagentaBright&quot;</span>
  | <span class="vael-tok-str">&quot;bgCyanBright&quot;</span>
  | <span class="vael-tok-str">&quot;bgWhiteBright&quot;</span>
  | (<span class="vael-tok-kw">string</span> &amp; {});</code></pre>

Supported style names accepted by `styleText()`.

## Constants

### inspect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> inspect: <a class="vael-type-link" href="#inspectfunction">InspectFunction</a>;</code></pre>

Format any JavaScript value into a human-readable diagnostic string.

### promisify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> promisify: <a class="vael-type-link" href="#promisifyfunction">PromisifyFunction</a>;</code></pre>

Convert an error-first callback function into a `Promise`-returning function.

### types

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> types: <a class="vael-type-link" href="#utiltypes">UtilTypes</a>;</code></pre>

Runtime type-checking predicates (`node:util/types`).

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Format a string using printf-style placeholders. @since 0.0.0-alpha.2 */</span>
  format: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#format">format</a>;
  <span class="vael-tok-cmt">/** Format a string using printf-style placeholders and inspect options. @since 0.0.0-alpha.2 */</span>
  formatWithOptions: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#formatwithoptions">formatWithOptions</a>;
  <span class="vael-tok-cmt">/** Format any JavaScript value into a diagnostic string. @since 0.0.0-alpha.2 */</span>
  inspect: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#inspect">inspect</a>;
  <span class="vael-tok-cmt">/** Convert an error-first callback function to return a Promise. @since 0.0.0-alpha.2 */</span>
  promisify: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#promisify">promisify</a>;
  <span class="vael-tok-cmt">/** Convert an async function to accept an error-first callback. @since 0.0.0-alpha.2 */</span>
  callbackify: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#callbackify">callbackify</a>;
  <span class="vael-tok-cmt">/** Wrap a function with a one-time deprecation warning. @since 0.0.0-alpha.2 */</span>
  deprecate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deprecate">deprecate</a>;
  <span class="vael-tok-cmt">/** Inherit prototype methods from one constructor to another. @since 0.0.0-alpha.2 */</span>
  inherits: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#inherits">inherits</a>;
  <span class="vael-tok-cmt">/** Parse command-line arguments. @since 0.0.0-alpha.2 */</span>
  parseArgs: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#parseargs">parseArgs</a>;
  <span class="vael-tok-cmt">/** Parse `.env` text into key/value pairs. @since 0.0.0-alpha.14 */</span>
  parseEnv: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#parseenv">parseEnv</a>;
  <span class="vael-tok-cmt">/** Apply ANSI/VT formatting to text. @since 0.0.0-alpha.2 */</span>
  styleText: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#styletext">styleText</a>;
  <span class="vael-tok-cmt">/** Strip VT/ANSI escape sequences from a string. @since 0.0.0-alpha.2 */</span>
  stripVTControlCharacters: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stripvtcontrolcharacters">stripVTControlCharacters</a>;
  <span class="vael-tok-cmt">/** WHATWG UTF-8 TextEncoder class. @since 0.0.0-alpha.2 */</span>
  TextEncoder: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#textencoder">TextEncoder</a>;
  <span class="vael-tok-cmt">/** WHATWG TextDecoder class. @since 0.0.0-alpha.2 */</span>
  TextDecoder: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#textdecoder">TextDecoder</a>;
  <span class="vael-tok-cmt">/** Deep strict equality check. @since 0.0.0-alpha.2 */</span>
  isDeepStrictEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isdeepstrictequal">isDeepStrictEqual</a>;
  <span class="vael-tok-cmt">/** Resolve when an `AbortSignal` aborts. @since 0.0.0-alpha.14 */</span>
  aborted: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#aborted">aborted</a>;
  <span class="vael-tok-cmt">/** Create a `NODE_DEBUG` logger. @since 0.0.0-alpha.12 */</span>
  debuglog: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#debuglog">debuglog</a>;
  <span class="vael-tok-cmt">/** Alias of `debuglog`. @since 0.0.0-alpha.12 */</span>
  debug: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#debug">debug</a>;
  <span class="vael-tok-cmt">/** Runtime type-checking predicates (`node:util/types`). @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> types: <a class="vael-type-link" href="#utiltypes">UtilTypes</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing all `node:util` helpers and classes.
