---
title: "node:async_hooks"
description: "Node-compatible async context propagation (`AsyncLocalStorage`, `AsyncResource`, `executionAsyncId`, `triggerAsyncId`) (`node:async_hooks`)."
---

Node-compatible async context propagation (`AsyncLocalStorage`, `AsyncResource`,
`executionAsyncId`, `triggerAsyncId`) (`node:async_hooks`).

Available in `vjs` and `vjs-lite` when Node compatibility is enabled.
On Lite, context propagation is supported through patched promise `.then()`,
timers, and explicit callback/resource wrappers; QuickJS does not expose the
continuation hook needed to guarantee propagation across native `async`/`await`.
`createHook()` validates callbacks but is a no-op observer on both engines.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:async_hooks"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { AsyncLocalStorage } from "node:async_hooks";

const storage = new AsyncLocalStorage<{ requestId: string }>();
storage.run({ requestId: "req-1" }, () => {
  // The store is restored for the continuation; this form works on both
  // V8 and Lite.
  Promise.resolve().then(() => {
    console.log(storage.getStore()?.requestId); // "req-1"
  });
});
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#executionasyncid"><div class="vael-api-toc-name"><code>executionAsyncId</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the unique numeric ID of the current async execution context.</div></a>
<a class="vael-api-toc-item" href="#triggerasyncid"><div class="vael-api-toc-name"><code>triggerAsyncId</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the async ID of the context that scheduled the current execution.</div></a>
<a class="vael-api-toc-item" href="#createhook"><div class="vael-api-toc-name"><code>createHook</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create an async hook. Lifecycle callbacks are validated and then no-ops.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#asynclocalstorage"><div class="vael-api-toc-name"><code>AsyncLocalStorage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronous context store preserving values across promises, timers, and async callbacks.</div></a>
<a class="vael-api-toc-item" href="#asyncresource"><div class="vael-api-toc-name"><code>AsyncResource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Explicit async resource wrapper used to preserve async context across custom queueing or callback boundaries.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#asynclocalstorageoptions"><div class="vael-api-toc-name"><code>AsyncLocalStorageOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new AsyncLocalStorage(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#asyncresourceoptions"><div class="vael-api-toc-name"><code>AsyncResourceOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new AsyncResource(type, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#hookcallbacks"><div class="vael-api-toc-name"><code>HookCallbacks</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Callbacks accepted by <code>createHook</code>.</div></a>
<a class="vael-api-toc-item" href="#asynchook"><div class="vael-api-toc-name"><code>AsyncHook</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Hook handle returned by <code>createHook</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:async_hooks</code> API.</div></a>
</div></div>
</div>

## Functions

### executionAsyncId

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> executionAsyncId(): <span class="vael-tok-kw">number</span>;</code></pre>

Return the unique numeric ID of the current async execution context.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Current execution async ID (<code>0</code> when outside an async scope).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { executionAsyncId } from "node:async_hooks";

console.log(executionAsyncId());
```

### triggerAsyncId

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> triggerAsyncId(): <span class="vael-tok-kw">number</span>;</code></pre>

Return the async ID of the context that scheduled the current execution.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Triggering async ID.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { triggerAsyncId } from "node:async_hooks";

Promise.resolve().then(() => {
  console.log("trigger:", triggerAsyncId());
});
```

### createHook

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createHook(callbacks: <a class="vael-type-link" href="#hookcallbacks">HookCallbacks</a>): <a class="vael-type-link" href="#asynchook">AsyncHook</a>;</code></pre>

Create an async hook. Lifecycle callbacks are validated and then no-ops.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callbacks</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hookcallbacks">HookCallbacks</a></code></td><td>Hook callbacks. Each present field must be a function.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#asynchook">AsyncHook</a></code> — Hook with <code>enable()</code> and <code>disable()</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createHook } from "node:async_hooks";

const hook = createHook({ init() {}, destroy() {} });
hook.enable().disable();
```

## Classes

### AsyncLocalStorage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> AsyncLocalStorage&lt;T = <span class="vael-tok-kw">unknown</span>&gt; {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#asynclocalstorageoptions">AsyncLocalStorageOptions</a>&lt;T&gt;);
  disable(): <span class="vael-tok-kw">void</span>;
  getStore(): T | <span class="vael-tok-kw">undefined</span>;
  run&lt;R, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[]&gt;(
      store: T,
      callback: (...args: TArgs) =&gt; R,
      ...args: TArgs
    ): R;
  exit&lt;R, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[]&gt;(callback: (...args: TArgs) =&gt; R, ...args: TArgs): R;
  enterWith(store: T): <span class="vael-tok-kw">void</span>;
  <span class="vael-tok-kw">static</span> bind&lt;Func <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>&gt;(fn: Func): Func;
  <span class="vael-tok-kw">static</span> snapshot(): &lt;R, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[]&gt;(
      fn: (...args: TArgs) =&gt; R,
      ...args: TArgs
    ) =&gt; R;
}</code></pre>

Asynchronous context store preserving values across promises, timers, and
async callbacks.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#asynclocalstorageoptions">AsyncLocalStorageOptions</a>&lt;T&gt;);</code></pre>

Construct a new `AsyncLocalStorage` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#asynclocalstorageoptions">AsyncLocalStorageOptions</a>&lt;T&gt;</code></td><td>Optional <code>defaultValue</code> and <code>name</code>.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncLocalStorage } from "node:async_hooks";

const als = new AsyncLocalStorage<{ userId: string }>({ name: "auth" });
console.log(als.name);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional diagnostic name configured for this instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### AsyncLocalStorage.disable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>disable(): <span class="vael-tok-kw">void</span>;</code></pre>

Disable this `AsyncLocalStorage` instance and clear its current store binding.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncLocalStorage } from "node:async_hooks";

const als = new AsyncLocalStorage<string>();
als.enterWith("active");
als.disable();
console.log(als.getStore()); // undefined
```

#### AsyncLocalStorage.getStore

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getStore(): T | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return the current store value, or `undefined` (or `defaultValue`) outside `run()` / `enterWith()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T | <span class="vael-tok-kw">undefined</span></code> — Current bound store value, or <code>undefined</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncLocalStorage } from "node:async_hooks";

const als = new AsyncLocalStorage<number>({ defaultValue: 0 });
console.log(als.getStore()); // 0
als.run(42, () => console.log(als.getStore())); // 42
```

#### AsyncLocalStorage.run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>run&lt;R, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[]&gt;(
  store: T,
  callback: (...args: TArgs) =&gt; R,
  ...args: TArgs
): R;</code></pre>

Run `callback` with `store` bound. On Lite, native `async`/`await`
continuation propagation is not guaranteed; use explicit bound callbacks
or promise `.then()`/supported timers for context-sensitive work.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>store</code></td><td><code class="vael-type-inline">T</code></td><td>Context store value.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(...args: TArgs) =&gt; R</code></td><td>Function to invoke inside the store context.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline">TArgs</code></td><td>Additional arguments forwarded to <code>callback</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">R</code> — Return value of <code>callback</code>.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { AsyncLocalStorage } from "node:async_hooks";

const als = new AsyncLocalStorage<{ traceId: string }>();
als.run({ traceId: "t-100" }, () => {
  Promise.resolve().then(() => {
    console.log(als.getStore()?.traceId); // "t-100"
  });
});
```

```ts
import { AsyncLocalStorage } from "node:async_hooks";

const als = new AsyncLocalStorage<{ traceId: string }>();
als.run({ traceId: "t-100" }, () => {
  const read = AsyncLocalStorage.bind(() => als.getStore()?.traceId);
  read();
});
```

```ts
import { AsyncLocalStorage } from "node:async_hooks";

const als = new AsyncLocalStorage<string>();
const total = als.run("ctx", (a: number, b: number) => a + b, 2, 3);
console.log(total); // 5
```

#### AsyncLocalStorage.exit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>exit&lt;R, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[]&gt;(callback: (...args: TArgs) =&gt; R, ...args: TArgs): R;</code></pre>

Run `callback` synchronously outside the store context established by `run()` / `enterWith()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(...args: TArgs) =&gt; R</code></td><td>Function to invoke without this store bound.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline">TArgs</code></td><td>Additional arguments forwarded to <code>callback</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">R</code> — Return value of <code>callback</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncLocalStorage } from "node:async_hooks";

const als = new AsyncLocalStorage<string>();
als.run("inside", () => {
  const outside = als.exit(() => als.getStore());
  console.log(outside); // undefined
});
```

#### AsyncLocalStorage.enterWith

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>enterWith(store: T): <span class="vael-tok-kw">void</span>;</code></pre>

Bind `store` into the remainder of the current synchronous execution turn.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>store</code></td><td><code class="vael-type-inline">T</code></td><td>Context store value.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncLocalStorage } from "node:async_hooks";

const als = new AsyncLocalStorage<{ role: string }>();
als.enterWith({ role: "admin" });
console.log(als.getStore()?.role);
```

#### AsyncLocalStorage.bind

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> bind&lt;Func <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>&gt;(fn: Func): Func;</code></pre>

Bind `fn` to the currently active `AsyncLocalStorage` execution context.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">Func</code></td><td>Function to wrap.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">Func</code> — Wrapped function preserving the captured context.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncLocalStorage } from "node:async_hooks";

const als = new AsyncLocalStorage<string>();
const bound = als.run("req-9", () => AsyncLocalStorage.bind(() => als.getStore()));
console.log(bound()); // "req-9"
```

#### AsyncLocalStorage.snapshot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> snapshot(): &lt;R, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[]&gt;(
  fn: (...args: TArgs) =&gt; R,
  ...args: TArgs
) =&gt; R;</code></pre>

Capture the current async context and return a runner that executes
callbacks inside that captured snapshot.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">&lt;R, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[]&gt;(
      fn: (...args: TArgs) =&gt; R,
      ...args: TArgs
    ) =&gt; R</code> — Snapshot runner <code>(fn, ...args) =&gt; result</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncLocalStorage } from "node:async_hooks";

const als = new AsyncLocalStorage<number>();
const runInSnapshot = als.run(7, () => AsyncLocalStorage.snapshot());
console.log(runInSnapshot(() => als.getStore())); // 7
```

### AsyncResource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> AsyncResource {
  <span class="vael-tok-kw">constructor</span>(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, triggerAsyncId?: <span class="vael-tok-kw">number</span> | <a class="vael-type-link" href="#asyncresourceoptions">AsyncResourceOptions</a>);
  <span class="vael-tok-kw">static</span> bind&lt;Func <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>, ThisArg = <span class="vael-tok-kw">unknown</span>&gt;(
      fn: Func,
      <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>,
      thisArg?: ThisArg,
    ): Func;
  bind&lt;Func <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>&gt;(fn: Func): Func;
  runInAsyncScope&lt;This, Result, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[]&gt;(
      fn: (<span class="vael-tok-kw">this</span>: This, ...args: TArgs) =&gt; Result,
      thisArg?: This,
      ...args: TArgs
    ): Result;
  emitDestroy(): <span class="vael-tok-kw">this</span>;
  asyncId(): <span class="vael-tok-kw">number</span>;
  triggerAsyncId(): <span class="vael-tok-kw">number</span>;
}</code></pre>

Explicit async resource wrapper used to preserve async context across
custom queueing or callback boundaries.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, triggerAsyncId?: <span class="vael-tok-kw">number</span> | <a class="vael-type-link" href="#asyncresourceoptions">AsyncResourceOptions</a>);</code></pre>

Construct an `AsyncResource`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Resource category label (for example <code>&quot;HTTPRequest&quot;</code>).</td></tr><tr><td><code>triggerAsyncId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <a class="vael-type-link" href="#asyncresourceoptions">AsyncResourceOptions</a></code></td><td>Optional triggering async ID or <code>AsyncResourceOptions</code>.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { AsyncResource } from "node:async_hooks";

const res = new AsyncResource("JobQueue");
console.log(res.asyncId());
```

```ts
import { AsyncResource, executionAsyncId } from "node:async_hooks";

const res = new AsyncResource("DBQuery", {
  triggerAsyncId: executionAsyncId(),
  requireManualDestroy: true,
});
res.emitDestroy();
```

<div class="vael-api-sublabel">Methods</div>

#### AsyncResource.bind

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> bind&lt;Func <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>, ThisArg = <span class="vael-tok-kw">unknown</span>&gt;(
  fn: Func,
  <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>,
  thisArg?: ThisArg,
): Func;</code></pre>

Bind `fn` to an anonymous or named `AsyncResource` captured at bind time.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">Func</code></td><td>Function to bind.</td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional resource type name.</td></tr><tr><td><code>thisArg</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">ThisArg</code></td><td>Optional <code>this</code> binding for <code>fn</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">Func</code> — Context-bound function wrapper.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncLocalStorage, AsyncResource } from "node:async_hooks";

const als = new AsyncLocalStorage<string>();
const wrapped = als.run("job-1", () => AsyncResource.bind(() => als.getStore(), "Timer"));
console.log(wrapped()); // "job-1"
```

#### AsyncResource.bind

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>bind&lt;Func <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>&gt;(fn: Func): Func;</code></pre>

Bind `fn` to this `AsyncResource`'s captured async execution context.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">Func</code></td><td>Function to bind.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">Func</code> — Context-bound function wrapper.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncLocalStorage, AsyncResource } from "node:async_hooks";

const als = new AsyncLocalStorage<string>();
const resource = als.run("req-42", () => new AsyncResource("CustomTask"));
const fn = resource.bind(() => als.getStore());
console.log(fn()); // "req-42"
```

#### AsyncResource.runInAsyncScope

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>runInAsyncScope&lt;This, Result, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[]&gt;(
  fn: (<span class="vael-tok-kw">this</span>: This, ...args: TArgs) =&gt; Result,
  thisArg?: This,
  ...args: TArgs
): Result;</code></pre>

Execute `fn` within the async context of this `AsyncResource`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">this</span>: This, ...args: TArgs) =&gt; Result</code></td><td>Function to execute.</td></tr><tr><td><code>thisArg</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">This</code></td><td>Optional <code>this</code> binding for <code>fn</code>.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline">TArgs</code></td><td>Positional arguments forwarded to <code>fn</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">Result</code> — Return value of <code>fn</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncLocalStorage, AsyncResource } from "node:async_hooks";

const als = new AsyncLocalStorage<string>();
const resource = als.run("ctx-a", () => new AsyncResource("Worker"));
const val = resource.runInAsyncScope((x: number) => `${als.getStore()}:${x}`, undefined, 5);
console.log(val); // "ctx-a:5"
```

#### AsyncResource.emitDestroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>emitDestroy(): <span class="vael-tok-kw">this</span>;</code></pre>

Explicitly signal that this async resource has been destroyed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncResource } from "node:async_hooks";

const resource = new AsyncResource("PoolItem", { requireManualDestroy: true });
resource.emitDestroy();
```

#### AsyncResource.asyncId

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>asyncId(): <span class="vael-tok-kw">number</span>;</code></pre>

Return the unique async ID assigned to this `AsyncResource`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Numeric async ID.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncResource } from "node:async_hooks";

const resource = new AsyncResource("Task");
console.log(resource.asyncId() > 0);
```

#### AsyncResource.triggerAsyncId

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>triggerAsyncId(): <span class="vael-tok-kw">number</span>;</code></pre>

Return the async ID of the context that triggered creation of this resource.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Triggering async ID.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncResource } from "node:async_hooks";

const resource = new AsyncResource("Task");
console.log(resource.triggerAsyncId());
```

## Interfaces

### AsyncLocalStorageOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AsyncLocalStorageOptions&lt;T = <span class="vael-tok-kw">unknown</span>&gt; {
  defaultValue?: T;
  name?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Options accepted by `new AsyncLocalStorage(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>defaultValue</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">T</code></td><td>Default value returned by <code>getStore()</code> when no store is active.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional diagnostic name for this <code>AsyncLocalStorage</code> instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AsyncResourceOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AsyncResourceOptions {
  triggerAsyncId?: <span class="vael-tok-kw">number</span>;
  requireManualDestroy?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `new AsyncResource(type, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>triggerAsyncId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Async execution ID of the triggering resource (default <code>executionAsyncId()</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>requireManualDestroy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Disable automatic destroy hook emission on GC when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### HookCallbacks

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> HookCallbacks {
  init?: (asyncId: <span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, triggerAsyncId: <span class="vael-tok-kw">number</span>, resource: object) =&gt; <span class="vael-tok-kw">void</span>;
  before?: (asyncId: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>;
  after?: (asyncId: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>;
  destroy?: (asyncId: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>;
  promiseResolve?: (asyncId: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

Callbacks accepted by `createHook`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>init</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(asyncId: <span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, triggerAsyncId: <span class="vael-tok-kw">number</span>, resource: object) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>before</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(asyncId: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>after</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(asyncId: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>destroy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(asyncId: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>promiseResolve</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(asyncId: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AsyncHook

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AsyncHook {
  enable(): <span class="vael-tok-kw">this</span>;
  disable(): <span class="vael-tok-kw">this</span>;
}</code></pre>

Hook handle returned by `createHook`.

<div class="vael-api-sublabel">Methods</div>

#### AsyncHook.enable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>enable(): <span class="vael-tok-kw">this</span>;</code></pre>

Enable the hook.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This hook, for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createHook } from "node:async_hooks";

const hook = createHook({ init() {} }).enable();
hook.disable();
```

#### AsyncHook.disable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>disable(): <span class="vael-tok-kw">this</span>;</code></pre>

Disable the hook.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This hook, for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createHook } from "node:async_hooks";

createHook({ destroy() {} }).enable().disable();
```

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** `AsyncLocalStorage` constructor. @since 0.0.0-alpha.2 */</span>
  AsyncLocalStorage: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#asynclocalstorage">AsyncLocalStorage</a>;
  <span class="vael-tok-cmt">/** `AsyncResource` constructor. @since 0.0.0-alpha.2 */</span>
  AsyncResource: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#asyncresource">AsyncResource</a>;
  <span class="vael-tok-cmt">/** Return current execution async ID. @since 0.0.0-alpha.2 */</span>
  executionAsyncId: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#executionasyncid">executionAsyncId</a>;
  <span class="vael-tok-cmt">/** Return triggering async ID. @since 0.0.0-alpha.2 */</span>
  triggerAsyncId: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#triggerasyncid">triggerAsyncId</a>;
  <span class="vael-tok-cmt">/** Create an async hook. */</span>
  createHook: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createhook">createHook</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing the `node:async_hooks` API.
