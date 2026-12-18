---
title: "node:console"
description: "Node-compatible `Console` class and formatted console logging utilities (`node:console`)."
---

Node-compatible `Console` class and formatted console logging utilities
(`node:console`).

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed. Never mutates `globalThis.console` — import
explicitly from `"node:console"`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:console"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { Console, log, time, timeEnd } from "node:console";

time("work");
log("hello from node:console");
timeEnd("work");
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (24)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#assert"><div class="vael-api-toc-name"><code>assert</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Write an assertion failure message to stderr when <code>value</code> is falsy.</div></a>
<a class="vael-api-toc-item" href="#clear"><div class="vael-api-toc-name"><code>clear</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Clear console output when connected to a TTY.</div></a>
<a class="vael-api-toc-item" href="#count"><div class="vael-api-toc-name"><code>count</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Increment and log the invocation count for <code>label</code> (default <code>&quot;default&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#countreset"><div class="vael-api-toc-name"><code>countReset</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Reset the invocation counter for <code>label</code> (default <code>&quot;default&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#debug"><div class="vael-api-toc-name"><code>debug</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format and write debug output to stdout.</div></a>
<a class="vael-api-toc-item" href="#dir"><div class="vael-api-toc-name"><code>dir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Inspect <code>item</code> using <code>options</code> and write to stdout.</div></a>
<a class="vael-api-toc-item" href="#error"><div class="vael-api-toc-name"><code>error</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format and write error output to stderr.</div></a>
<a class="vael-api-toc-item" href="#group"><div class="vael-api-toc-name"><code>group</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Increase indentation for subsequent log output and optionally print <code>label</code>.</div></a>
<a class="vael-api-toc-item" href="#groupcollapsed"><div class="vael-api-toc-name"><code>groupCollapsed</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Alias for <code>group()</code>.</div></a>
<a class="vael-api-toc-item" href="#groupend"><div class="vael-api-toc-name"><code>groupEnd</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Decrease the current group indentation level.</div></a>
<a class="vael-api-toc-item" href="#info"><div class="vael-api-toc-name"><code>info</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format and write informational output to stdout.</div></a>
<a class="vael-api-toc-item" href="#log"><div class="vael-api-toc-name"><code>log</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format and write standard output to stdout.</div></a>
<a class="vael-api-toc-item" href="#table"><div class="vael-api-toc-name"><code>table</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format <code>tabularData</code> as a table and write to stdout.</div></a>
<a class="vael-api-toc-item" href="#time"><div class="vael-api-toc-name"><code>time</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Start a timer keyed by <code>label</code> (default <code>&quot;default&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#timeend"><div class="vael-api-toc-name"><code>timeEnd</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Stop timer <code>label</code> and log elapsed time to stdout.</div></a>
<a class="vael-api-toc-item" href="#timelog"><div class="vael-api-toc-name"><code>timeLog</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Log current elapsed time for active timer <code>label</code> along with <code>data</code>.</div></a>
<a class="vael-api-toc-item" href="#trace"><div class="vael-api-toc-name"><code>trace</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Write <code>&quot;Trace: ...&quot;</code> and the current stack trace to stderr.</div></a>
<a class="vael-api-toc-item" href="#warn"><div class="vael-api-toc-name"><code>warn</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Format and write warning output to stderr.</div></a>
<a class="vael-api-toc-item" href="#context"><div class="vael-api-toc-name"><code>context</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Create a contextual console sharing the global console's streams.</div></a>
<a class="vael-api-toc-item" href="#createtask"><div class="vael-api-toc-name"><code>createTask</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Create a task whose <code>run</code> invokes a callback synchronously.</div></a>
<a class="vael-api-toc-item" href="#dirxml"><div class="vael-api-toc-name"><code>dirxml</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Alias of <code>log()</code>, writing formatted arguments to <code>stdout</code>.</div></a>
<a class="vael-api-toc-item" href="#profile"><div class="vael-api-toc-name"><code>profile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Start a CPU profile (no-op without an inspector attached).</div></a>
<a class="vael-api-toc-item" href="#profileend"><div class="vael-api-toc-name"><code>profileEnd</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Stop a CPU profile (no-op without an inspector attached).</div></a>
<a class="vael-api-toc-item" href="#timestamp"><div class="vael-api-toc-name"><code>timeStamp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Record a timestamp mark (no-op without an inspector attached).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#console"><div class="vael-api-toc-name"><code>Console</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Configurable <code>Console</code> logger writing formatted output to <code>stdout</code> and <code>stderr</code> streams.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#consolewritablestream"><div class="vael-api-toc-name"><code>ConsoleWritableStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Minimal writable stream interface accepted by <code>new Console(stdout, stderr)</code>.</div></a>
<a class="vael-api-toc-item" href="#consoleinspectoptions"><div class="vael-api-toc-name"><code>ConsoleInspectOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Formatting options accepted by <code>dir()</code> and <code>new Console({ inspectOptions })</code>.</div></a>
<a class="vael-api-toc-item" href="#consoleconstructoroptions"><div class="vael-api-toc-name"><code>ConsoleConstructorOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Configuration object accepted by <code>new Console(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#consoletask"><div class="vael-api-toc-name"><code>ConsoleTask</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Task object returned by createTask.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#consolecontext"><div class="vael-api-toc-name"><code>ConsoleContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Contextual console returned by context.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:console</code> API.</div></a>
</div></div>
</div>

## Functions

### assert

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> assert(value: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Write an assertion failure message to stderr when `value` is falsy.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { assert } from "node:console";

assert(2 > 1, "Expected 2 > 1");
```

### clear

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> clear(): <span class="vael-tok-kw">void</span>;</code></pre>

Clear console output when connected to a TTY.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { clear } from "node:console";

clear();
```

### count

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> count(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Increment and log the invocation count for `label` (default `"default"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { count } from "node:console";

count("hit");
count("hit");
```

### countReset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> countReset(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Reset the invocation counter for `label` (default `"default"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { count, countReset } from "node:console";

count("hit");
countReset("hit");
```

### debug

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> debug(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format and write debug output to stdout.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { debug } from "node:console";

debug("debug value:", 42);
```

### dir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> dir(item?: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#consoleinspectoptions">ConsoleInspectOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Inspect `item` using `options` and write to stdout.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>item</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#consoleinspectoptions">ConsoleInspectOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { dir } from "node:console";

dir({ nested: { ok: true } }, { depth: 2, colors: false });
```

### error

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> error(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format and write error output to stderr.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { error } from "node:console";

error("error code:", 500);
```

### group

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> group(...label: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Increase indentation for subsequent log output and optionally print `label`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { group, groupEnd, log } from "node:console";

group("section");
log("indented");
groupEnd();
```

### groupCollapsed

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> groupCollapsed(...label: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Alias for `group()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { groupCollapsed, groupEnd, log } from "node:console";

groupCollapsed("details");
log("line");
groupEnd();
```

### groupEnd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> groupEnd(): <span class="vael-tok-kw">void</span>;</code></pre>

Decrease the current group indentation level.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { group, groupEnd } from "node:console";

group("section");
groupEnd();
```

### info

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> info(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format and write informational output to stdout.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { info } from "node:console";

info("started on port %d", 3000);
```

### log

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> log(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format and write standard output to stdout.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { log } from "node:console";

log("hello %s", "world");
```

### table

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> table(tabularData: <span class="vael-tok-kw">unknown</span>, properties?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format `tabularData` as a table and write to stdout.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tabularData</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>properties</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { table } from "node:console";

table([{ id: 1, name: "alpha" }], ["id", "name"]);
```

### time

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> time(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Start a timer keyed by `label` (default `"default"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { time, timeEnd } from "node:console";

time("parse");
timeEnd("parse");
```

### timeEnd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> timeEnd(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Stop timer `label` and log elapsed time to stdout.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { time, timeEnd } from "node:console";

time("work");
timeEnd("work");
```

### timeLog

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> timeLog(label?: <span class="vael-tok-kw">string</span>, ...data: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Log current elapsed time for active timer `label` along with `data`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { time, timeEnd, timeLog } from "node:console";

time("job");
timeLog("job", "halfway");
timeEnd("job");
```

### trace

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> trace(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Write `"Trace: ..."` and the current stack trace to stderr.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { trace } from "node:console";

trace("reached checkpoint");
```

### warn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> warn(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format and write warning output to stderr.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { warn } from "node:console";

warn("low disk space");
```

### context

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> context(label?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#consolecontext">ConsoleContext</a>;</code></pre>

Create a contextual console sharing the global console's streams.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional context label.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#consolecontext">ConsoleContext</a></code> — Contextual console object.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { context } from "node:console";

const ctx = context("request");
ctx.log("handled");
```

### createTask

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createTask(name?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#consoletask">ConsoleTask</a>;</code></pre>

Create a task whose `run` invokes a callback synchronously.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#consoletask">ConsoleTask</a></code> — Task object with a <code>run(callback)</code> method.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createTask } from "node:console";

const task = createTask("work");
console.log(task.run(() => 42)); // 42
```

### dirxml

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> dirxml(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Alias of `log()`, writing formatted arguments to `stdout`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { dirxml } from "node:console";

dirxml("value", { a: 1 });
```

### profile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> profile(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Start a CPU profile (no-op without an inspector attached).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Profile label.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { profile } from "node:console";

profile("main");
```

### profileEnd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> profileEnd(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Stop a CPU profile (no-op without an inspector attached).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Profile label.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { profileEnd } from "node:console";

profileEnd("main");
```

### timeStamp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> timeStamp(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Record a timestamp mark (no-op without an inspector attached).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Timestamp label.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { timeStamp } from "node:console";

timeStamp("checkpoint");
```

## Classes

### Console

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Console {
  <span class="vael-tok-kw">constructor</span>(
      stdout: <a class="vael-type-link" href="#consolewritablestream">ConsoleWritableStream</a>,
      stderr?: <a class="vael-type-link" href="#consolewritablestream">ConsoleWritableStream</a>,
      ignoreErrors?: <span class="vael-tok-kw">boolean</span>,
    );
  <span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#consoleconstructoroptions">ConsoleConstructorOptions</a>);
  assert(value: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  clear(): <span class="vael-tok-kw">void</span>;
  count(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  countReset(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  debug(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  dir(item?: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#consoleinspectoptions">ConsoleInspectOptions</a>): <span class="vael-tok-kw">void</span>;
  dirxml(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  error(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  group(...label: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  groupCollapsed(...label: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  groupEnd(): <span class="vael-tok-kw">void</span>;
  info(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  log(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  table(tabularData: <span class="vael-tok-kw">unknown</span>, properties?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">void</span>;
  time(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  timeEnd(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  timeLog(label?: <span class="vael-tok-kw">string</span>, ...data: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  trace(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  warn(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
}</code></pre>

Configurable `Console` logger writing formatted output to `stdout` and `stderr` streams.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(
  stdout: <a class="vael-type-link" href="#consolewritablestream">ConsoleWritableStream</a>,
  stderr?: <a class="vael-type-link" href="#consolewritablestream">ConsoleWritableStream</a>,
  ignoreErrors?: <span class="vael-tok-kw">boolean</span>,
);
<span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#consoleconstructoroptions">ConsoleConstructorOptions</a>);</code></pre>

Construct a `Console` writing to `stdout` and optional `stderr`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>new Console(stdout, stderr?, ignoreErrors?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stdout</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#consolewritablestream">ConsoleWritableStream</a></code></td><td>Stream for standard output methods.</td></tr><tr><td><code>stderr</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#consolewritablestream">ConsoleWritableStream</a></code></td><td>Optional stream for warning and error output (defaults to <code>stdout</code>).</td></tr><tr><td><code>ignoreErrors</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Ignore underlying write failures when <code>true</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>new Console(options)</code></div><p>Construct a <code>Console</code> from an options object.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#consoleconstructoroptions">ConsoleConstructorOptions</a></code></td><td>Stream and formatting configuration.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout, process.stderr);
logger.log("ready");
```

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console({
  stdout: process.stdout,
  stderr: process.stderr,
  colorMode: false,
});
logger.info("configured");
```

<div class="vael-api-sublabel">Methods</div>

#### Console.assert

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>assert(value: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Log an assertion failure to `stderr` when `value` is falsy.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout, process.stderr);
logger.assert(1 + 1 === 2, "Math failed");
```

#### Console.clear

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>clear(): <span class="vael-tok-kw">void</span>;</code></pre>

Clear console output when supported by the target stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.clear();
```

#### Console.count

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>count(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Increment and log an invocation counter for `label`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.count("request");
```

#### Console.countReset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>countReset(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Reset the invocation counter for `label`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.count("request");
logger.countReset("request");
```

#### Console.debug

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>debug(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format and write debug arguments to `stdout`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.debug("state", { step: 1 });
```

#### Console.dir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>dir(item?: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#consoleinspectoptions">ConsoleInspectOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Inspect `item` with optional formatting options and write to `stdout`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>item</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#consoleinspectoptions">ConsoleInspectOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.dir({ a: { b: 1 } }, { depth: 2 });
```

#### Console.dirxml

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>dirxml(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Alias of `log()`, writing formatted arguments to `stdout`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.dirxml("value", { a: 1 });
```

#### Console.error

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>error(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format and write error arguments to `stderr`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout, process.stderr);
logger.error("failed to connect");
```

#### Console.group

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>group(...label: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Increase indentation level and optionally log a group header.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.group("build");
logger.log("compiling");
logger.groupEnd();
```

#### Console.groupCollapsed

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>groupCollapsed(...label: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Alias for `group()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.groupCollapsed("details");
logger.log("item");
logger.groupEnd();
```

#### Console.groupEnd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>groupEnd(): <span class="vael-tok-kw">void</span>;</code></pre>

Decrease the active group indentation level.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.group("phase");
logger.groupEnd();
```

#### Console.info

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>info(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format and write informational arguments to `stdout`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.info("server listening on port %d", 8080);
```

#### Console.log

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>log(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format and write arguments to `stdout`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.log("hello %s", "vaeljs");
```

#### Console.table

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>table(tabularData: <span class="vael-tok-kw">unknown</span>, properties?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format `tabularData` as an ASCII table and write to `stdout`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tabularData</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>properties</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.table([{ name: "a", count: 1 }, { name: "b", count: 2 }]);
```

#### Console.time

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>time(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Start a named high-resolution timer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.time("task");
logger.timeEnd("task");
```

#### Console.timeEnd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>timeEnd(label?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Stop a named timer and log elapsed duration to `stdout`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.time("db");
logger.timeEnd("db");
```

#### Console.timeLog

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>timeLog(label?: <span class="vael-tok-kw">string</span>, ...data: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Log elapsed duration for an active timer without stopping it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout);
logger.time("job");
logger.timeLog("job", "step 1");
logger.timeEnd("job");
```

#### Console.trace

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>trace(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Write a formatted stack trace to `stderr`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout, process.stderr);
logger.trace("checkpoint");
```

#### Console.warn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>warn(message?: <span class="vael-tok-kw">unknown</span>, ...optionalParams: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Format and write warning arguments to `stderr`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...optionalParams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console } from "node:console";
import process from "node:process";

const logger = new Console(process.stdout, process.stderr);
logger.warn("deprecated option");
```

## Interfaces

### ConsoleWritableStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ConsoleWritableStream {
  write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">void</span>;
}</code></pre>

Minimal writable stream interface accepted by `new Console(stdout, stderr)`.

<div class="vael-api-sublabel">Methods</div>

#### ConsoleWritableStream.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">void</span>;</code></pre>

Write formatted text or bytes to the destination stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Formatted string or byte chunk.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">void</span></code> — <code>boolean</code> or <code>void</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Console, type ConsoleWritableStream } from "node:console";

const lines: string[] = [];
const stream: ConsoleWritableStream = {
  write(chunk) {
    lines.push(String(chunk));
    return true;
  },
};
new Console(stream).log("hello");
```

### ConsoleInspectOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ConsoleInspectOptions {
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
}</code></pre>

Formatting options accepted by `dir()` and `new Console({ inspectOptions })`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>showHidden</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include non-enumerable properties when inspecting objects.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>depth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Maximum recursion depth (<code>null</code> for unlimited).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>colors</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable ANSI color output.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>customInspect</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Invoke custom inspect symbols when available.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>showProxy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Inspect <code>Proxy</code> targets and handlers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxArrayLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Maximum array elements formatted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxStringLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Maximum string characters formatted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>breakLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Preferred line wrap column width.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>compact</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">number</span></code></td><td>Compact object formatting threshold.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>sorted</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | ((a: <span class="vael-tok-kw">string</span>, b: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">number</span>)</code></td><td>Sort object keys alphabetically or with a comparator.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>getters</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-str">&quot;get&quot;</span> | <span class="vael-tok-str">&quot;set&quot;</span></code></td><td>Inspect getter properties.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ConsoleConstructorOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ConsoleConstructorOptions {
  stdout: <a class="vael-type-link" href="#consolewritablestream">ConsoleWritableStream</a>;
  stderr?: <a class="vael-type-link" href="#consolewritablestream">ConsoleWritableStream</a>;
  ignoreErrors?: <span class="vael-tok-kw">boolean</span>;
  colorMode?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-str">&quot;auto&quot;</span>;
  inspectOptions?: <a class="vael-type-link" href="#consoleinspectoptions">ConsoleInspectOptions</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" target="_blank" rel="noopener">Map</a>&lt;<a class="vael-type-link" href="#consolewritablestream">ConsoleWritableStream</a>, <a class="vael-type-link" href="#consoleinspectoptions">ConsoleInspectOptions</a>&gt;;
  groupIndentation?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Configuration object accepted by `new Console(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>stdout</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#consolewritablestream">ConsoleWritableStream</a></code></td><td>Destination stream for <code>log</code>, <code>info</code>, <code>debug</code>, <code>dir</code>, <code>table</code>, and <code>count</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stderr</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#consolewritablestream">ConsoleWritableStream</a></code></td><td>Destination stream for <code>warn</code>, <code>error</code>, <code>trace</code>, and <code>assert</code> failures (defaults to <code>stdout</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ignoreErrors</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Suppress stream write errors when writing to <code>stdout</code> or <code>stderr</code> (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>colorMode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-str">&quot;auto&quot;</span></code></td><td>ANSI color mode (<code>true</code>, <code>false</code>, or <code>&quot;auto&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>inspectOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#consoleinspectoptions">ConsoleInspectOptions</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" target="_blank" rel="noopener">Map</a>&lt;<a class="vael-type-link" href="#consolewritablestream">ConsoleWritableStream</a>, <a class="vael-type-link" href="#consoleinspectoptions">ConsoleInspectOptions</a>&gt;</code></td><td>Default inspection options applied to object arguments, or a per-stream map.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>groupIndentation</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of spaces per <code>group()</code> indentation level (default <code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ConsoleTask

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ConsoleTask {
  run&lt;TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[], TResult&gt;(callback: (...args: TArgs) =&gt; TResult, ...args: TArgs): TResult;
}</code></pre>

Task object returned by createTask.

<div class="vael-api-sublabel">Methods</div>

#### ConsoleTask.run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>run&lt;TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[], TResult&gt;(callback: (...args: TArgs) =&gt; TResult, ...args: TArgs): TResult;</code></pre>

Run `callback` with `args`, returning its result.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(...args: TArgs) =&gt; TResult</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline">TArgs</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">TResult</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createTask } from "node:console";

const task = createTask("work");
console.log(task.run(() => 42)); // 42
```

## Type Aliases

### ConsoleContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ConsoleContext = <a class="vael-type-link" href="#console">Console</a> &amp; {
  <span class="vael-tok-cmt">/** Alias of `dirxml` exposed on contextual consoles. @since Unreleased */</span>
  dirXml: <a class="vael-type-link" href="#console">Console</a>[<span class="vael-tok-str">&quot;dirxml&quot;</span>];
  <span class="vael-tok-cmt">/** Start a CPU profile (no-op without an inspector). @since Unreleased */</span>
  profile: (label?: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>;
  <span class="vael-tok-cmt">/** Stop a CPU profile (no-op without an inspector). @since Unreleased */</span>
  profileEnd: (label?: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>;
  <span class="vael-tok-cmt">/** Stamp a timing mark (no-op without an inspector). @since Unreleased */</span>
  timeStamp: (label?: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>;
};</code></pre>

Contextual console returned by context.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** `Console` constructor. @since 0.0.0-alpha.2 */</span>
  Console: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#console">Console</a>;
  <span class="vael-tok-cmt">/** Assert truthiness. @since 0.0.0-alpha.2 */</span>
  assert: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#assert">assert</a>;
  <span class="vael-tok-cmt">/** Clear output. @since 0.0.0-alpha.2 */</span>
  clear: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#clear">clear</a>;
  <span class="vael-tok-cmt">/** Increment named counter. @since 0.0.0-alpha.2 */</span>
  count: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#count">count</a>;
  <span class="vael-tok-cmt">/** Reset named counter. @since 0.0.0-alpha.2 */</span>
  countReset: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#countreset">countReset</a>;
  <span class="vael-tok-cmt">/** Write debug output. @since 0.0.0-alpha.2 */</span>
  debug: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#debug">debug</a>;
  <span class="vael-tok-cmt">/** Inspect a value. @since 0.0.0-alpha.2 */</span>
  dir: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#dir">dir</a>;
  <span class="vael-tok-cmt">/** Write error output. @since 0.0.0-alpha.2 */</span>
  error: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#error">error</a>;
  <span class="vael-tok-cmt">/** Start an indented group. @since 0.0.0-alpha.2 */</span>
  group: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#group">group</a>;
  <span class="vael-tok-cmt">/** Start a collapsed group. @since 0.0.0-alpha.2 */</span>
  groupCollapsed: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#groupcollapsed">groupCollapsed</a>;
  <span class="vael-tok-cmt">/** End the current group. @since 0.0.0-alpha.2 */</span>
  groupEnd: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#groupend">groupEnd</a>;
  <span class="vael-tok-cmt">/** Write informational output. @since 0.0.0-alpha.2 */</span>
  info: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#info">info</a>;
  <span class="vael-tok-cmt">/** Write standard output. @since 0.0.0-alpha.2 */</span>
  log: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#log">log</a>;
  <span class="vael-tok-cmt">/** Print tabular data. @since 0.0.0-alpha.2 */</span>
  table: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#table">table</a>;
  <span class="vael-tok-cmt">/** Start a timer. @since 0.0.0-alpha.2 */</span>
  time: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#time">time</a>;
  <span class="vael-tok-cmt">/** Stop a timer and print elapsed time. @since 0.0.0-alpha.2 */</span>
  timeEnd: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#timeend">timeEnd</a>;
  <span class="vael-tok-cmt">/** Print elapsed time for an active timer. @since 0.0.0-alpha.2 */</span>
  timeLog: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#timelog">timeLog</a>;
  <span class="vael-tok-cmt">/** Print a stack trace. @since 0.0.0-alpha.2 */</span>
  trace: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#trace">trace</a>;
  <span class="vael-tok-cmt">/** Write warning output. @since 0.0.0-alpha.2 */</span>
  warn: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#warn">warn</a>;
  <span class="vael-tok-cmt">/** Create a contextual console. @since Unreleased */</span>
  context: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#context">context</a>;
  <span class="vael-tok-cmt">/** Create a task object. @since Unreleased */</span>
  createTask: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createtask">createTask</a>;
  <span class="vael-tok-cmt">/** Alias of `log()`. @since Unreleased */</span>
  dirxml: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#dirxml">dirxml</a>;
  <span class="vael-tok-cmt">/** Start a CPU profile. @since Unreleased */</span>
  profile: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#profile">profile</a>;
  <span class="vael-tok-cmt">/** Stop a CPU profile. @since Unreleased */</span>
  profileEnd: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#profileend">profileEnd</a>;
  <span class="vael-tok-cmt">/** Record a timestamp mark. @since Unreleased */</span>
  timeStamp: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#timestamp">timeStamp</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing the `node:console` API.
