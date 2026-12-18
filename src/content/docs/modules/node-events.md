---
title: "node:events"
description: "Node-compatible event emitter, async event helpers, and abort listener utilities."
---

Node-compatible event emitter, async event helpers, and abort listener utilities.

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:events"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import EventEmitter, { once } from "node:events";

const emitter = new EventEmitter();
emitter.on("data", (msg: string) => console.log(msg));
emitter.emit("data", "hello vaeljs");
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#once"><div class="vael-api-toc-name"><code>once</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a <code>Promise</code> that fulfills with event arguments when <code>emitter</code> emits <code>name</code>, or rejects on <code>&quot;error&quot;</code> or <code>options.signal</code> abort.</div></a>
<a class="vael-api-toc-item" href="#on"><div class="vael-api-toc-name"><code>on</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return an <code>AsyncIterableIterator</code> that iterates over <code>name</code> events emitted by <code>emitter</code>.</div></a>
<a class="vael-api-toc-item" href="#geteventlisteners"><div class="vael-api-toc-name"><code>getEventListeners</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return a copy of the array of listeners for <code>name</code> on <code>emitter</code>.</div></a>
<a class="vael-api-toc-item" href="#setmaxlisteners"><div class="vael-api-toc-name"><code>setMaxListeners</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Set the maximum listener limit globally (<code>n</code> with no targets) or on <code>eventTargets</code>.</div></a>
<a class="vael-api-toc-item" href="#addabortlistener"><div class="vael-api-toc-name"><code>addAbortListener</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Attach an abort listener to <code>signal</code> and return a disposable that removes it.</div></a>
<a class="vael-api-toc-item" href="#listenercount"><div class="vael-api-toc-name"><code>listenerCount</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the number of listeners listening for <code>eventName</code> on <code>emitter</code>.</div></a>
<a class="vael-api-toc-item" href="#getmaxlisteners"><div class="vael-api-toc-name"><code>getMaxListeners</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the maximum listener limit for <code>emitterOrTarget</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#eventemitter"><div class="vael-api-toc-name"><code>EventEmitter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Node-compatible synchronous and async event emitter class.</div></a>
<a class="vael-api-toc-item" href="#eventemitterasyncresource"><div class="vael-api-toc-name"><code>EventEmitterAsyncResource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc"><code>EventEmitter</code> tied to an <code>AsyncResource</code> for async-context propagation.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#eventemitteroptions"><div class="vael-api-toc-name"><code>EventEmitterOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new EventEmitter(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#abortsignallike"><div class="vael-api-toc-name"><code>AbortSignalLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Minimal abort-signal contract accepted by <code>once</code>, <code>on</code>, and <code>addAbortListener</code>.</div></a>
<a class="vael-api-toc-item" href="#eventtargetlike"><div class="vael-api-toc-name"><code>EventTargetLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Minimal DOM-style <code>EventTarget</code> contract accepted by static <code>events</code> helpers.</div></a>
<a class="vael-api-toc-item" href="#staticeventemitteroptions"><div class="vael-api-toc-name"><code>StaticEventEmitterOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>once()</code> and <code>on()</code>.</div></a>
<a class="vael-api-toc-item" href="#abortlistenerdisposable"><div class="vael-api-toc-name"><code>AbortListenerDisposable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Disposable handle returned by <code>addAbortListener()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#eventname"><div class="vael-api-toc-name"><code>EventName</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Event name key accepted by <code>EventEmitter</code> methods.</div></a>
<a class="vael-api-toc-item" href="#eventlistener"><div class="vael-api-toc-name"><code>EventListener</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Listener callback registered on an <code>EventEmitter</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#defaultmaxlisteners"><div class="vael-api-toc-name"><code>defaultMaxListeners</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default maximum number of listeners per event before a warning is emitted.</div></a>
<a class="vael-api-toc-item" href="#errormonitor"><div class="vael-api-toc-name"><code>errorMonitor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Symbol used to attach a non-consuming error monitor listener on an <code>EventEmitter</code>.</div></a>
<a class="vael-api-toc-item" href="#capturerejectionsymbol"><div class="vael-api-toc-name"><code>captureRejectionSymbol</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Symbol method key invoked when <code>captureRejections</code> catches a rejected listener promise.</div></a>
<a class="vael-api-toc-item" href="#capturerejections"><div class="vael-api-toc-name"><code>captureRejections</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Global default <code>captureRejections</code> setting for newly created <code>EventEmitter</code> instances.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export: the <code>EventEmitter</code> class with all static <code>node:events</code> helpers attached.</div></a>
</div></div>
</div>

## Functions

### once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> once(
  emitter: <a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>,
  name: <a class="vael-type-link" href="#eventname">EventName</a>,
  options?: <a class="vael-type-link" href="#staticeventemitteroptions">StaticEventEmitterOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">any</span>[]&gt;;</code></pre>

Create a `Promise` that fulfills with event arguments when `emitter` emits `name`,
or rejects on `"error"` or `options.signal` abort.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>emitter</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a></code></td><td>Emitter or event target to observe.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to wait for.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#staticeventemitteroptions">StaticEventEmitterOptions</a></code></td><td>Optional abort signal configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">any</span>[]&gt;</code> — Promise resolving with the emitted event arguments array.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>emitter</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter, once } from "node:events";

const ee = new EventEmitter();
queueMicrotask(() => ee.emit("done", 42));
const [value] = await once(ee, "done");
console.log(value); // 42
```

### on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> on(
  emitter: <a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>,
  name: <a class="vael-type-link" href="#eventname">EventName</a>,
  options?: <a class="vael-type-link" href="#staticeventemitteroptions">StaticEventEmitterOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>[]&gt;;</code></pre>

Return an `AsyncIterableIterator` that iterates over `name` events emitted by `emitter`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>emitter</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a></code></td><td>Emitter or event target to observe.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to stream.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#staticeventemitteroptions">StaticEventEmitterOptions</a></code></td><td>Optional abort signal configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>[]&gt;</code> — Async iterator yielding event argument arrays.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>emitter</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter, on } from "node:events";

const ee = new EventEmitter();
const ac = new AbortController();
queueMicrotask(() => {
  ee.emit("item", "a");
  ac.abort();
});
for await (const [item] of on(ee, "item", { signal: ac.signal })) {
  console.log(item);
}
```

### getEventListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getEventListeners(
  emitter: <a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>,
  name: <a class="vael-type-link" href="#eventname">EventName</a>,
): <a class="vael-type-link" href="#eventlistener">EventListener</a>[];</code></pre>

Return a copy of the array of listeners for `name` on `emitter`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>emitter</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a></code></td><td>Emitter or event target to inspect.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to query.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#eventlistener">EventListener</a>[]</code> — Array of registered listener functions.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter, getEventListeners } from "node:events";

const ee = new EventEmitter();
ee.on("log", () => {});
console.log(getEventListeners(ee, "log").length); // 1
```

### setMaxListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setMaxListeners(
  n?: <span class="vael-tok-kw">number</span>,
  ...eventTargets: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>&gt;
): <span class="vael-tok-kw">void</span>;</code></pre>

Set the maximum listener limit globally (`n` with no targets) or on `eventTargets`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum listener limit (default <code>defaultMaxListeners</code>).</td></tr><tr><td><code>...eventTargets</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>&gt;</code></td><td>Optional <code>EventEmitter</code> or <code>EventTargetLike</code> instances.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>n</code> is not a number; {RangeError} when negative or <code>NaN</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter, setMaxListeners } from "node:events";

const ee = new EventEmitter();
setMaxListeners(25, ee);
console.log(ee.getMaxListeners()); // 25
```

### addAbortListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> addAbortListener(
  signal: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>,
  resource: (event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#abortlistenerdisposable">AbortListenerDisposable</a>;</code></pre>

Attach an abort listener to `signal` and return a disposable that removes it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Abort signal to observe.</td></tr><tr><td><code>resource</code></td><td><code class="vael-type-inline">(event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked when <code>signal</code> aborts.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#abortlistenerdisposable">AbortListenerDisposable</a></code> — Disposable handle removing the listener on <code>[Symbol.dispose]()</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>signal</code> or <code>resource</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { addAbortListener } from "node:events";

const ac = new AbortController();
const d = addAbortListener(ac.signal, () => console.log("aborted"));
ac.abort();
d[Symbol.dispose]();
```

### listenerCount

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listenerCount(emitter: <a class="vael-type-link" href="#eventemitter">EventEmitter</a>, eventName: <a class="vael-type-link" href="#eventname">EventName</a>): <span class="vael-tok-kw">number</span>;</code></pre>

Return the number of listeners listening for `eventName` on `emitter`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>emitter</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventemitter">EventEmitter</a></code></td><td>Emitter instance to inspect.</td></tr><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to count.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of registered listeners.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter, listenerCount } from "node:events";

const ee = new EventEmitter();
ee.on("data", () => {});
console.log(listenerCount(ee, "data")); // 1
```

### getMaxListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getMaxListeners(emitterOrTarget: <a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>): <span class="vael-tok-kw">number</span>;</code></pre>

Return the maximum listener limit for `emitterOrTarget`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>emitterOrTarget</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a></code></td><td>Emitter or event target to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Maximum listener count.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when the target is neither an emitter nor an event target.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter, getMaxListeners } from "node:events";

const ee = new EventEmitter().setMaxListeners(25);
console.log(getMaxListeners(ee)); // 25
```

## Classes

### EventEmitter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> EventEmitter {
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> EventEmitter: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#eventemitter">EventEmitter</a>;
  <span class="vael-tok-kw">static</span> defaultMaxListeners: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> errorMonitor: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#errormonitor">errorMonitor</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> captureRejectionSymbol: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#capturerejectionsymbol">captureRejectionSymbol</a>;
  <span class="vael-tok-kw">static</span> captureRejections: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">static</span> once(
      emitter: <a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>,
      name: <a class="vael-type-link" href="#eventname">EventName</a>,
      options?: <a class="vael-type-link" href="#staticeventemitteroptions">StaticEventEmitterOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">any</span>[]&gt;;
  <span class="vael-tok-kw">static</span> on(
      emitter: <a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>,
      name: <a class="vael-type-link" href="#eventname">EventName</a>,
      options?: <a class="vael-type-link" href="#staticeventemitteroptions">StaticEventEmitterOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>[]&gt;;
  <span class="vael-tok-kw">static</span> getEventListeners(
      emitter: <a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>,
      name: <a class="vael-type-link" href="#eventname">EventName</a>,
    ): <a class="vael-type-link" href="#eventlistener">EventListener</a>[];
  <span class="vael-tok-kw">static</span> setMaxListeners(
      n?: <span class="vael-tok-kw">number</span>,
      ...eventTargets: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>&gt;
    ): <span class="vael-tok-kw">void</span>;
  <span class="vael-tok-kw">static</span> addAbortListener(
      signal: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>,
      resource: (event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ): <a class="vael-type-link" href="#abortlistenerdisposable">AbortListenerDisposable</a>;
  <span class="vael-tok-kw">static</span> listenerCount(emitter: <a class="vael-type-link" href="#eventemitter">EventEmitter</a>, eventName: <a class="vael-type-link" href="#eventname">EventName</a>): <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">static</span> getMaxListeners(emitterOrTarget: <a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>): <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">static</span> init(options?: <a class="vael-type-link" href="#eventemitteroptions">EventEmitterOptions</a>): <span class="vael-tok-kw">void</span>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> usingDomains: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> EventEmitterAsyncResource: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#eventemitterasyncresource">EventEmitterAsyncResource</a>;
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#eventemitteroptions">EventEmitterOptions</a>);
  addListener(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">this</span>;
  on(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">this</span>;
  once(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">this</span>;
  removeListener(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">this</span>;
  off(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">this</span>;
  removeAllListeners(eventName?: <a class="vael-type-link" href="#eventname">EventName</a>): <span class="vael-tok-kw">this</span>;
  setMaxListeners(n: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;
  getMaxListeners(): <span class="vael-tok-kw">number</span>;
  listeners(eventName: <a class="vael-type-link" href="#eventname">EventName</a>): <a class="vael-type-link" href="#eventlistener">EventListener</a>[];
  rawListeners(eventName: <a class="vael-type-link" href="#eventname">EventName</a>): <a class="vael-type-link" href="#eventlistener">EventListener</a>[];
  emit(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
  listenerCount(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener?: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">number</span>;
  prependListener(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">this</span>;
  prependOnceListener(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">this</span>;
  eventNames(): <a class="vael-type-link" href="#eventname">EventName</a>[];
}</code></pre>

Node-compatible synchronous and async event emitter class.

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const bus = new EventEmitter();
bus.once("ready", () => console.log("ready"));
bus.emit("ready");
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#eventemitteroptions">EventEmitterOptions</a>);</code></pre>

Construct a new `EventEmitter`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventemitteroptions">EventEmitterOptions</a></code></td><td>Optional emitter configuration.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter({ captureRejections: true });
ee.on("error", (err: unknown) => console.error(err));
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>EventEmitter</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#eventemitter">EventEmitter</a></code></td><td>Self-referential <code>EventEmitter</code> constructor property.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>defaultMaxListeners</code> <span class="vael-pill vael-pill-kind">static</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default maximum listeners per event.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>errorMonitor</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#errormonitor">errorMonitor</a></code></td><td>Non-consuming error monitor symbol.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>captureRejectionSymbol</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#capturerejectionsymbol">captureRejectionSymbol</a></code></td><td>Symbol key for custom async rejection handlers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>captureRejections</code> <span class="vael-pill vael-pill-kind">static</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Global default <code>captureRejections</code> flag.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>usingDomains</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether legacy <code>domain</code> support is active (<code>false</code> in this runtime).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>EventEmitterAsyncResource</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#eventemitterasyncresource">EventEmitterAsyncResource</a></code></td><td><code>EventEmitterAsyncResource</code> constructor reachable from the class.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### EventEmitter.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> once(
  emitter: <a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>,
  name: <a class="vael-type-link" href="#eventname">EventName</a>,
  options?: <a class="vael-type-link" href="#staticeventemitteroptions">StaticEventEmitterOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">any</span>[]&gt;;</code></pre>

Wait for the next `name` event emitted by `emitter`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>emitter</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a></code></td><td>Emitter or event target to observe.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to wait for.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#staticeventemitteroptions">StaticEventEmitterOptions</a></code></td><td>Optional abort signal configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">any</span>[]&gt;</code> — Promise resolving with the array of event arguments.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
queueMicrotask(() => ee.emit("ready", "ok"));
const [status] = await EventEmitter.once(ee, "ready");
console.log(status); // "ok"
```

#### EventEmitter.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> on(
  emitter: <a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>,
  name: <a class="vael-type-link" href="#eventname">EventName</a>,
  options?: <a class="vael-type-link" href="#staticeventemitteroptions">StaticEventEmitterOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>[]&gt;;</code></pre>

Return an async iterator yielding argument arrays for each `name` event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>emitter</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a></code></td><td>Emitter or event target to observe.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to iterate over.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#staticeventemitteroptions">StaticEventEmitterOptions</a></code></td><td>Optional abort signal configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>[]&gt;</code> — Async iterator of emitted argument arrays.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
const ac = new AbortController();
queueMicrotask(() => {
  ee.emit("tick", 1);
  ac.abort();
});
for await (const [n] of EventEmitter.on(ee, "tick", { signal: ac.signal })) {
  console.log(n);
}
```

#### EventEmitter.getEventListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> getEventListeners(
  emitter: <a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>,
  name: <a class="vael-type-link" href="#eventname">EventName</a>,
): <a class="vael-type-link" href="#eventlistener">EventListener</a>[];</code></pre>

Return a shallow copy of listeners registered on `emitter` for `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>emitter</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a></code></td><td>Emitter or event target to inspect.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to query.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#eventlistener">EventListener</a>[]</code> — Array of registered listener functions.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.on("msg", () => {});
console.log(EventEmitter.getEventListeners(ee, "msg").length); // 1
```

#### EventEmitter.setMaxListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> setMaxListeners(
  n?: <span class="vael-tok-kw">number</span>,
  ...eventTargets: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>&gt;
): <span class="vael-tok-kw">void</span>;</code></pre>

Set the maximum listener threshold globally or on specific targets.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum listener limit (default <code>defaultMaxListeners</code>).</td></tr><tr><td><code>...eventTargets</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>&gt;</code></td><td>Optional emitter or event target instances to configure.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
EventEmitter.setMaxListeners(20, ee);
console.log(ee.getMaxListeners()); // 20
```

#### EventEmitter.addAbortListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> addAbortListener(
  signal: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>,
  resource: (event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#abortlistenerdisposable">AbortListenerDisposable</a>;</code></pre>

Attach an abort listener to `signal` and return a disposable handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Abort signal to observe.</td></tr><tr><td><code>resource</code></td><td><code class="vael-type-inline">(event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked when <code>signal</code> aborts.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#abortlistenerdisposable">AbortListenerDisposable</a></code> — Disposable handle that removes the listener on disposal.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ac = new AbortController();
const handle = EventEmitter.addAbortListener(ac.signal, () => console.log("aborted"));
handle[Symbol.dispose]();
```

#### EventEmitter.listenerCount

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> listenerCount(emitter: <a class="vael-type-link" href="#eventemitter">EventEmitter</a>, eventName: <a class="vael-type-link" href="#eventname">EventName</a>): <span class="vael-tok-kw">number</span>;</code></pre>

Return the number of listeners registered on `emitter` for `eventName`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>emitter</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventemitter">EventEmitter</a></code></td><td>Emitter instance to inspect.</td></tr><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to count.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of registered listeners.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.on("ping", () => {});
console.log(EventEmitter.listenerCount(ee, "ping")); // 1
```

#### EventEmitter.getMaxListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> getMaxListeners(emitterOrTarget: <a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a>): <span class="vael-tok-kw">number</span>;</code></pre>

Return the maximum listener limit for `emitterOrTarget`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>emitterOrTarget</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventemitter">EventEmitter</a> | <a class="vael-type-link" href="#eventtargetlike">EventTargetLike</a></code></td><td>Emitter or event target to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Maximum listener count.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
console.log(EventEmitter.getMaxListeners(ee)); // 10
```

#### EventEmitter.init

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> init(options?: <a class="vael-type-link" href="#eventemitteroptions">EventEmitterOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Initialize emitter state on `this` (legacy mixin support).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventemitteroptions">EventEmitterOptions</a></code></td><td>Optional emitter configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

function Legacy() {
  EventEmitter.init.call(this);
}
console.log(typeof Legacy);
```

#### EventEmitter.addListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>addListener(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Alias for `on(eventName, listener)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to subscribe to.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventlistener">EventListener</a></code></td><td>Callback invoked when <code>eventName</code> is emitted.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.addListener("open", () => console.log("opened"));
ee.emit("open");
```

#### EventEmitter.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Append `listener` to the listener list for `eventName`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to subscribe to.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventlistener">EventListener</a></code></td><td>Callback invoked when <code>eventName</code> is emitted.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.on("message", (text: string) => console.log(text));
ee.emit("message", "hello");
```

#### EventEmitter.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time `listener` removed automatically before its first invocation.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to subscribe to.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventlistener">EventListener</a></code></td><td>Callback invoked at most once.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.once("connect", () => console.log("connected"));
ee.emit("connect");
```

#### EventEmitter.removeListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>removeListener(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove a single occurrence of `listener` for `eventName`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventlistener">EventListener</a></code></td><td>Listener function to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
const fn = () => {};
ee.on("data", fn);
ee.removeListener("data", fn);
```

#### EventEmitter.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Alias for `removeListener(eventName, listener)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventlistener">EventListener</a></code></td><td>Listener function to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
const fn = () => {};
ee.on("data", fn).off("data", fn);
```

#### EventEmitter.removeAllListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>removeAllListeners(eventName?: <a class="vael-type-link" href="#eventname">EventName</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove all listeners, or those matching `eventName`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Optional event name to clear.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.on("close", () => {}).removeAllListeners("close");
```

#### EventEmitter.setMaxListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setMaxListeners(n: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the maximum listener count for this `EventEmitter` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum listener limit (<code>0</code> or <code>Infinity</code> for unlimited).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter().setMaxListeners(50);
console.log(ee.getMaxListeners()); // 50
```

#### EventEmitter.getMaxListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getMaxListeners(): <span class="vael-tok-kw">number</span>;</code></pre>

Return the current maximum listener limit for this `EventEmitter` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Maximum listener count.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
console.log(ee.getMaxListeners());
```

#### EventEmitter.listeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>listeners(eventName: <a class="vael-type-link" href="#eventname">EventName</a>): <a class="vael-type-link" href="#eventlistener">EventListener</a>[];</code></pre>

Return a copy of the array of listeners for `eventName` (unwrapping `once` wrappers).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to query.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#eventlistener">EventListener</a>[]</code> — Array of listener functions.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.once("init", () => {});
console.log(ee.listeners("init").length); // 1
```

#### EventEmitter.rawListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>rawListeners(eventName: <a class="vael-type-link" href="#eventname">EventName</a>): <a class="vael-type-link" href="#eventlistener">EventListener</a>[];</code></pre>

Return a copy of the raw listener wrappers for `eventName`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to query.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#eventlistener">EventListener</a>[]</code> — Array of raw listener functions and wrappers.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.once("init", () => {});
console.log(ee.rawListeners("init").length); // 1
```

#### EventEmitter.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>emit(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously invoke each listener registered for `eventName` with `args`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to emit.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td>Arguments forwarded to each listener.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if the event had listeners, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.on("sum", (a: number, b: number) => console.log(a + b));
console.log(ee.emit("sum", 2, 3)); // true
```

#### EventEmitter.listenerCount

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>listenerCount(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener?: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">number</span>;</code></pre>

Return the number of listeners listening for `eventName` (optionally matching `listener`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to count.</td></tr><tr><td><code>listener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventlistener">EventListener</a></code></td><td>Optional specific listener to count.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of matching listeners.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.on("tick", () => {});
console.log(ee.listenerCount("tick")); // 1
```

#### EventEmitter.prependListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>prependListener(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Prepend `listener` to the beginning of the listener list for `eventName`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to subscribe to.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventlistener">EventListener</a></code></td><td>Callback invoked when <code>eventName</code> is emitted.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.on("step", () => console.log("second"));
ee.prependListener("step", () => console.log("first"));
ee.emit("step");
```

#### EventEmitter.prependOnceListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>prependOnceListener(eventName: <a class="vael-type-link" href="#eventname">EventName</a>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Prepend a one-time `listener` to the beginning of the listener list for `eventName`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a></code></td><td>Event name to subscribe to.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventlistener">EventListener</a></code></td><td>Callback invoked at most once.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.prependOnceListener("boot", () => console.log("early init"));
ee.emit("boot");
```

#### EventEmitter.eventNames

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>eventNames(): <a class="vael-type-link" href="#eventname">EventName</a>[];</code></pre>

Return an array listing the events for which the emitter has registered listeners.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#eventname">EventName</a>[]</code> — Array of event names and symbols.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitter } from "node:events";

const ee = new EventEmitter();
ee.on("start", () => {}).on("stop", () => {});
console.log(ee.eventNames()); // ["start", "stop"]
```

### EventEmitterAsyncResource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> EventEmitterAsyncResource <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#eventemitter">EventEmitter</a> {
  <span class="vael-tok-kw">constructor</span>(typeOrOptions?: <span class="vael-tok-kw">string</span> | { name?: <span class="vael-tok-kw">string</span>; captureRejections?: <span class="vael-tok-kw">boolean</span>; triggerAsyncId?: <span class="vael-tok-kw">number</span>; requireManualDestroy?: <span class="vael-tok-kw">boolean</span> }, options?: { captureRejections?: <span class="vael-tok-kw">boolean</span>; triggerAsyncId?: <span class="vael-tok-kw">number</span>; requireManualDestroy?: <span class="vael-tok-kw">boolean</span> });
  runInAsyncScope&lt;R&gt;(fn: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; R, thisArg?: <span class="vael-tok-kw">unknown</span>, ...args: <span class="vael-tok-kw">any</span>[]): R;
  triggerAsyncId(): <span class="vael-tok-kw">number</span>;
  emitDestroy(): <span class="vael-tok-kw">void</span>;
}</code></pre>

`EventEmitter` tied to an `AsyncResource` for async-context propagation.

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitterAsyncResource } from "node:events";

const ear = new EventEmitterAsyncResource("my-resource");
ear.on("work", () => console.log("work"));
ear.runInAsyncScope(() => ear.emit("work"));
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(typeOrOptions?: <span class="vael-tok-kw">string</span> | { name?: <span class="vael-tok-kw">string</span>; captureRejections?: <span class="vael-tok-kw">boolean</span>; triggerAsyncId?: <span class="vael-tok-kw">number</span>; requireManualDestroy?: <span class="vael-tok-kw">boolean</span> }, options?: { captureRejections?: <span class="vael-tok-kw">boolean</span>; triggerAsyncId?: <span class="vael-tok-kw">number</span>; requireManualDestroy?: <span class="vael-tok-kw">boolean</span> });</code></pre>

Create an async-resource-backed emitter.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>typeOrOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | { name?: <span class="vael-tok-kw">string</span>; captureRejections?: <span class="vael-tok-kw">boolean</span>; triggerAsyncId?: <span class="vael-tok-kw">number</span>; requireManualDestroy?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ captureRejections?: <span class="vael-tok-kw">boolean</span>; triggerAsyncId?: <span class="vael-tok-kw">number</span>; requireManualDestroy?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional <code>AsyncResource</code> options.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitterAsyncResource } from "node:events";

const ear = new EventEmitterAsyncResource("my-resource");
console.log(typeof ear.triggerAsyncId());
```

<div class="vael-api-sublabel">Methods</div>

#### EventEmitterAsyncResource.runInAsyncScope

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>runInAsyncScope&lt;R&gt;(fn: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; R, thisArg?: <span class="vael-tok-kw">unknown</span>, ...args: <span class="vael-tok-kw">any</span>[]): R;</code></pre>

Run `fn` inside this emitter's async context.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; R</code></td><td>Callback to run.</td></tr><tr><td><code>thisArg</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><code>this</code> value for <code>fn</code>.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td>Arguments forwarded to <code>fn</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">R</code> — Callback result.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitterAsyncResource } from "node:events";

const ear = new EventEmitterAsyncResource("my-resource");
const value = ear.runInAsyncScope(() => 42);
console.log(value); // 42
```

#### EventEmitterAsyncResource.triggerAsyncId

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>triggerAsyncId(): <span class="vael-tok-kw">number</span>;</code></pre>

Return the async id bound to this emitter's resource.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Async id (<code>0</code> when no native resource is bound).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitterAsyncResource } from "node:events";

const ear = new EventEmitterAsyncResource("my-resource");
console.log(typeof ear.triggerAsyncId());
```

#### EventEmitterAsyncResource.emitDestroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>emitDestroy(): <span class="vael-tok-kw">void</span>;</code></pre>

Emit async-resource destruction for this emitter.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EventEmitterAsyncResource } from "node:events";

const ear = new EventEmitterAsyncResource("my-resource");
ear.emitDestroy();
console.log("destroyed");
```

## Interfaces

### EventEmitterOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> EventEmitterOptions {
  captureRejections?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `new EventEmitter(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>captureRejections</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Automatically attach a rejection handler to async listeners and route rejections to <code>captureRejectionSymbol</code> or <code>&quot;error&quot;</code> events.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AbortSignalLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AbortSignalLike {
  <span class="vael-tok-kw">readonly</span> aborted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> reason?: <span class="vael-tok-kw">unknown</span>;
  addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>, options?: { once?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;
  removeEventListener?(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Minimal abort-signal contract accepted by `once`, `on`, and `addAbortListener`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>aborted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the signal has already been aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional abort reason value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### AbortSignalLike.addEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>, options?: { once?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;</code></pre>

Register an `"abort"` event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event type (<code>&quot;abort&quot;</code>).</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked when aborted.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ once?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional listener options (<code>{ once }</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { AbortSignalLike } from "node:events";

const ac = new AbortController();
const signal: AbortSignalLike = ac.signal;
signal.addEventListener("abort", () => console.log("aborted"), { once: true });
```

#### AbortSignalLike.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>removeEventListener?(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Unregister a previously registered `"abort"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event type (<code>&quot;abort&quot;</code>).</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { AbortSignalLike } from "node:events";

const ac = new AbortController();
const signal: AbortSignalLike = ac.signal;
const onAbort = () => console.log("aborted");
signal.addEventListener("abort", onAbort);
signal.removeEventListener?.("abort", onAbort);
```

### EventTargetLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> EventTargetLike {
  addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>, options?: { once?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;
  removeEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Minimal DOM-style `EventTarget` contract accepted by static `events` helpers.

<div class="vael-api-sublabel">Methods</div>

#### EventTargetLike.addEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>, options?: { once?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;</code></pre>

Register an event listener on the target.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event type name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked when the event fires.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ once?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional listener options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { EventTargetLike } from "node:events";

const target: EventTargetLike = new EventTarget();
target.addEventListener("ping", () => console.log("pong"), { once: true });
```

#### EventTargetLike.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>removeEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove a previously registered event listener from the target.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event type name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { EventTargetLike } from "node:events";

const target: EventTargetLike = new EventTarget();
const onPing = () => console.log("pong");
target.addEventListener("ping", onPing);
target.removeEventListener("ping", onPing);
```

### StaticEventEmitterOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StaticEventEmitterOptions {
  signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
}</code></pre>

Options accepted by `once()` and `on()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Optional abort signal used to cancel waiting for events.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AbortListenerDisposable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AbortListenerDisposable {
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Disposable handle returned by `addAbortListener()`.

<div class="vael-api-sublabel">Methods</div>

#### AbortListenerDisposable.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Remove the abort listener when disposed via `using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { addAbortListener } from "node:events";

const ac = new AbortController();
{
  using _sub = addAbortListener(ac.signal, () => console.log("aborted"));
}
```

## Type Aliases

### EventName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> EventName = <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>;</code></pre>

Event name key accepted by `EventEmitter` methods.

### EventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> EventListener = (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Listener callback registered on an `EventEmitter`.

## Constants

### defaultMaxListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">let</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">let</span> defaultMaxListeners: <span class="vael-tok-kw">number</span>;</code></pre>

Default maximum number of listeners per event before a warning is emitted.

### errorMonitor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> errorMonitor: unique <span class="vael-tok-kw">symbol</span>;</code></pre>

Symbol used to attach a non-consuming error monitor listener on an `EventEmitter`.

### captureRejectionSymbol

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> captureRejectionSymbol: unique <span class="vael-tok-kw">symbol</span>;</code></pre>

Symbol method key invoked when `captureRejections` catches a rejected listener promise.

### captureRejections

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">let</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">let</span> captureRejections: <span class="vael-tok-kw">boolean</span>;</code></pre>

Global default `captureRejections` setting for newly created `EventEmitter` instances.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> EventEmitter;</code></pre>

Default export: the `EventEmitter` class with all static `node:events` helpers attached.
