---
title: "node:process"
description: "Node-compatible process metadata, environment variables, working directory, and exit control."
---

Node-compatible process metadata, environment variables, working directory, and exit control.

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:process"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import process, { cwd, env, hrtime, platform } from "node:process";

const start = hrtime.bigint();
console.log(platform, cwd(), env.HOME ?? "");
const elapsedNs = hrtime.bigint() - start;
console.log(`Elapsed ns: ${elapsedNs}`);
process.exitCode = 0;
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#cwd"><div class="vael-api-toc-name"><code>cwd</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the current working directory.</div></a>
<a class="vael-api-toc-item" href="#chdir"><div class="vael-api-toc-name"><code>chdir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Change the current working directory to <code>directory</code>.</div></a>
<a class="vael-api-toc-item" href="#exit"><div class="vael-api-toc-name"><code>exit</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Terminate the process synchronously with <code>code</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#hrtime"><div class="vael-api-toc-name"><code>HrTime</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">High-resolution real-time clock helper (<code>process.hrtime</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#argv"><div class="vael-api-toc-name"><code>argv</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Command-line arguments passed to the runtime.</div></a>
<a class="vael-api-toc-item" href="#env"><div class="vael-api-toc-name"><code>env</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Live environment variable map.</div></a>
<a class="vael-api-toc-item" href="#exitcode"><div class="vael-api-toc-name"><code>exitCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Exit code to use when the process exits normally.</div></a>
<a class="vael-api-toc-item" href="#platform"><div class="vael-api-toc-name"><code>platform</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Operating system platform identifier (such as <code>&quot;linux&quot;</code>, <code>&quot;darwin&quot;</code>, or <code>&quot;win32&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#arch"><div class="vael-api-toc-name"><code>arch</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">CPU architecture identifier (such as <code>&quot;x64&quot;</code> or <code>&quot;arm64&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#pid"><div class="vael-api-toc-name"><code>pid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Current process ID.</div></a>
<a class="vael-api-toc-item" href="#version"><div class="vael-api-toc-name"><code>version</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Runtime Node-compatibility version string (for example <code>&quot;v22.0.0&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#versions"><div class="vael-api-toc-name"><code>versions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Runtime component version map (includes <code>node</code> and engine keys such as <code>vjs</code>/<code>v8</code> or <code>vaeljs</code>/<code>quickjs</code>).</div></a>
<a class="vael-api-toc-item" href="#hrtime-1"><div class="vael-api-toc-name"><code>hrtime</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">High-resolution timer function with <code>.bigint()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:process</code> API.</div></a>
</div></div>
</div>

## Functions

### cwd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cwd(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the current working directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Current working directory path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code = &quot;EIO&quot;</code> or <code>&quot;EINVAL&quot;</code> if the working directory cannot be queried or is not valid UTF-8.</li></ul></div>

```ts
import { cwd } from "node:process";

console.log(cwd());
```

### chdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> chdir(directory: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Change the current working directory to `directory`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>directory</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target directory path.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>directory</code> is not a string.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;ENOTDIR&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

### exit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exit(code?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">never</span>;</code></pre>

Terminate the process synchronously with `code`.

Uses `process.exitCode` (default `0`) when `code` is `undefined`. Never returns.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional integer exit status code.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>code</code> is provided and is not a finite number.</li></ul></div>

```ts
import { exit } from "node:process";

exit(0);
```

## Interfaces

### HrTime

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> HrTime {
  (time?: [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>]): [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>];
  <span class="vael-tok-kw">bigint</span>(): <span class="vael-tok-kw">bigint</span>;
}</code></pre>

High-resolution real-time clock helper (`process.hrtime`).

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(time?: [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>]): [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>];</code></pre>

Return `[seconds, nanoseconds]` tuple relative to an arbitrary time or `time`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>time</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">[<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>]</code></td><td>Optional previous <code>[seconds, nanoseconds]</code> tuple to compute a diff against.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>]</code> — Two-element <code>[seconds, nanoseconds]</code> tuple.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>time</code> is supplied and is not a two-element <code>[number, number]</code> array.</li></ul></div>

```ts
import { hrtime } from "node:process";

const start = hrtime();
const diff = hrtime(start);
console.log(diff[0], diff[1]);
```

<div class="vael-api-sublabel">Methods</div>

#### HrTime.bigint

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">bigint</span>(): <span class="vael-tok-kw">bigint</span>;</code></pre>

Return current high-resolution time in nanoseconds as a `bigint`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code> — Monotonic clock reading in nanoseconds.</div></div>

```ts
import { hrtime } from "node:process";

const t0 = hrtime.bigint();
const t1 = hrtime.bigint();
console.log(t1 - t0);
```

## Constants

### argv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> argv: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Command-line arguments passed to the runtime.

### env

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> env: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;;</code></pre>

Live environment variable map.

Supports reading, setting (values are coerced to strings), checking with
`in`, enumerating keys, and deleting entries within the runtime context.

### exitCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">let</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">let</span> exitCode: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Exit code to use when the process exits normally.

Setting a non-finite number throws a `TypeError`.

### platform

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> platform: <span class="vael-tok-kw">string</span>;</code></pre>

Operating system platform identifier (such as `"linux"`, `"darwin"`, or `"win32"`).

### arch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> arch: <span class="vael-tok-kw">string</span>;</code></pre>

CPU architecture identifier (such as `"x64"` or `"arm64"`).

### pid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> pid: <span class="vael-tok-kw">number</span>;</code></pre>

Current process ID.

### version

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> version: <span class="vael-tok-kw">string</span>;</code></pre>

Runtime Node-compatibility version string (for example `"v22.0.0"`).

### versions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> versions: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;</code></pre>

Runtime component version map (includes `node` and engine keys such as `vjs`/`v8` or `vaeljs`/`quickjs`).

### hrtime

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> hrtime: <a class="vael-type-link" href="#hrtime">HrTime</a>;</code></pre>

High-resolution timer function with `.bigint()`.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Command-line arguments passed to the runtime. @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> argv: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#argv">argv</a>;
  <span class="vael-tok-cmt">/** Return the current working directory. @since 0.0.0-alpha.0 */</span>
  cwd: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#cwd">cwd</a>;
  <span class="vael-tok-cmt">/** Change the current working directory. @since 0.0.0-alpha.0 */</span>
  chdir: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#chdir">chdir</a>;
  <span class="vael-tok-cmt">/** Live environment variable map. @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> env: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#env">env</a>;
  <span class="vael-tok-cmt">/** Terminate the process synchronously. @since 0.0.0-alpha.0 */</span>
  exit: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#exit">exit</a>;
  <span class="vael-tok-cmt">/** Exit code used when the process exits normally. @since 0.0.0-alpha.0 */</span>
  exitCode: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-cmt">/** Operating system platform identifier. @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> platform: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#platform">platform</a>;
  <span class="vael-tok-cmt">/** CPU architecture identifier. @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> arch: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#arch">arch</a>;
  <span class="vael-tok-cmt">/** Current process ID. @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> pid: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#pid">pid</a>;
  <span class="vael-tok-cmt">/** Runtime Node-compatibility version string. @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> version: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#version">version</a>;
  <span class="vael-tok-cmt">/** Runtime component version map. @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> versions: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#versions">versions</a>;
  <span class="vael-tok-cmt">/** High-resolution timer function with `.bigint()`. @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> hrtime: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#hrtime-1">hrtime</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing the `node:process` API.
