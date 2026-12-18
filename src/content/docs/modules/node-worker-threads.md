---
title: "node:worker_threads"
description: "Node-compatible `node:worker_threads`, including a live OS-thread `Worker`."
---

Node-compatible `node:worker_threads`, including a live OS-thread `Worker`.

Available in both `vjs` and `vjs-lite` runtimes. `vjs` enables the worker host
by default; `vjs-lite` enables it when node compatibility is on, and embedders
can also set the runtime's worker-host option. Without the host,
`new Worker(...)` fails closed with `ERR_NOT_IMPLEMENTED` while the in-isolate
channel classes keep working.

A live worker runs in a fresh runtime on its own OS thread with its own
`threadId`, `threadName`, `workerData`, and a host-backed `parentPort`. The
parent and worker exchange structured-cloned values, and `workerData` is
cloned when the worker is created. A worker tree is bounded to 16 active
workers and a nesting depth of 4; each message-port queue holds at most 1024
messages or 16 MiB (structured clone limits: 64 MiB, 65,536 nodes, 128 depth).

`MessageChannel`, `MessagePort`, and `BroadcastChannel` also work inside one
isolate without a worker host. Call `close()` on both `MessageChannel`
endpoints (`port1` and `port2`) and on `BroadcastChannel` instances when
finished to release queue/channel slots. `BroadcastChannel` is isolate-local
and never crosses a worker thread (`ref()`/`unref()` are no-ops; isolate-wide
caps: 256 subscribers per name, 1,024 distinct active names, 4,096 total open
channels, 16 MiB aggregate stored channel name bytes, 1,024 pending tasks,
and 16 MiB pending delivery bytes). Cross-thread `MessagePort` transfer works
on `vjs-lite` and is rejected on `vjs`, while in-isolate `MessagePort`
transfer works on both engines. `SharedArrayBuffer` cannot be sent or
transferred. `env` is explicitly
isolated via cloned snapshots (including per-worker `vael:os/env` stores);
`SHARE_ENV`, `locks.request()`, `moveMessagePortToContext()`, and
`postMessageToThread()` fail closed with `ERR_NOT_IMPLEMENTED`; worker stdio
piping is not implemented.

`resourceLimits.maxOldGenerationSizeMb` enforces minimum heap floors (8 MiB
on `vjs`, 64 KiB on `vjs-lite`) and can never exceed an ancestor cap. Workers
are isolate-level execution threads, not an OS or filesystem sandbox: they
retain the host process's OS authority unless restricted by embedder policy.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:worker_threads"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default on native <code>vjs</code> and <code>vjs-lite</code>; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Real OS-thread workers on both engines with bounded queues and transfer caps. Includes <code>Worker</code>, <code>MessageChannel</code>, <code>MessagePort</code>, <code>BroadcastChannel</code>, <code>parentPort</code>, <code>workerData</code>, environment data, and <code>receiveMessageOnPort</code>. <code>Worker</code> is module-only; channel globals are enabled by default. Not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { Worker } from "node:worker_threads";

const worker = new Worker(
  'import { parentPort } from "node:worker_threads"; parentPort.postMessage(21 * 2);',
  { eval: true },
);
worker.on("message", (value) => console.log(value));
worker.on("exit", (code) => console.log(code));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (8)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#receivemessageonport"><div class="vael-api-toc-name"><code>receiveMessageOnPort</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Synchronously read one queued message from a port.</div></a>
<a class="vael-api-toc-item" href="#markasuncloneable"><div class="vael-api-toc-name"><code>markAsUncloneable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Mark an object so structured clone rejects it with <code>DataCloneError</code>.</div></a>
<a class="vael-api-toc-item" href="#markasuntransferable"><div class="vael-api-toc-name"><code>markAsUntransferable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Mark an object so a transfer list rejects it with <code>DataCloneError</code>.</div></a>
<a class="vael-api-toc-item" href="#ismarkedasuntransferable"><div class="vael-api-toc-name"><code>isMarkedAsUntransferable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Report whether an object was marked with <code>markAsUntransferable()</code>.</div></a>
<a class="vael-api-toc-item" href="#setenvironmentdata"><div class="vael-api-toc-name"><code>setEnvironmentData</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Store a structured-cloned environment value shared with the worker tree.</div></a>
<a class="vael-api-toc-item" href="#getenvironmentdata"><div class="vael-api-toc-name"><code>getEnvironmentData</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Read a structured clone of an environment value.</div></a>
<a class="vael-api-toc-item" href="#movemessageporttocontext"><div class="vael-api-toc-name"><code>moveMessagePortToContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Move a port into a V8 context. Not implemented.</div></a>
<a class="vael-api-toc-item" href="#postmessagetothread"><div class="vael-api-toc-name"><code>postMessageToThread</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Post a message to another thread. Not implemented.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#messageport"><div class="vael-api-toc-name"><code>MessagePort</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">One endpoint of a message channel.</div></a>
<a class="vael-api-toc-item" href="#messagechannel"><div class="vael-api-toc-name"><code>MessageChannel</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">A connected pair of message ports.</div></a>
<a class="vael-api-toc-item" href="#broadcastchannel"><div class="vael-api-toc-name"><code>BroadcastChannel</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Named broadcast channel scoped to one isolate.</div></a>
<a class="vael-api-toc-item" href="#worker"><div class="vael-api-toc-name"><code>Worker</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Live worker thread handle, backed by an OS thread when the runtime's worker host is enabled.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#messageevent"><div class="vael-api-toc-name"><code>MessageEvent</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Event delivered to <code>MessagePort#onmessage</code> and <code>addEventListener</code>.</div></a>
<a class="vael-api-toc-item" href="#receivedmessage"><div class="vael-api-toc-name"><code>ReceivedMessage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Result returned by <code>receiveMessageOnPort()</code>.</div></a>
<a class="vael-api-toc-item" href="#workeroptions"><div class="vael-api-toc-name"><code>WorkerOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new Worker()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#share_env"><div class="vael-api-toc-name"><code>SHARE_ENV</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Sentinel for <code>WorkerOptions.env</code> that requests a shared environment.</div></a>
<a class="vael-api-toc-item" href="#parentport"><div class="vael-api-toc-name"><code>parentPort</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Parent <code>MessagePort</code> for worker entrypoints. Always <code>null</code> on the main thread.</div></a>
<a class="vael-api-toc-item" href="#ismainthread"><div class="vael-api-toc-name"><code>isMainThread</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Whether the current execution context is the main thread.</div></a>
<a class="vael-api-toc-item" href="#isinternalthread"><div class="vael-api-toc-name"><code>isInternalThread</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Whether the current execution context is an internal thread. Always <code>false</code>; this runtime does not create internal threads.</div></a>
<a class="vael-api-toc-item" href="#threadid"><div class="vael-api-toc-name"><code>threadId</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Current thread identifier. <code>0</code> on the main thread; a spawned worker gets a non-zero identifier.</div></a>
<a class="vael-api-toc-item" href="#threadname"><div class="vael-api-toc-name"><code>threadName</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Current thread name. Empty on the main thread unless a name was supplied when the worker was created.</div></a>
<a class="vael-api-toc-item" href="#workerdata"><div class="vael-api-toc-name"><code>workerData</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Data passed to a worker entrypoint. Always <code>null</code> on the main thread.</div></a>
<a class="vael-api-toc-item" href="#resourcelimits"><div class="vael-api-toc-name"><code>resourceLimits</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Resource limits surfaced to the current thread. Empty on the main thread; a worker sees the limits supplied by the runtime's worker host.</div></a>
<a class="vael-api-toc-item" href="#locks"><div class="vael-api-toc-name"><code>locks</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Process-wide lock registry. <code>request()</code> is not implemented.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Default export of the <code>node:worker_threads</code> module.</div></a>
</div></div>
</div>

## Functions

### receiveMessageOnPort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> receiveMessageOnPort(port: <a class="vael-type-link" href="#messageport">MessagePort</a>): <a class="vael-type-link" href="#receivedmessage">ReceivedMessage</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Synchronously read one queued message from a port.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#messageport">MessagePort</a></code></td><td>Port to drain.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#receivedmessage">ReceivedMessage</a> | <span class="vael-tok-kw">undefined</span></code> — The queued message, or <code>undefined</code> when empty.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — When <code>port</code> is not a <code>MessagePort</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel, receiveMessageOnPort } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
port1.postMessage({ n: 1 });
console.log(receiveMessageOnPort(port2));
port1.close();
port2.close();
```

### markAsUncloneable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> markAsUncloneable(value: object): <span class="vael-tok-kw">void</span>;</code></pre>

Mark an object so structured clone rejects it with `DataCloneError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline">object</code></td><td>Object to mark.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — When <code>value</code> is not an object.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { markAsUncloneable } from "node:worker_threads";

markAsUncloneable({ secret: true });
```

### markAsUntransferable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> markAsUntransferable(value: object): <span class="vael-tok-kw">void</span>;</code></pre>

Mark an object so a transfer list rejects it with `DataCloneError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline">object</code></td><td>Object to mark.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — When <code>value</code> is not an object.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { markAsUntransferable } from "node:worker_threads";

markAsUntransferable(new ArrayBuffer(8));
```

### isMarkedAsUntransferable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isMarkedAsUntransferable(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Report whether an object was marked with `markAsUntransferable()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when marked untransferable.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isMarkedAsUntransferable, markAsUntransferable } from "node:worker_threads";

const buffer = new ArrayBuffer(8);
markAsUntransferable(buffer);
console.log(isMarkedAsUntransferable(buffer));
```

### setEnvironmentData

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setEnvironmentData(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Store a structured-cloned environment value shared with the worker tree.

Environment data written before a worker is created is visible inside that
worker.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Environment key.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to store, or <code>undefined</code> to delete the key.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DataCloneError</code> — When the value cannot be cloned.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setEnvironmentData } from "node:worker_threads";

setEnvironmentData("mode", "test");
```

### getEnvironmentData

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getEnvironmentData(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Read a structured clone of an environment value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Environment key.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code> — The cloned value, or <code>undefined</code> when absent.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getEnvironmentData } from "node:worker_threads";

console.log(getEnvironmentData("mode"));
```

### moveMessagePortToContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> moveMessagePortToContext(
  port: <a class="vael-type-link" href="#messageport">MessagePort</a>,
  contextifiedSandbox: object,
): <a class="vael-type-link" href="#messageport">MessagePort</a>;</code></pre>

Move a port into a V8 context. Not implemented.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#messageport">MessagePort</a></code></td><td>Port to move.</td></tr><tr><td><code>contextifiedSandbox</code></td><td><code class="vael-type-inline">object</code></td><td>Target context.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#messageport">MessagePort</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — Always <code>ERR_NOT_IMPLEMENTED</code> in this runtime.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel, moveMessagePortToContext } from "node:worker_threads";

const { port1 } = new MessageChannel();
try {
  moveMessagePortToContext(port1, {});
} catch (error) {
  console.log((error as { code?: string }).code);
}
```

### postMessageToThread

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> postMessageToThread(
  threadId: <span class="vael-tok-kw">number</span>,
  value: <span class="vael-tok-kw">unknown</span>,
  transferList?: <span class="vael-tok-kw">unknown</span>[],
  timeout?: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Post a message to another thread. Not implemented.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>threadId</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Target thread identifier.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Message payload.</td></tr><tr><td><code>transferList</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Buffers or ports to transfer.</td></tr><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional timeout in milliseconds.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — Always <code>ERR_NOT_IMPLEMENTED</code> in this runtime.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { postMessageToThread } from "node:worker_threads";

try {
  await postMessageToThread(1, { hello: "thread" });
} catch (error) {
  console.log((error as { code?: string }).code);
}
```

## Classes

### MessagePort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> MessagePort {
  private <span class="vael-tok-kw">constructor</span>();
  onmessage: ((event: <a class="vael-type-link" href="#messageevent">MessageEvent</a>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span>;
  onmessageerror: ((event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span>;
  onclose: ((event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span>;
  postMessage(value: <span class="vael-tok-kw">unknown</span>, transferList?: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  start(): <span class="vael-tok-kw">void</span>;
  close(): <span class="vael-tok-kw">void</span>;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
  hasRef(): <span class="vael-tok-kw">boolean</span>;
  addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  removeEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  on(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  addListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  removeListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  emit(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

One endpoint of a message channel.

Direct construction via `new MessagePort()` throws `TypeError: Illegal constructor`;
obtain connected endpoints from `new MessageChannel()` or worker transport
(`parentPort`), and close both endpoints (`port1.close()` and `port2.close()`)
when done.

`onmessage` and `addEventListener` receive a `MessageEvent`, while `on`,
`once`, `addListener`, and the other event-emitter methods receive the
decoded value directly (Node `EventEmitter` semantics). Ports obtained from
`MessageChannel` are in-isolate unless the runtime supplies a host-backed
port bridge; `parentPort` is host-backed inside a worker.

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code>private <span class="vael-tok-kw">constructor</span>();</code></pre>

Non-constructible directly (`new MessagePort()` throws `TypeError: Illegal constructor`).
Obtain connected ports from `new MessageChannel()` or `parentPort` and close both endpoints.

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>onmessage</code> </td><td><code class="vael-type-inline">((event: <a class="vael-type-link" href="#messageevent">MessageEvent</a>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span></code></td><td>Handles an incoming <code>&quot;message&quot;</code> event when assigned.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>onmessageerror</code> </td><td><code class="vael-type-inline">((event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span></code></td><td>Handles a <code>&quot;messageerror&quot;</code> event when assigned.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>onclose</code> </td><td><code class="vael-type-inline">((event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span></code></td><td>Handles a <code>&quot;close&quot;</code> event when assigned.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### MessagePort.postMessage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>postMessage(value: <span class="vael-tok-kw">unknown</span>, transferList?: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Post a structured-cloned value to the paired endpoint.

Each outbound port queue holds at most 1,024 messages or 16 MiB. On the
Lite (QuickJS) host bridge, queued payloads across the worker tree also
share a 64 MiB tree-wide queued-byte pool. Capacity recovers as messages
are dequeued or received, when a port is closed, or when a worker isolate
tears down.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to clone and deliver.</td></tr><tr><td><code>transferList</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Buffers moved instead of copied. A value the runtime cannot transfer, including a port on the wrong bridge, is rejected.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DataCloneError</code> — When the value or transfer list cannot be cloned or transferred, or when this endpoint is detached.</li><li><code>Error</code> — <code>ERR_CLOSED_MESSAGE_PORT</code> when either endpoint is closed.<br><br><code>ERR_WORKER_MESSAGE_QUEUE_FULL</code> when the outbound queue exceeds its 1,024-message or 16 MiB per-port bound, or (on Lite) the 64 MiB shared tree-wide queued-byte pool.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => {
  port2.onmessage = (event) => { console.log(event.data); resolve(); };
});
port1.postMessage({ n: 1 });
await received;
port1.close();
port2.close();
```

#### MessagePort.start

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>start(): <span class="vael-tok-kw">void</span>;</code></pre>

Begin dispatching queued messages asynchronously.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => {
  port2.addEventListener("message", (event) => { console.log(event.data); resolve(); });
});
port2.start();
port1.postMessage("ready");
await received;
port1.close();
port2.close();
```

#### MessagePort.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Close this endpoint. Closing an already closed port is a no-op.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Mark this endpoint as keeping the event loop alive.

On V8, `parentPort.ref()` and `parentPort.unref()` are no-ops and
`parentPort.hasRef()` always returns `true`. On Lite, `parentPort` and
other host-backed ports update their ref flag, and host-port liveness
keeps the reactor alive only while both ref'd and holding at least one
`"message"` listener. In-isolate `MessageChannel` endpoints track the
flag without keeping the event loop alive independently.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This port.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
port1.ref();
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Mark this endpoint as not keeping the event loop alive.

On V8, `parentPort.ref()` and `parentPort.unref()` are no-ops and
`parentPort.hasRef()` always returns `true`. On Lite, `parentPort` and
other host-backed ports update their ref flag, and host-port liveness
keeps the reactor alive only while both ref'd and holding at least one
`"message"` listener. In-isolate `MessageChannel` endpoints track the
flag without keeping the event loop alive independently.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This port.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
port1.unref();
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.hasRef

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>hasRef(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Report whether this endpoint currently keeps the event loop alive.

On V8, `parentPort.ref()` and `parentPort.unref()` are no-ops and
`parentPort.hasRef()` always returns `true`. On Lite, `parentPort`
defaults to `true` and updates its ref flag via `ref()`/`unref()`, while
host-port liveness depends on keeping the ref flag set and holding at
least one `"message"` listener. In-isolate `MessageChannel` endpoints do
not keep the event loop alive independently.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — Whether the endpoint is ref'd.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
console.log(port1.hasRef());
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.addEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Register a listener for `"message"`, `"messageerror"`, or `"close"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked with a <code>MessageEvent</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => {
  port2.addEventListener("message", (event) => { console.log(event.data); resolve(); });
});
port2.start();
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>removeEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove a previously registered listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
const onMessage = (event: any) => console.log(event.data);
port2.addEventListener("message", onMessage);
port2.start();
port2.removeEventListener("message", onMessage);
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>on(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register an `EventEmitter` listener. `"message"` listeners receive the
decoded value, not a `MessageEvent`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name: <code>&quot;message&quot;</code>, <code>&quot;messageerror&quot;</code>, or <code>&quot;close&quot;</code>.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked for the event.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This port.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — <code>ERR_INVALID_ARG_TYPE</code> when <code>listener</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => {
  port2.on("message", (value) => { console.log(value); resolve(); });
});
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.addListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>addListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Alias for `on()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked for the event.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This port.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — <code>ERR_INVALID_ARG_TYPE</code> when <code>listener</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
port2.addListener("close", () => console.log("closed"));
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>once(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a listener removed after its first invocation.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked once.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This port.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — <code>ERR_INVALID_ARG_TYPE</code> when <code>listener</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => {
  port2.once("message", (value) => { console.log(value); resolve(); });
});
port1.postMessage("first");
await received;
port1.close();
port2.close();
```

#### MessagePort.removeListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>removeListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove one `EventEmitter` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This port.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
const onMessage = (value: unknown) => console.log(value);
port2.on("message", onMessage);
port2.removeListener("message", onMessage);
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>off(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Alias for `removeListener()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This port.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
const onMessage = (value: unknown) => console.log(value);
port2.on("message", onMessage);
port2.off("message", onMessage);
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>emit(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously invoke the registered `EventEmitter` listeners.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td>Arguments passed to each listener.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when at least one listener ran, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
port2.on("message", (value) => console.log(value));
console.log(port2.emit("message", "local"));
port1.close();
port2.close();
```

### MessageChannel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> MessageChannel {
  <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> port1: <a class="vael-type-link" href="#messageport">MessagePort</a>;
  <span class="vael-tok-kw">readonly</span> port2: <a class="vael-type-link" href="#messageport">MessagePort</a>;
}</code></pre>

A connected pair of message ports.

Both endpoints live in the current isolate unless the runtime supplies a
host-backed port bridge.

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => {
  port2.onmessage = (event) => { console.log(event.data); resolve(); };
});
port1.postMessage("hi");
await received;
port1.close();
port2.close();
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

Create a connected port pair.

<div class="vael-api-sublabel">Example</div>

```ts
import { MessageChannel } from "node:worker_threads";

const channel = new MessageChannel();
console.log(channel.port1.hasRef());
const received = new Promise<void>((resolve) => { channel.port2.onmessage = () => resolve(); });
channel.port1.postMessage("hello");
await received;
channel.port1.close();
channel.port2.close();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>port1</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#messageport">MessagePort</a></code></td><td>First endpoint.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>port2</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#messageport">MessagePort</a></code></td><td>Second endpoint.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### BroadcastChannel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> BroadcastChannel {
  <span class="vael-tok-kw">constructor</span>(name: <span class="vael-tok-kw">string</span>);
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  onmessage: ((event: <a class="vael-type-link" href="#messageevent">MessageEvent</a>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span>;
  onmessageerror: ((event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span>;
  postMessage(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;
  addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <a class="vael-type-link" href="#messageevent">MessageEvent</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  removeEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <a class="vael-type-link" href="#messageevent">MessageEvent</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  close(): <span class="vael-tok-kw">void</span>;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
}</code></pre>

Named broadcast channel scoped to one isolate.

Subscribers in the same isolate receive each broadcast value. The channel
does not fan out across worker threads.

<div class="vael-api-sublabel">Example</div>

```ts
import { BroadcastChannel } from "node:worker_threads";

const channel = new BroadcastChannel("room");
const peer = new BroadcastChannel("room");
const received = new Promise<void>((resolve) => { channel.onmessage = () => resolve(); });
peer.postMessage("hello");
await received;
peer.close();
channel.close();
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(name: <span class="vael-tok-kw">string</span>);</code></pre>

Create or join the named channel in the current isolate.

Enforces isolate-wide capacity bounds: at most 256 active subscribers per
channel `name`, 1,024 distinct active channel names, 4,096 total open
`BroadcastChannel` instances, and 16 MiB aggregate stored channel name
bytes across active names. Calling `close()` leaves the channel and frees
its registration and name capacity once the name has no remaining open
subscribers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Channel name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — When <code>name</code> is not a string.</li><li><code>Error</code> — <code>ERR_WORKER_MESSAGE_QUEUE_FULL</code> when any subscriber, open-channel, distinct-name, or name-byte bound is exceeded.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { BroadcastChannel } from "node:worker_threads";

const channel = new BroadcastChannel("updates");
console.log(channel.name);
const peer = new BroadcastChannel("updates");
const received = new Promise<void>((resolve) => { channel.onmessage = () => resolve(); });
peer.postMessage("hello");
await received;
peer.close();
channel.close();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Channel name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>onmessage</code> </td><td><code class="vael-type-inline">((event: <a class="vael-type-link" href="#messageevent">MessageEvent</a>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span></code></td><td>Handles <code>&quot;message&quot;</code> events when assigned.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>onmessageerror</code> </td><td><code class="vael-type-inline">((event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span></code></td><td>Handles <code>&quot;messageerror&quot;</code> events when assigned.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### BroadcastChannel.postMessage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>postMessage(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Broadcast a structured-cloned value to every other subscriber.

Queued deliveries across all `BroadcastChannel` instances in the current
isolate share a 16 MiB pending byte budget (charging at least 16 bytes
per queued delivery) and a 1,024 pending delivery task cap; `close()`
releases queued payload bytes immediately while pending delivery task
slots recover as scheduled callbacks retire.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to clone and deliver.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DataCloneError</code> — When the value cannot be cloned.</li><li><code>Error</code> — <code>ERR_CLOSED_MESSAGE_PORT</code> when the channel is closed.<br><br><code>ERR_WORKER_MESSAGE_QUEUE_FULL</code> when queuing the batch would exceed the 16 MiB isolate-wide pending byte budget or the 1,024 pending delivery task cap.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { BroadcastChannel } from "node:worker_threads";

const a = new BroadcastChannel("room");
const b = new BroadcastChannel("room");
const received = new Promise<void>((resolve) => {
  b.onmessage = (event) => { console.log(event.data); resolve(); };
});
a.postMessage({ hello: "room" });
await received;
a.close();
b.close();
```

#### BroadcastChannel.addEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <a class="vael-type-link" href="#messageevent">MessageEvent</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Register a listener for `"message"` events.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(event: <a class="vael-type-link" href="#messageevent">MessageEvent</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked for each message.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { BroadcastChannel } from "node:worker_threads";

const channel = new BroadcastChannel("room");
const peer = new BroadcastChannel("room");
const received = new Promise<void>((resolve) => {
  channel.addEventListener("message", (event) => { console.log(event.data); resolve(); });
});
peer.postMessage("hello");
await received;
peer.close();
channel.close();
```

#### BroadcastChannel.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>removeEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <a class="vael-type-link" href="#messageevent">MessageEvent</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove a previously registered listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(event: <a class="vael-type-link" href="#messageevent">MessageEvent</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { BroadcastChannel } from "node:worker_threads";

const channel = new BroadcastChannel("room");
const onMessage = (event: MessageEvent) => console.log(event.data);
channel.addEventListener("message", onMessage);
channel.removeEventListener("message", onMessage);
const peer = new BroadcastChannel("room");
const received = new Promise<void>((resolve) => { channel.onmessage = () => resolve(); });
peer.postMessage("hello");
await received;
peer.close();
channel.close();
```

#### BroadcastChannel.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Leave the channel.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { BroadcastChannel } from "node:worker_threads";

const channel = new BroadcastChannel("room");
const peer = new BroadcastChannel("room");
const received = new Promise<void>((resolve) => { channel.onmessage = () => resolve(); });
peer.postMessage("hello");
await received;
peer.close();
channel.close();
```

#### BroadcastChannel.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

No-op in Phase 1; does not change event-loop liveness. Always returns
`this`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This channel.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { BroadcastChannel } from "node:worker_threads";

const channel = new BroadcastChannel("room");
channel.ref();
const peer = new BroadcastChannel("room");
const received = new Promise<void>((resolve) => { channel.onmessage = () => resolve(); });
peer.postMessage("hello");
await received;
peer.close();
channel.close();
```

#### BroadcastChannel.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

No-op in Phase 1; does not change event-loop liveness. Always returns
`this`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This channel.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { BroadcastChannel } from "node:worker_threads";

const channel = new BroadcastChannel("room");
channel.unref();
const peer = new BroadcastChannel("room");
const received = new Promise<void>((resolve) => { channel.onmessage = () => resolve(); });
peer.postMessage("hello");
await received;
peer.close();
channel.close();
```

### Worker

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Worker {
  <span class="vael-tok-kw">constructor</span>(filename: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#workeroptions">WorkerOptions</a>);
  <span class="vael-tok-kw">readonly</span> threadId: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> threadName: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> resourceLimits: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;;
  postMessage(value: <span class="vael-tok-kw">unknown</span>, transferList?: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  terminate(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
  hasRef(): <span class="vael-tok-kw">boolean</span>;
  on(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  addListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  removeListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  emit(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Live worker thread handle, backed by an OS thread when the runtime's worker
host is enabled.

A `Worker` is an `EventEmitter` and emits:
- `"online"` once the worker runtime has started.
- `"message"` for each structured-cloned value posted by the worker.
- `"messageerror"` when a message cannot be deserialized.
- `"error"` for an uncaught exception in the worker.
- `"exit"` with the numeric exit code when the worker stops.

The worker is ref'd by default and keeps the parent alive until it exits;
call `unref()` to let the parent finish first.

## Entry transports

The same matrix applies to inline `eval: true`, a local file path, a
`file://` URL, and a bounded `data:` URL on both engines. A `data:` URL is
decoded as UTF-8 JavaScript and capped at 16 MiB.

Remote `https:`/`http:` entries and `npm:` specifiers are denied
fail-closed (`ERR_ACCESS_DENIED`); enabling a parent entry policy does not
add their execution support inside a worker. A worker's own imports do not
inherit the parent's remote client, npm registry/cache policy, import map,
or CommonJS root: every child disables npm and starts without those
transports.

`process.chdir()` throws `ERR_WORKER_UNSUPPORTED_OPERATION` inside a
worker, matching Node, because the working directory is process-wide.

Cross-thread `MessagePort` transfer works on the Lite engine and is
rejected by the V8 worker transport.

<div class="vael-api-sublabel">Example</div>

```ts
import { Worker } from "node:worker_threads";

const worker = new Worker("void 0;", { eval: true });
worker.on("exit", (code) => console.log(code));
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(filename: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#workeroptions">WorkerOptions</a>);</code></pre>

Create and start a worker.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>filename</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Entrypoint. With <code>options.eval</code> set, this is module source evaluated in the worker. Otherwise it must be a local path, a <code>file://</code> URL, or a bounded <code>data:</code> URL; remote and <code>npm:</code> entries are denied fail-closed.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#workeroptions">WorkerOptions</a></code></td><td>Worker options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — <code>ERR_INVALID_ARG_TYPE</code> for a non-string/non-URL <code>filename</code>, a non-object <code>options</code>, or a non-object <code>options.resourceLimits</code>.<br><br>When <code>transferList</code> is not an array; the <code>vjs</code> host reports <code>ERR_INVALID_ARG_TYPE</code>.</li><li><code>Error</code> — <code>ERR_NOT_IMPLEMENTED</code> when <code>options.env</code> is <code>SHARE_ENV</code>, when a known unsupported <code>resourceLimits</code> field (<code>maxYoungGenerationSizeMb</code>, <code>codeRangeSizeMb</code>, <code>stackSizeMb</code>) is supplied, or when the runtime has no worker host.<br><br><code>ERR_INVALID_ARG_VALUE</code> when <code>options.resourceLimits</code> contains an unknown key or an invalid numeric value.<br><br><code>ERR_ACCESS_DENIED</code>, <code>ERR_INVALID_ARG_VALUE</code>, <code>ERR_INVALID_URL</code>, or <code>ERR_UNSUPPORTED_ESM_URL_SCHEME</code> when the entrypoint is rejected.<br><br><code>ERR_WORKER_INIT_FAILED</code> or <code>ERR_WORKER_SPAWN</code> when the worker tree budget or the OS thread cannot start the worker.</li><li><code>DataCloneError</code> — When <code>workerData</code> or <code>transferList</code> cannot be cloned or transferred.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Worker } from "node:worker_threads";

const worker = new Worker("void 0;", { eval: true });
worker.on("online", () => console.log("online"));
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>threadId</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Worker thread identifier; non-zero for a spawned worker.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>threadName</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Worker name from <code>options.name</code>, or an empty string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>resourceLimits</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;</code></td><td>Effective resource limits actually applied to the worker.<br><br>Only limits the runtime enforced are reported; an inherited or clamped parent memory cap appears as the resulting <code>maxOldGenerationSizeMb</code> (enforcing a minimum heap floor of 8 MiB on <code>vjs</code> and 64 KiB on <code>vjs-lite</code>). Unsupported fields are rejected at construction rather than reported as applied.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Worker.postMessage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>postMessage(value: <span class="vael-tok-kw">unknown</span>, transferList?: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Post a structured-cloned value to the worker.

Each outbound worker port queue holds at most 1,024 messages or 16 MiB.
On the Lite (QuickJS) engine, host-backed ports across the worker tree
also share a 64 MiB tree-wide queued-byte pool. Capacity recovers as
messages are dequeued, when the port closes, or when the worker exits
and tears down.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Message payload.</td></tr><tr><td><code>transferList</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Buffers moved instead of copied. Cross-thread <code>MessagePort</code> transfer is available on the Lite engine and rejected by the V8 worker transport.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — <code>ERR_WORKER_NOT_RUNNING</code> after the worker has exited.<br><br><code>ERR_CLOSED_MESSAGE_PORT</code> when the worker transport is already closed.<br><br><code>ERR_WORKER_MESSAGE_QUEUE_FULL</code> when the outbound queue exceeds its 1,024-message or 16 MiB per-port bound, or (on Lite) the 64 MiB shared tree-wide queued-byte pool.</li><li><code>DataCloneError</code> — When the value or transfer list cannot be cloned or transferred.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Worker } from "node:worker_threads";

const worker = new Worker(
  'import { parentPort } from "node:worker_threads"; parentPort.onmessage = (event) => { parentPort.postMessage(event.data); parentPort.close(); };',
  { eval: true },
);
worker.postMessage({ hello: "worker" });
```

#### Worker.terminate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>terminate(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Stop the worker and resolve with its exit code.

Calling `terminate()` after the worker exited resolves with the recorded
exit code and emits no second `"exit"` event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code> — The worker's exit code.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Worker } from "node:worker_threads";

const worker = new Worker("void 0;", { eval: true });
const code = await worker.terminate();
console.log(code);
```

#### Worker.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Mark the worker as keeping the parent event loop alive.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This worker.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Worker } from "node:worker_threads";

const worker = new Worker("void 0;", { eval: true });
worker.ref();
```

#### Worker.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Mark the worker as not keeping the parent event loop alive.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This worker.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Worker } from "node:worker_threads";

const worker = new Worker("void 0;", { eval: true });
worker.unref();
```

#### Worker.hasRef

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>hasRef(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Report whether the worker keeps the parent event loop alive.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — Whether the worker is ref'd.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Worker } from "node:worker_threads";

const worker = new Worker("void 0;", { eval: true });
worker.unref();
console.log(worker.hasRef());
```

#### Worker.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>on(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register an event listener. See the class documentation for event names.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked for the event.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This worker.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Worker } from "node:worker_threads";

const worker = new Worker("void 0;", { eval: true });
worker.on("message", (value) => console.log(value));
```

#### Worker.addListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>addListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Alias for `on()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked for the event.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This worker.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Worker } from "node:worker_threads";

const worker = new Worker("void 0;", { eval: true });
worker.addListener("online", () => console.log("online"));
```

#### Worker.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>once(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a listener removed after its first invocation.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked once.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This worker.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Worker } from "node:worker_threads";

const worker = new Worker("void 0;", { eval: true });
worker.once("exit", (code) => console.log(code));
```

#### Worker.removeListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>removeListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove one event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This worker.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Worker } from "node:worker_threads";

const worker = new Worker("void 0;", { eval: true });
const onMessage = (value: unknown) => console.log(value);
worker.on("message", onMessage);
worker.removeListener("message", onMessage);
```

#### Worker.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>off(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Alias for `removeListener()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This worker.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Worker } from "node:worker_threads";

const worker = new Worker("void 0;", { eval: true });
const onMessage = (value: unknown) => console.log(value);
worker.on("message", onMessage);
worker.off("message", onMessage);
```

#### Worker.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>emit(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously invoke the registered event listeners.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event name.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td>Arguments passed to each listener.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when at least one listener ran, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Worker } from "node:worker_threads";

const worker = new Worker("void 0;", { eval: true });
worker.on("online", () => console.log("online"));
worker.emit("online");
```

## Interfaces

### MessageEvent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MessageEvent {
  <span class="vael-tok-kw">readonly</span> data: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Event delivered to `MessagePort#onmessage` and `addEventListener`.

Only `data` is populated; the shared transport never exposes a `ports`
list.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Structured-cloned message payload.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### ReceivedMessage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ReceivedMessage {
  <span class="vael-tok-kw">readonly</span> message: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Result returned by `receiveMessageOnPort()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Structured-cloned message payload.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### WorkerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WorkerOptions {
  workerData?: <span class="vael-tok-kw">unknown</span>;
  env?: <span class="vael-tok-kw">symbol</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;;
  eval?: <span class="vael-tok-kw">boolean</span>;
  transferList?: <span class="vael-tok-kw">unknown</span>[];
  resourceLimits?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;;
  name?: <span class="vael-tok-kw">string</span>;
  argv?: <span class="vael-tok-kw">string</span>[];
  execArgv?: <span class="vael-tok-kw">string</span>[];
  stdin?: <span class="vael-tok-kw">boolean</span>;
  stdout?: <span class="vael-tok-kw">boolean</span>;
  stderr?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `new Worker()`.

`workerData`, `eval`, `transferList`, `name`, `env`, and a numeric
`resourceLimits.maxOldGenerationSizeMb` affect the spawned worker. The
remaining fields are accepted for Node compatibility but currently have no
effect.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>workerData</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Structured-cloned value exposed as <code>workerData</code> inside the worker.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>env</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">symbol</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td>Environment selection. Passing <code>SHARE_ENV</code> throws <code>ERR_NOT_IMPLEMENTED</code> because workers always receive an isolated snapshot.<br><br>When a plain record is supplied, the worker's <code>process.env</code> is exactly that record plus any later worker-local writes — it never falls back to the parent OS environment. When omitted, the worker receives a snapshot of the parent's effective <code>process.env</code>, so a key the parent deleted is not resurrected from the OS. Writes and deletions in either isolate do not cross.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>eval</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Evaluate <code>filename</code> as module source instead of loading it as a path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>transferList</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Ports and buffers moved into <code>workerData</code> instead of copied. A value the runtime cannot transfer raises <code>DataCloneError</code>. Cross-thread <code>MessagePort</code> transfer is available on the Lite (QuickJS) engine; the V8 worker transport rejects a cross-thread port.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>resourceLimits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;</code></td><td>Memory limit requested for the worker.<br><br><code>maxOldGenerationSizeMb</code> is converted to bytes, clamped to the parent's effective cap, and applied. Passing a non-object throws <code>ERR_INVALID_ARG_TYPE</code>; unknown keys or non-positive, non-finite, or unrepresentable numeric values throw <code>ERR_INVALID_ARG_VALUE</code>; known unsupported fields (<code>maxYoungGenerationSizeMb</code>, <code>codeRangeSizeMb</code>, <code>stackSizeMb</code>) with valid numeric values throw <code>ERR_NOT_IMPLEMENTED</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Worker name reported as <code>threadName</code> inside the worker.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>argv</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Accepted for compatibility; has no effect.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>execArgv</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Accepted for compatibility; has no effect.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>stdin</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Accepted for compatibility; worker stdio is not piped.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>stdout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Accepted for compatibility; worker stdio is not piped.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>stderr</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Accepted for compatibility; worker stdio is not piped.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

## Constants

### SHARE_ENV

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SHARE_ENV: <span class="vael-tok-kw">symbol</span>;</code></pre>

Sentinel for `WorkerOptions.env` that requests a shared environment.

This runtime rejects `SHARE_ENV` with `ERR_NOT_IMPLEMENTED`; a worker
always receives a cloned environment snapshot.

<div class="vael-api-sublabel">Example</div>

```ts
import { SHARE_ENV } from "node:worker_threads";

console.log(SHARE_ENV === Symbol.for("nodejs.worker_threads.SHARE_ENV"));
```

### parentPort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> parentPort: <a class="vael-type-link" href="#messageport">MessagePort</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Parent `MessagePort` for worker entrypoints. Always `null` on the main
thread.

<div class="vael-api-sublabel">Example</div>

```ts
import { parentPort } from "node:worker_threads";

console.log(parentPort);
```

### isMainThread

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> isMainThread: <span class="vael-tok-kw">boolean</span>;</code></pre>

Whether the current execution context is the main thread.

<div class="vael-api-sublabel">Example</div>

```ts
import { isMainThread } from "node:worker_threads";

console.log(isMainThread);
```

### isInternalThread

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> isInternalThread: <span class="vael-tok-kw">boolean</span>;</code></pre>

Whether the current execution context is an internal thread. Always
`false`; this runtime does not create internal threads.

<div class="vael-api-sublabel">Example</div>

```ts
import { isInternalThread } from "node:worker_threads";

console.log(isInternalThread);
```

### threadId

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> threadId: <span class="vael-tok-kw">number</span>;</code></pre>

Current thread identifier. `0` on the main thread; a spawned worker gets a
non-zero identifier.

<div class="vael-api-sublabel">Example</div>

```ts
import { threadId } from "node:worker_threads";

console.log(threadId);
```

### threadName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> threadName: <span class="vael-tok-kw">string</span>;</code></pre>

Current thread name. Empty on the main thread unless a name was supplied
when the worker was created.

<div class="vael-api-sublabel">Example</div>

```ts
import { threadName } from "node:worker_threads";

console.log(threadName);
```

### workerData

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> workerData: <span class="vael-tok-kw">unknown</span>;</code></pre>

Data passed to a worker entrypoint. Always `null` on the main thread.

<div class="vael-api-sublabel">Example</div>

```ts
import { workerData } from "node:worker_threads";

console.log(workerData);
```

### resourceLimits

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> resourceLimits: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;&gt;;</code></pre>

Resource limits surfaced to the current thread. Empty on the main thread;
a worker sees the limits supplied by the runtime's worker host.

<div class="vael-api-sublabel">Example</div>

```ts
import { resourceLimits } from "node:worker_threads";

console.log(resourceLimits);
```

### locks

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> locks: {
  request(name: <span class="vael-tok-kw">string</span>, options?: <span class="vael-tok-kw">unknown</span>, callback?: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;
};</code></pre>

Process-wide lock registry. `request()` is not implemented.

<div class="vael-api-sublabel">Example</div>

```ts
import { locks } from "node:worker_threads";

try {
  await locks.request("resource");
} catch (error) {
  console.log((error as { code?: string }).code);
}
```

<div class="vael-api-sublabel">Methods</div>

#### locks.request

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>request(name: <span class="vael-tok-kw">string</span>, options?: <span class="vael-tok-kw">unknown</span>, callback?: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Acquire a named lock. Always throws.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Lock name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Lock options.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional callback form.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — Always <code>ERR_NOT_IMPLEMENTED</code> in this runtime.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { locks } from "node:worker_threads";

try {
  await locks.request("resource");
} catch (error) {
  console.log((error as { code?: string }).code);
}
```

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  BroadcastChannel: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#broadcastchannel">BroadcastChannel</a>;
  MessageChannel: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#messagechannel">MessageChannel</a>;
  MessagePort: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#messageport">MessagePort</a>;
  SHARE_ENV: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#share_env">SHARE_ENV</a>;
  Worker: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#worker">Worker</a>;
  getEnvironmentData: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getenvironmentdata">getEnvironmentData</a>;
  isInternalThread: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isinternalthread">isInternalThread</a>;
  isMainThread: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#ismainthread">isMainThread</a>;
  isMarkedAsUntransferable: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#ismarkedasuntransferable">isMarkedAsUntransferable</a>;
  locks: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#locks">locks</a>;
  markAsUncloneable: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#markasuncloneable">markAsUncloneable</a>;
  markAsUntransferable: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#markasuntransferable">markAsUntransferable</a>;
  moveMessagePortToContext: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#movemessageporttocontext">moveMessagePortToContext</a>;
  parentPort: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#parentport">parentPort</a>;
  postMessageToThread: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#postmessagetothread">postMessageToThread</a>;
  receiveMessageOnPort: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#receivemessageonport">receiveMessageOnPort</a>;
  resourceLimits: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resourcelimits">resourceLimits</a>;
  setEnvironmentData: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setenvironmentdata">setEnvironmentData</a>;
  threadId: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#threadid">threadId</a>;
  threadName: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#threadname">threadName</a>;
  workerData: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#workerdata">workerData</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export of the `node:worker_threads` module.
