---
title: "node:timers"
description: "Node-compatible callback and promise timer utilities (`node:timers`)."
---

Node-compatible callback and promise timer utilities (`node:timers`).

Available in `vjs` and native `vjs-lite` builds with `timers` (not
available on `wasm32`). Enabled by default unless `--no-node-compat` is
passed. Never installed on `globalThis` — import explicitly from
`"node:timers"`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:timers"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default in <code>vjs</code> and native <code>vjs-lite</code> with <code>timers</code>; not available on <code>wasm32</code>; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { setTimeout, clearTimeout } from "node:timers";

const handle = setTimeout(() => {
  console.log("fired");
}, 10);
clearTimeout(handle);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#settimeout"><div class="vael-api-toc-name"><code>setTimeout</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Schedule one-time execution of <code>callback</code> after <code>delay</code> milliseconds.</div></a>
<a class="vael-api-toc-item" href="#cleartimeout"><div class="vael-api-toc-name"><code>clearTimeout</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Cancel a <code>Timeout</code> scheduled by <code>setTimeout</code>.</div></a>
<a class="vael-api-toc-item" href="#setinterval"><div class="vael-api-toc-name"><code>setInterval</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Schedule repeated execution of <code>callback</code> every <code>delay</code> milliseconds.</div></a>
<a class="vael-api-toc-item" href="#clearinterval"><div class="vael-api-toc-name"><code>clearInterval</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Cancel a repeating <code>Timeout</code> scheduled by <code>setInterval</code>.</div></a>
<a class="vael-api-toc-item" href="#setimmediate"><div class="vael-api-toc-name"><code>setImmediate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Schedule immediate execution of <code>callback</code> after the current I/O turn.</div></a>
<a class="vael-api-toc-item" href="#clearimmediate"><div class="vael-api-toc-name"><code>clearImmediate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Cancel an <code>Immediate</code> scheduled by <code>setImmediate</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#abortsignallike"><div class="vael-api-toc-name"><code>AbortSignalLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Minimal abort-signal contract accepted by <code>timers.promises</code> helpers.</div></a>
<a class="vael-api-toc-item" href="#timeroptions"><div class="vael-api-toc-name"><code>TimerOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by promise-based timer functions.</div></a>
<a class="vael-api-toc-item" href="#timeout"><div class="vael-api-toc-name"><code>Timeout</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Timer handle returned by <code>setTimeout</code> and <code>setInterval</code>.</div></a>
<a class="vael-api-toc-item" href="#immediate"><div class="vael-api-toc-name"><code>Immediate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Handle returned by <code>setImmediate</code>.</div></a>
<a class="vael-api-toc-item" href="#timersscheduler"><div class="vael-api-toc-name"><code>TimersScheduler</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Scheduler utilities exposed on <code>timers.promises.scheduler</code>.</div></a>
<a class="vael-api-toc-item" href="#timerspromises"><div class="vael-api-toc-name"><code>TimersPromises</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Promise-based timer API exposed as <code>timers.promises</code> (<code>node:timers/promises</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#promises"><div class="vael-api-toc-name"><code>promises</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Promise-based timer API (<code>node:timers/promises</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing all <code>node:timers</code> helpers and <code>promises</code>.</div></a>
</div></div>
</div>

## Functions

### setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setTimeout&lt;TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[]&gt;(
  callback: (...args: TArgs) =&gt; <span class="vael-tok-kw">void</span>,
  delay?: <span class="vael-tok-kw">number</span>,
  ...args: TArgs
): <a class="vael-type-link" href="#timeout">Timeout</a>;</code></pre>

Schedule one-time execution of `callback` after `delay` milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(...args: TArgs) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Function invoked when the timer expires.</td></tr><tr><td><code>delay</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Delay in milliseconds (default <code>1</code>).</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline">TArgs</code></td><td>Additional arguments forwarded to <code>callback</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#timeout">Timeout</a></code> — <code>Timeout</code> handle for cancellation or ref management.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { setTimeout } from "node:timers";

setTimeout(() => {
  console.log("timeout fired");
}, 20);
```

```ts
import { setTimeout } from "node:timers";

setTimeout((a: string, b: number) => {
  console.log(a, b);
}, 10, "count", 2);
```

### clearTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> clearTimeout(id: <a class="vael-type-link" href="#timeout">Timeout</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Cancel a `Timeout` scheduled by `setTimeout`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>id</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timeout">Timeout</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td><code>Timeout</code> handle or numeric timer ID to cancel.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setTimeout, clearTimeout } from "node:timers";

const id = setTimeout(() => console.log("never"), 1000);
clearTimeout(id);
```

### setInterval

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setInterval&lt;TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[]&gt;(
  callback: (...args: TArgs) =&gt; <span class="vael-tok-kw">void</span>,
  delay?: <span class="vael-tok-kw">number</span>,
  ...args: TArgs
): <a class="vael-type-link" href="#timeout">Timeout</a>;</code></pre>

Schedule repeated execution of `callback` every `delay` milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(...args: TArgs) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Function invoked on each interval tick.</td></tr><tr><td><code>delay</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Interval duration in milliseconds (default <code>1</code>).</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline">TArgs</code></td><td>Additional arguments forwarded to <code>callback</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#timeout">Timeout</a></code> — <code>Timeout</code> handle for cancellation or ref management.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { setInterval, clearInterval } from "node:timers";

const id = setInterval(() => {
  clearInterval(id);
}, 10);
```

```ts
import { setInterval, clearInterval } from "node:timers";

const id = setInterval((msg: string) => {
  console.log(msg);
  clearInterval(id);
}, 10, "tick");
```

### clearInterval

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> clearInterval(id: <a class="vael-type-link" href="#timeout">Timeout</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Cancel a repeating `Timeout` scheduled by `setInterval`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>id</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timeout">Timeout</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td><code>Timeout</code> handle or numeric timer ID to cancel.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setInterval, clearInterval } from "node:timers";

const id = setInterval(() => {}, 50);
clearInterval(id);
```

### setImmediate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setImmediate&lt;TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[]&gt;(
  callback: (...args: TArgs) =&gt; <span class="vael-tok-kw">void</span>,
  ...args: TArgs
): <a class="vael-type-link" href="#immediate">Immediate</a>;</code></pre>

Schedule immediate execution of `callback` after the current I/O turn.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(...args: TArgs) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Function invoked on the immediate turn.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline">TArgs</code></td><td>Additional arguments forwarded to <code>callback</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#immediate">Immediate</a></code> — <code>Immediate</code> handle for cancellation or ref management.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setImmediate } from "node:timers";

setImmediate((tag: string) => {
  console.log(tag);
}, "next-turn");
```

### clearImmediate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> clearImmediate(id: <a class="vael-type-link" href="#immediate">Immediate</a> | <span class="vael-tok-kw">undefined</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Cancel an `Immediate` scheduled by `setImmediate`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>id</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#immediate">Immediate</a> | <span class="vael-tok-kw">undefined</span></code></td><td><code>Immediate</code> handle to cancel.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setImmediate, clearImmediate } from "node:timers";

const imm = setImmediate(() => console.log("never"));
clearImmediate(imm);
```

## Interfaces

### AbortSignalLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AbortSignalLike {
  <span class="vael-tok-kw">readonly</span> aborted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> reason?: <span class="vael-tok-kw">unknown</span>;
  addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>, options?: { once?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;
  removeEventListener?(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Minimal abort-signal contract accepted by `timers.promises` helpers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>aborted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the signal has already been aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional abort reason value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### AbortSignalLike.addEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>, options?: { once?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;</code></pre>

Register an `"abort"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event type (<code>&quot;abort&quot;</code>).</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked on abort.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ once?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional listener options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { AbortSignalLike } from "node:timers";

const ac = new AbortController();
const signal: AbortSignalLike = ac.signal;
signal.addEventListener("abort", () => console.log("aborted"), { once: true });
```

#### AbortSignalLike.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>removeEventListener?(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Unregister an `"abort"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event type (<code>&quot;abort&quot;</code>).</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { AbortSignalLike } from "node:timers";

const ac = new AbortController();
const signal: AbortSignalLike = ac.signal;
const onAbort = () => console.log("aborted");
signal.addEventListener("abort", onAbort);
signal.removeEventListener?.("abort", onAbort);
```

### TimerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TimerOptions {
  signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
  ref?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by promise-based timer functions.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Abort signal used to cancel the pending timer.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ref</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Keep the event loop active while the timer is pending (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### Timeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Timeout {
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
  hasRef(): <span class="vael-tok-kw">boolean</span>;
  refresh(): <span class="vael-tok-kw">this</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Timer handle returned by `setTimeout` and `setInterval`.

<div class="vael-api-sublabel">Methods</div>

#### Timeout.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Keep the event loop active while this timer remains scheduled.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setTimeout } from "node:timers";

const timer = setTimeout(() => {}, 100).unref();
timer.ref();
```

#### Timeout.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Allow the event loop to exit if this timer is the only pending work.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setInterval } from "node:timers";

const timer = setInterval(() => {}, 1000);
timer.unref();
```

#### Timeout.hasRef

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>hasRef(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if this timer currently keeps the event loop alive.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if ref'd, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setTimeout, clearTimeout } from "node:timers";

const timer = setTimeout(() => {}, 100);
console.log(timer.hasRef()); // true
clearTimeout(timer);
```

#### Timeout.refresh

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>refresh(): <span class="vael-tok-kw">this</span>;</code></pre>

Reset the timer's start time to now and reschedule it with the original delay.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setTimeout, clearTimeout } from "node:timers";

const timer = setTimeout(() => console.log("done"), 50);
timer.refresh();
clearTimeout(timer);
```

#### Timeout.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Cancel the timer when disposed via `using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setTimeout } from "node:timers";

{
  using _timer = setTimeout(() => console.log("never"), 5000);
}
```

### Immediate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Immediate {
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
  hasRef(): <span class="vael-tok-kw">boolean</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Handle returned by `setImmediate`.

<div class="vael-api-sublabel">Methods</div>

#### Immediate.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Keep the event loop active while this immediate remains scheduled.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setImmediate } from "node:timers";

const imm = setImmediate(() => {}).unref();
imm.ref();
```

#### Immediate.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Allow the event loop to exit if this immediate is the only pending work.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setImmediate } from "node:timers";

const imm = setImmediate(() => {});
imm.unref();
```

#### Immediate.hasRef

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>hasRef(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if this immediate currently keeps the event loop alive.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if ref'd, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setImmediate, clearImmediate } from "node:timers";

const imm = setImmediate(() => {});
console.log(imm.hasRef()); // true
clearImmediate(imm);
```

#### Immediate.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Cancel the immediate when disposed via `using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setImmediate } from "node:timers";

{
  using _imm = setImmediate(() => console.log("cancelled"));
}
```

### TimersScheduler

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TimersScheduler {
  wait(delay?: <span class="vael-tok-kw">number</span>, options?: { signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  yield(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Scheduler utilities exposed on `timers.promises.scheduler`.

<div class="vael-api-sublabel">Methods</div>

#### TimersScheduler.wait

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>wait(delay?: <span class="vael-tok-kw">number</span>, options?: { signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Resolve after `delay` milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>delay</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Wait duration in milliseconds (default <code>0</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a> }</code></td><td>Optional abort signal configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving after <code>delay</code> ms.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:timers";

await promises.scheduler.wait(25);
```

#### TimersScheduler.yield

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>yield(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Yield control to the event loop and resolve on a subsequent turn.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving after yielding.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:timers";

await promises.scheduler.yield();
```

### TimersPromises

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TimersPromises {
  setTimeout&lt;T = <span class="vael-tok-kw">void</span>&gt;(delay?: <span class="vael-tok-kw">number</span>, value?: T, options?: <a class="vael-type-link" href="#timeroptions">TimerOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  setInterval&lt;T = <span class="vael-tok-kw">void</span>&gt;(
      delay?: <span class="vael-tok-kw">number</span>,
      value?: T,
      options?: <a class="vael-type-link" href="#timeroptions">TimerOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;T&gt;;
  setImmediate&lt;T = <span class="vael-tok-kw">void</span>&gt;(value?: T, options?: <a class="vael-type-link" href="#timeroptions">TimerOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  <span class="vael-tok-kw">readonly</span> scheduler: <a class="vael-type-link" href="#timersscheduler">TimersScheduler</a>;
}</code></pre>

Promise-based timer API exposed as `timers.promises` (`node:timers/promises`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>scheduler</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timersscheduler">TimersScheduler</a></code></td><td>Event-loop scheduling helpers (<code>wait</code>, <code>yield</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### TimersPromises.setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setTimeout&lt;T = <span class="vael-tok-kw">void</span>&gt;(delay?: <span class="vael-tok-kw">number</span>, value?: T, options?: <a class="vael-type-link" href="#timeroptions">TimerOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Return a `Promise` that fulfills with `value` after `delay` milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>delay</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Delay in milliseconds (default <code>1</code>).</td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">T</code></td><td>Optional fulfillment value.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timeroptions">TimerOptions</a></code></td><td>Optional abort signal and ref settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving to <code>value</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:timers";

const res = await promises.setTimeout(10, "ok");
console.log(res); // "ok"
```

#### TimersPromises.setInterval

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setInterval&lt;T = <span class="vael-tok-kw">void</span>&gt;(
  delay?: <span class="vael-tok-kw">number</span>,
  value?: T,
  options?: <a class="vael-type-link" href="#timeroptions">TimerOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;T&gt;;</code></pre>

Return an async iterator yielding `value` every `delay` milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>delay</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Interval duration in milliseconds (default <code>1</code>).</td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">T</code></td><td>Optional yielded value.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timeroptions">TimerOptions</a></code></td><td>Optional abort signal and ref settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;T&gt;</code> — Async iterator yielding <code>value</code> on each tick.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:timers";

const ac = new AbortController();
for await (const tick of promises.setInterval(10, "tick", { signal: ac.signal })) {
  console.log(tick);
  ac.abort();
}
```

#### TimersPromises.setImmediate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setImmediate&lt;T = <span class="vael-tok-kw">void</span>&gt;(value?: T, options?: <a class="vael-type-link" href="#timeroptions">TimerOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Return a `Promise` that fulfills with `value` after the current I/O turn.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">T</code></td><td>Optional fulfillment value.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timeroptions">TimerOptions</a></code></td><td>Optional abort signal and ref settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving to <code>value</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:timers";

const val = await promises.setImmediate("ready");
console.log(val); // "ready"
```

## Constants

### promises

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> promises: <a class="vael-type-link" href="#timerspromises">TimersPromises</a>;</code></pre>

Promise-based timer API (`node:timers/promises`).

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Schedule a one-time timer. @since 0.0.0-alpha.2 */</span>
  setTimeout: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#settimeout">setTimeout</a>;
  <span class="vael-tok-cmt">/** Cancel a one-time timer. @since 0.0.0-alpha.2 */</span>
  clearTimeout: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#cleartimeout">clearTimeout</a>;
  <span class="vael-tok-cmt">/** Schedule a repeating interval timer. @since 0.0.0-alpha.2 */</span>
  setInterval: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setinterval">setInterval</a>;
  <span class="vael-tok-cmt">/** Cancel a repeating interval timer. @since 0.0.0-alpha.2 */</span>
  clearInterval: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#clearinterval">clearInterval</a>;
  <span class="vael-tok-cmt">/** Schedule an immediate callback. @since 0.0.0-alpha.2 */</span>
  setImmediate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setimmediate">setImmediate</a>;
  <span class="vael-tok-cmt">/** Cancel an immediate callback. @since 0.0.0-alpha.2 */</span>
  clearImmediate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#clearimmediate">clearImmediate</a>;
  <span class="vael-tok-cmt">/** Promise-based timer API (`node:timers/promises`). @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> promises: <a class="vael-type-link" href="#timerspromises">TimersPromises</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing all `node:timers` helpers and `promises`.
