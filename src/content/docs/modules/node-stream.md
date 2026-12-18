---
title: "node:stream"
description: "Node-compatible streaming abstractions (`Stream`, `Readable`, `Writable`, `Duplex`, `Transform`, `PassThrough`, `pipeline`, `finished`..."
---

Node-compatible streaming abstractions (`Stream`, `Readable`, `Writable`,
`Duplex`, `Transform`, `PassThrough`, `pipeline`, `finished`, `compose`).

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:stream"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { PassThrough, pipeline } from "node:stream";

const pass = new PassThrough();
pass.on("data", (chunk) => console.log(String(chunk)));
pass.end("hello stream");
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#pipeline"><div class="vael-api-toc-name"><code>pipeline</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Pipe an ordered sequence of streams together, propagating errors and invoking the trailing callback upon completion.</div></a>
<a class="vael-api-toc-item" href="#finished"><div class="vael-api-toc-name"><code>finished</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Register <code>callback</code> to be notified when <code>stream</code> is no longer readable, writable, or has errored or closed prematurely.</div></a>
<a class="vael-api-toc-item" href="#compose"><div class="vael-api-toc-name"><code>compose</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Compose two or more streams or transform functions into a single <code>Duplex</code> stream.</div></a>
<a class="vael-api-toc-item" href="#addabortsignal"><div class="vael-api-toc-name"><code>addAbortSignal</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Attach an <code>AbortSignal</code> to <code>stream</code> so aborting destroys <code>stream</code> with an <code>AbortError</code>.</div></a>
<a class="vael-api-toc-item" href="#iserrored"><div class="vael-api-toc-name"><code>isErrored</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>stream</code> has encountered an error.</div></a>
<a class="vael-api-toc-item" href="#isreadable"><div class="vael-api-toc-name"><code>isReadable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>stream</code> is readable and not yet ended/destroyed.</div></a>
<a class="vael-api-toc-item" href="#iswritable"><div class="vael-api-toc-name"><code>isWritable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>stream</code> is writable and not yet ended/destroyed.</div></a>
<a class="vael-api-toc-item" href="#getdefaulthighwatermark"><div class="vael-api-toc-name"><code>getDefaultHighWaterMark</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Return the default high-water mark used for new streams.</div></a>
<a class="vael-api-toc-item" href="#setdefaulthighwatermark"><div class="vael-api-toc-name"><code>setDefaultHighWaterMark</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Change the default high-water mark used for subsequently constructed streams.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#stream"><div class="vael-api-toc-name"><code>Stream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Base class for Node-compatible streams with event-emitter capabilities.</div></a>
<a class="vael-api-toc-item" href="#readable"><div class="vael-api-toc-name"><code>Readable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Node-compatible readable stream.</div></a>
<a class="vael-api-toc-item" href="#writable"><div class="vael-api-toc-name"><code>Writable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Node-compatible writable stream.</div></a>
<a class="vael-api-toc-item" href="#duplex"><div class="vael-api-toc-name"><code>Duplex</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Node-compatible bidirectional <code>Duplex</code> stream implementing both <code>Readable</code> and <code>Writable</code>.</div></a>
<a class="vael-api-toc-item" href="#transform"><div class="vael-api-toc-name"><code>Transform</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Duplex stream whose output is computed from its input.</div></a>
<a class="vael-api-toc-item" href="#passthrough"><div class="vael-api-toc-name"><code>PassThrough</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Trivial <code>Transform</code> implementation passing input bytes or objects directly to output.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (11)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#abortsignallike"><div class="vael-api-toc-name"><code>AbortSignalLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Minimal abort-signal contract accepted by stream options and <code>addAbortSignal</code>.</div></a>
<a class="vael-api-toc-item" href="#streamoptions"><div class="vael-api-toc-name"><code>StreamOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Common stream options shared by <code>Readable</code>, <code>Writable</code>, <code>Duplex</code>, and <code>Transform</code>.</div></a>
<a class="vael-api-toc-item" href="#readableoptions"><div class="vael-api-toc-name"><code>ReadableOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new Readable(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#writableoptions"><div class="vael-api-toc-name"><code>WritableOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new Writable(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#duplexoptions"><div class="vael-api-toc-name"><code>DuplexOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new Duplex(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#transformoptions"><div class="vael-api-toc-name"><code>TransformOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new Transform(options)</code> and <code>new PassThrough(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#finishedoptions"><div class="vael-api-toc-name"><code>FinishedOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>finished()</code>.</div></a>
<a class="vael-api-toc-item" href="#pipelineoptions"><div class="vael-api-toc-name"><code>PipelineOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>promises.pipeline()</code>.</div></a>
<a class="vael-api-toc-item" href="#bloblike"><div class="vael-api-toc-name"><code>BlobLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Minimal <code>Blob</code> structural interface returned by <code>stream.consumers.blob()</code>.</div></a>
<a class="vael-api-toc-item" href="#streampromises"><div class="vael-api-toc-name"><code>StreamPromises</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Promise-based stream helpers exposed as <code>stream.promises</code> (<code>node:stream/promises</code>).</div></a>
<a class="vael-api-toc-item" href="#streamconsumers"><div class="vael-api-toc-name"><code>StreamConsumers</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Stream consumption helpers exposed as <code>stream.consumers</code> (<code>node:stream/consumers</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#promises"><div class="vael-api-toc-name"><code>promises</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Promise-based stream utilities (<code>node:stream/promises</code>).</div></a>
<a class="vael-api-toc-item" href="#consumers"><div class="vael-api-toc-name"><code>consumers</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Stream consumer utilities (<code>node:stream/consumers</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export: the <code>Stream</code> base class with all stream constructors and helpers attached.</div></a>
</div></div>
</div>

## Functions

### pipeline

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> pipeline(...streams: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span>;</code></pre>

Pipe an ordered sequence of streams together, propagating errors and
invoking the trailing callback upon completion.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...streams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td>Streams and transforms ending with a completion callback.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code> — The final destination stream.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { PassThrough, Readable, pipeline } from "node:stream";

pipeline(Readable.from(["hello"]), new PassThrough(), (err) => {
  if (err) console.error(err);
});
```

```ts
import { PassThrough, Readable, Transform, pipeline } from "node:stream";

const upper = new Transform({
  transform(chunk, _enc, cb) { cb(null, String(chunk).toUpperCase()); },
});
pipeline(Readable.from(["hi"]), upper, new PassThrough(), (err) => {
  console.log("done", err ?? "ok");
});
```

### finished

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> finished(
  stream: <span class="vael-tok-kw">unknown</span>,
  callback: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
): () =&gt; <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> finished(
  stream: <span class="vael-tok-kw">unknown</span>,
  options: <a class="vael-type-link" href="#finishedoptions">FinishedOptions</a>,
  callback: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
): () =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Register `callback` to be notified when `stream` is no longer readable,
writable, or has errored or closed prematurely.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>finished(stream, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Stream to observe.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Completion callback <code>(err?: Error | null) =&gt; void</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code> — Cleanup function removing the registered listeners.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>finished(stream, options, callback)</code></div><p>Register <code>callback</code> with explicit <code>options</code> to be notified when <code>stream</code> finishes.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Stream to observe.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#finishedoptions">FinishedOptions</a></code></td><td>Completion observation options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Completion callback <code>(err?: Error | null) =&gt; void</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code> — Cleanup function removing the registered listeners.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { PassThrough, finished } from "node:stream";

const pass = new PassThrough();
const cleanup = finished(pass, (err) => {
  console.log("finished", err ?? "ok");
});
pass.end("data");
```

```ts
import { PassThrough, finished } from "node:stream";

const ac = new AbortController();
const pass = new PassThrough();
finished(pass, { signal: ac.signal, writable: true }, (err) => {
  console.log(err?.message ?? "closed");
});
```

### compose

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> compose(...streams: <span class="vael-tok-kw">any</span>[]): <a class="vael-type-link" href="#duplex">Duplex</a>;</code></pre>

Compose two or more streams or transform functions into a single `Duplex` stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...streams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td>Ordered pipeline stages to compose.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#duplex">Duplex</a></code> — Composed <code>Duplex</code> stream.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough, Transform, compose } from "node:stream";

const upper = new Transform({
  transform(chunk, _enc, cb) { cb(null, String(chunk).toUpperCase()); },
});
const composed = compose(upper, new PassThrough());
composed.end("hello");
```

### addAbortSignal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> addAbortSignal&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#stream">Stream</a>&gt;(signal: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>, stream: T): T;</code></pre>

Attach an `AbortSignal` to `stream` so aborting destroys `stream` with an `AbortError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Abort signal to observe.</td></tr><tr><td><code>stream</code></td><td><code class="vael-type-inline">T</code></td><td>Target stream to destroy on abort.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code> — The same <code>stream</code> instance.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough, addAbortSignal } from "node:stream";

const ac = new AbortController();
const pass = addAbortSignal(ac.signal, new PassThrough());
ac.abort();
console.log(pass.destroyed);
```

### isErrored

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isErrored(stream: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `stream` has encountered an error.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Stream instance to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>stream</code> is in an errored state.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough, isErrored } from "node:stream";

const pass = new PassThrough();
console.log(isErrored(pass)); // false
```

### isReadable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isReadable(stream: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `stream` is readable and not yet ended/destroyed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Stream instance to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>stream</code> is readable.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable, isReadable } from "node:stream";

const r = Readable.from(["hi"]);
console.log(isReadable(r)); // true
```

### isWritable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isWritable(stream: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `stream` is writable and not yet ended/destroyed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Stream instance to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>stream</code> is writable.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough, isWritable } from "node:stream";

const pass = new PassThrough();
console.log(isWritable(pass)); // true
```

### getDefaultHighWaterMark

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getDefaultHighWaterMark(objectMode?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Return the default high-water mark used for new streams.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>objectMode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Select the object-mode default (<code>16</code>) instead of the byte default (<code>16384</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — The current default high-water mark.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getDefaultHighWaterMark } from "node:stream";

console.log(getDefaultHighWaterMark()); // 16384
console.log(getDefaultHighWaterMark(true)); // 16
```

### setDefaultHighWaterMark

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setDefaultHighWaterMark(objectMode: <span class="vael-tok-kw">boolean</span>, value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Change the default high-water mark used for subsequently constructed streams.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>objectMode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Select the object-mode default instead of the byte default.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Non-negative integer high-water mark.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>value</code> is not a number.</li><li><code>RangeError</code> — when <code>value</code> is not a non-negative integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getDefaultHighWaterMark, setDefaultHighWaterMark } from "node:stream";

setDefaultHighWaterMark(false, 32768);
console.log(getDefaultHighWaterMark()); // 32768
```

## Classes

### Stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Stream {
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> Stream: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stream">Stream</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> Readable: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readable">Readable</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> Writable: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#writable">Writable</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> Duplex: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#duplex">Duplex</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> Transform: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#transform">Transform</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> PassThrough: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#passthrough">PassThrough</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> pipeline: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#pipeline">pipeline</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> finished: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#finished">finished</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> compose: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#compose">compose</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> addAbortSignal: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#addabortsignal">addAbortSignal</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> isErrored: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#iserrored">isErrored</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> isReadable: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isreadable">isReadable</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> isWritable: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#iswritable">isWritable</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> getDefaultHighWaterMark: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getdefaulthighwatermark">getDefaultHighWaterMark</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> setDefaultHighWaterMark: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setdefaulthighwatermark">setDefaultHighWaterMark</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> promises: <a class="vael-type-link" href="#streampromises">StreamPromises</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> consumers: <a class="vael-type-link" href="#streamconsumers">StreamConsumers</a>;
  addListener(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  removeListener(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  removeAllListeners(eventName?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <span class="vael-tok-kw">this</span>;
  setMaxListeners(n: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;
  getMaxListeners(): <span class="vael-tok-kw">number</span>;
  listeners(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>&gt;;
  rawListeners(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>&gt;;
  emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
  listenerCount(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener?: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">number</span>;
  prependListener(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  prependOnceListener(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  eventNames(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>&gt;;
  pipe&lt;T <span class="vael-tok-kw">extends</span> { write(chunk: <span class="vael-tok-kw">any</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span>; end(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span> }&gt;(
      destination: T,
      options?: { end?: <span class="vael-tok-kw">boolean</span> },
    ): T;
}</code></pre>

Base class for Node-compatible streams with event-emitter capabilities.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>Stream</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stream">Stream</a></code></td><td>Self-reference to <code>Stream</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Readable</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readable">Readable</a></code></td><td><code>Readable</code> stream class.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Writable</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#writable">Writable</a></code></td><td><code>Writable</code> stream class.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Duplex</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#duplex">Duplex</a></code></td><td><code>Duplex</code> stream class.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Transform</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#transform">Transform</a></code></td><td><code>Transform</code> stream class.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>PassThrough</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#passthrough">PassThrough</a></code></td><td><code>PassThrough</code> stream class.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>pipeline</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#pipeline">pipeline</a></code></td><td>Callback-based <code>pipeline</code> helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>finished</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#finished">finished</a></code></td><td>Callback-based <code>finished</code> helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>compose</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#compose">compose</a></code></td><td>Stream composition helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>addAbortSignal</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#addabortsignal">addAbortSignal</a></code></td><td>AbortSignal attachment helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>isErrored</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#iserrored">isErrored</a></code></td><td>Check whether a stream has errored.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>isReadable</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isreadable">isReadable</a></code></td><td>Check whether a stream is readable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>isWritable</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#iswritable">isWritable</a></code></td><td>Check whether a stream is writable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>getDefaultHighWaterMark</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getdefaulthighwatermark">getDefaultHighWaterMark</a></code></td><td>Get the default high-water mark for byte or object mode.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>setDefaultHighWaterMark</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setdefaulthighwatermark">setDefaultHighWaterMark</a></code></td><td>Set the default high-water mark for byte or object mode.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>promises</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streampromises">StreamPromises</a></code></td><td>Promise-based stream helpers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>consumers</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streamconsumers">StreamConsumers</a></code></td><td>Stream consumer helpers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Stream.addListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>addListener(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const s = new PassThrough();
s.addListener("close", () => console.log("closed"));
```

#### Stream.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const s = new PassThrough();
s.on("data", (chunk) => console.log(chunk));
```

#### Stream.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const s = new PassThrough();
s.once("end", () => console.log("ended"));
```

#### Stream.removeListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>removeListener(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const s = new PassThrough();
const fn = () => {};
s.on("data", fn);
s.removeListener("data", fn);
```

#### Stream.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Alias for `removeListener`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const s = new PassThrough();
const fn = () => {};
s.on("data", fn);
s.off("data", fn);
```

#### Stream.removeAllListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>removeAllListeners(eventName?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove all listeners or listeners for `eventName`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const s = new PassThrough();
s.on("data", () => {});
s.removeAllListeners("data");
```

#### Stream.setMaxListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setMaxListeners(n: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set maximum listener count.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const s = new PassThrough();
s.setMaxListeners(20);
```

#### Stream.getMaxListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getMaxListeners(): <span class="vael-tok-kw">number</span>;</code></pre>

Get maximum listener count.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const s = new PassThrough();
console.log(s.getMaxListeners());
```

#### Stream.listeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>listeners(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>&gt;;</code></pre>

Return registered listeners for `eventName`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const s = new PassThrough();
s.on("data", () => {});
console.log(s.listeners("data").length);
```

#### Stream.rawListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>rawListeners(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>&gt;;</code></pre>

Return raw listener wrappers for `eventName`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const s = new PassThrough();
s.once("end", () => {});
console.log(s.rawListeners("end").length);
```

#### Stream.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Emit an event synchronously.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Stream } from "node:stream";

const s = new Stream();
s.on("ping", (v) => console.log(v));
s.emit("ping", "ok");
```

#### Stream.listenerCount

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>listenerCount(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener?: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Return listener count for `eventName`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const s = new PassThrough();
s.on("data", () => {});
console.log(s.listenerCount("data")); // 1
```

#### Stream.prependListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>prependListener(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Prepend an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const s = new PassThrough();
s.prependListener("data", (chunk) => console.log("first", chunk));
```

#### Stream.prependOnceListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>prependOnceListener(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Prepend a one-time event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const s = new PassThrough();
s.prependOnceListener("end", () => console.log("first end"));
```

#### Stream.eventNames

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>eventNames(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>&gt;;</code></pre>

Return all registered event names.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const s = new PassThrough();
s.on("data", () => {});
console.log(s.eventNames());
```

#### Stream.pipe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pipe&lt;T <span class="vael-tok-kw">extends</span> { write(chunk: <span class="vael-tok-kw">any</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span>; end(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span> }&gt;(
  destination: T,
  options?: { end?: <span class="vael-tok-kw">boolean</span> },
): T;</code></pre>

Pipe output from this stream into `destination`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>destination</code></td><td><code class="vael-type-inline">T</code></td><td>Target writable stream.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ end?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional <code>{ end }</code> piping flag.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code> — <code>destination</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough, Readable } from "node:stream";

const src = Readable.from(["hello"]);
const dst = new PassThrough();
src.pipe(dst);
```

### Readable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Readable <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#stream">Stream</a> {
  <span class="vael-tok-kw">readonly</span> readable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> readableEnded: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> readableFlowing: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> readableHighWaterMark: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> readableLength: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> readableObjectMode: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> readableAborted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> readableDidRead: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> readableEncoding: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> destroyed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> errored: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#readableoptions">ReadableOptions</a>);
  _read(size: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  read(size?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">any</span>;
  setEncoding(encoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  pause(): <span class="vael-tok-kw">this</span>;
  resume(): <span class="vael-tok-kw">this</span>;
  isPaused(): <span class="vael-tok-kw">boolean</span>;
  unpipe(destination?: <a class="vael-type-link" href="#writable">Writable</a>): <span class="vael-tok-kw">this</span>;
  unshift(chunk: <span class="vael-tok-kw">any</span>, encoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  push(chunk: <span class="vael-tok-kw">any</span>, encoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;
  [Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  map&lt;R&gt;(mapper: (chunk: <span class="vael-tok-kw">any</span>) =&gt; R | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;): <a class="vael-type-link" href="#readable">Readable</a>;
  filter(predicate: (chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link" href="#readable">Readable</a>;
  flatMap&lt;R&gt;(mapper: (chunk: <span class="vael-tok-kw">any</span>) =&gt; R | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;): <a class="vael-type-link" href="#readable">Readable</a>;
  take(limit: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#readable">Readable</a>;
  drop(n: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#readable">Readable</a>;
  forEach(fn: (chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  toArray(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">any</span>[]&gt;;
  some(predicate: (chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  find(predicate: (chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">any</span>&gt;;
  every(predicate: (chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  reduce&lt;R&gt;(reducer: (acc: R, chunk: <span class="vael-tok-kw">any</span>) =&gt; R | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;, initialValue?: R): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;;
  <span class="vael-tok-kw">static</span> from(
      iterable: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<span class="vael-tok-kw">any</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">any</span>&gt;,
      options?: <a class="vael-type-link" href="#readableoptions">ReadableOptions</a>,
    ): <a class="vael-type-link" href="#readable">Readable</a>;
  <span class="vael-tok-kw">static</span> toWeb(streamReadable: <a class="vael-type-link" href="#readable">Readable</a>): <span class="vael-tok-kw">unknown</span>;
  <span class="vael-tok-kw">static</span> fromWeb(readableStream: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#readableoptions">ReadableOptions</a>): <a class="vael-type-link" href="#readable">Readable</a>;
}</code></pre>

Node-compatible readable stream.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#readableoptions">ReadableOptions</a>);</code></pre>

Construct a `Readable` stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readableoptions">ReadableOptions</a></code></td><td>Optional stream configuration.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const r = new Readable({
  read() {
    this.push("chunk");
    this.push(null);
  },
});
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>readable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream is currently readable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>readableEnded</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>&quot;end&quot;</code> has been emitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>readableFlowing</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span></code></td><td>Current flowing mode state (<code>null</code>, <code>true</code>, or <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>readableHighWaterMark</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Configured buffer high-water mark.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>readableLength</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes or objects currently buffered.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>readableObjectMode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream operates in object mode.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>readableAborted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream was destroyed with an error (including abort).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>readableDidRead</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether any chunk has been read or delivered by this stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>readableEncoding</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Encoding set through <code>setEncoding()</code>, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>destroyed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>destroy()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>errored</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span></code></td><td>Error passed to <code>destroy(err)</code>, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>&quot;close&quot;</code> has been emitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Readable._read

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>_read(size: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Internal read hook overridden by subclasses.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

class MyReadable extends Readable {
  override _read(_size: number): void {
    this.push("data");
    this.push(null);
  }
}
```

#### Readable.read

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>read(size?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">any</span>;</code></pre>

Pull up to `size` bytes/objects from the internal buffer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const r = Readable.from(["abcdef"]);
console.log(r.read());
```

#### Readable.setEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setEncoding(encoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set character encoding used to decode emitted chunks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const r = Readable.from([new Uint8Array([104, 105])]);
r.setEncoding("utf8");
```

#### Readable.pause

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pause(): <span class="vael-tok-kw">this</span>;</code></pre>

Switch out of flowing mode and pause `"data"` events.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const r = Readable.from(["a", "b"]);
r.pause();
console.log(r.isPaused()); // true
```

#### Readable.resume

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resume(): <span class="vael-tok-kw">this</span>;</code></pre>

Switch into flowing mode and resume `"data"` events.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const r = Readable.from(["a", "b"]);
r.pause();
r.resume();
```

#### Readable.isPaused

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isPaused(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the stream is currently paused.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const r = Readable.from(["a"]);
console.log(r.isPaused());
```

#### Readable.unpipe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unpipe(destination?: <a class="vael-type-link" href="#writable">Writable</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Detach one or all piped destinations.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>destination</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writable">Writable</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough, Readable } from "node:stream";

const src = Readable.from(["hello"]);
const dst = new PassThrough();
src.pipe(dst);
src.unpipe(dst);
```

#### Readable.unshift

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unshift(chunk: <span class="vael-tok-kw">any</span>, encoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Push `chunk` back to the front of the read queue.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const r = new Readable({ read() {} });
r.push("world");
r.unshift("hello ");
```

#### Readable.push

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>push(chunk: <span class="vael-tok-kw">any</span>, encoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Push `chunk` into the read queue (`null` signals EOF).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const r = new Readable({ read() {} });
r.push("hello");
r.push(null);
```

#### Readable.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Destroy the stream and optionally emit `"error"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const r = Readable.from(["data"]);
r.destroy();
```

#### Readable.[Symbol.asyncIterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;;</code></pre>

Iterate asynchronously over emitted chunks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

for await (const chunk of Readable.from(["a", "b"])) {
  console.log(chunk);
}
```

#### Readable.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Destroy this stream when the surrounding `using` block exits.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const r = Readable.from(["x"]);
await r[Symbol.asyncDispose]();
console.log(r.destroyed);
```

#### Readable.map

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>map&lt;R&gt;(mapper: (chunk: <span class="vael-tok-kw">any</span>) =&gt; R | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;): <a class="vael-type-link" href="#readable">Readable</a>;</code></pre>

Map each chunk through `mapper` into a new `Readable`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>mapper</code></td><td><code class="vael-type-inline">(chunk: <span class="vael-tok-kw">any</span>) =&gt; R | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;</code></td><td>Chunk mapper (may be async).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readable">Readable</a></code> — New readable stream of mapped chunks.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const doubled = Readable.from([1, 2]).map((n) => n * 2);
console.log(await doubled.toArray());
```

#### Readable.filter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>filter(predicate: (chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link" href="#readable">Readable</a>;</code></pre>

Keep only chunks accepted by `predicate`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>predicate</code></td><td><code class="vael-type-inline">(chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></td><td>Chunk predicate (may be async).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readable">Readable</a></code> — New readable stream of kept chunks.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const evens = Readable.from([1, 2, 3]).filter((n) => n % 2 === 0);
console.log(await evens.toArray());
```

#### Readable.flatMap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>flatMap&lt;R&gt;(mapper: (chunk: <span class="vael-tok-kw">any</span>) =&gt; R | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;): <a class="vael-type-link" href="#readable">Readable</a>;</code></pre>

Map each chunk to zero or more chunks flattened into a new `Readable`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>mapper</code></td><td><code class="vael-type-inline">(chunk: <span class="vael-tok-kw">any</span>) =&gt; R | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;</code></td><td>Chunk mapper returning values or iterables.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readable">Readable</a></code> — New readable stream of flattened chunks.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const flat = Readable.from([[1, 2], [3]]).flatMap((xs) => xs);
console.log(await flat.toArray());
```

#### Readable.take

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>take(limit: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#readable">Readable</a>;</code></pre>

Emit at most `limit` chunks, then finish.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>limit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of chunks.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readable">Readable</a></code> — New readable stream limited to <code>limit</code> chunks.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const first = Readable.from([1, 2, 3]).take(2);
console.log(await first.toArray());
```

#### Readable.drop

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>drop(n: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#readable">Readable</a>;</code></pre>

Skip the first `n` chunks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of chunks to skip.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readable">Readable</a></code> — New readable stream without the first <code>n</code> chunks.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const rest = Readable.from([1, 2, 3]).drop(1);
console.log(await rest.toArray());
```

#### Readable.forEach

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>forEach(fn: (chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Invoke `fn` for every chunk.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Chunk consumer (may be async).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the stream ends.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

await Readable.from(["a", "b"]).forEach((c) => console.log(c));
```

#### Readable.toArray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>toArray(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">any</span>[]&gt;;</code></pre>

Collect every chunk into an array.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">any</span>[]&gt;</code> — Promise resolving with all chunks.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

console.log(await Readable.from([1, 2]).toArray());
```

#### Readable.some

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>some(predicate: (chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Resolve `true` when any chunk satisfies `predicate`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>predicate</code></td><td><code class="vael-type-inline">(chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></td><td>Chunk predicate (may be async).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving with the match result.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

console.log(await Readable.from([1, 2]).some((n) => n === 2));
```

#### Readable.find

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>find(predicate: (chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">any</span>&gt;;</code></pre>

Resolve with the first chunk satisfying `predicate`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>predicate</code></td><td><code class="vael-type-inline">(chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></td><td>Chunk predicate (may be async).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">any</span>&gt;</code> — Promise resolving with the chunk or <code>undefined</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

console.log(await Readable.from([1, 2]).find((n) => n === 2));
```

#### Readable.every

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>every(predicate: (chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Resolve `true` when every chunk satisfies `predicate`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>predicate</code></td><td><code class="vael-type-inline">(chunk: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></td><td>Chunk predicate (may be async).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving with the match result.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

console.log(await Readable.from([2, 4]).every((n) => n % 2 === 0));
```

#### Readable.reduce

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>reduce&lt;R&gt;(reducer: (acc: R, chunk: <span class="vael-tok-kw">any</span>) =&gt; R | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;, initialValue?: R): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;;</code></pre>

Reduce chunks with `reducer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reducer</code></td><td><code class="vael-type-inline">(acc: R, chunk: <span class="vael-tok-kw">any</span>) =&gt; R | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;</code></td><td>Accumulator callback (may be async).</td></tr><tr><td><code>initialValue</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">R</code></td><td>Initial accumulator value.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;</code> — Promise resolving with the final accumulator.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const total = await Readable.from([1, 2, 3]).reduce((a, n) => a + n, 0);
console.log(total); // 6
```

#### Readable.from

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> from(
  iterable: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<span class="vael-tok-kw">any</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">any</span>&gt;,
  options?: <a class="vael-type-link" href="#readableoptions">ReadableOptions</a>,
): <a class="vael-type-link" href="#readable">Readable</a>;</code></pre>

Create a `Readable` stream from an iterable or async iterable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>iterable</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<span class="vael-tok-kw">any</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">any</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readableoptions">ReadableOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readable">Readable</a></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Readable } from "node:stream";

const r = Readable.from(["one", "two"]);
for await (const item of r) {
  console.log(item);
}
```

```ts
import { Readable } from "node:stream";

async function* gen() {
  yield "async-chunk";
}
const r = Readable.from(gen(), { objectMode: true });
```

#### Readable.toWeb

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> toWeb(streamReadable: <a class="vael-type-link" href="#readable">Readable</a>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Convert a `Readable` into a WHATWG `ReadableStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>streamReadable</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readable">Readable</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";

const webStream = Readable.toWeb(Readable.from(["hello"]));
console.log(webStream);
```

#### Readable.fromWeb

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> fromWeb(readableStream: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#readableoptions">ReadableOptions</a>): <a class="vael-type-link" href="#readable">Readable</a>;</code></pre>

Convert a WHATWG `ReadableStream` into a Node `Readable`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>readableStream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readableoptions">ReadableOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readable">Readable</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "node:stream";
import { ReadableStream } from "node:stream/web";

const webStream = ReadableStream.from(["hello"]);
const nodeReadable = Readable.fromWeb(webStream);
```

### Writable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Writable <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#stream">Stream</a> {
  <span class="vael-tok-kw">readonly</span> writable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableEnded: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableFinished: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableHighWaterMark: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> writableLength: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> writableObjectMode: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableCorked: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> writableAborted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableNeedDrain: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> destroyed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> errored: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#writableoptions">WritableOptions</a>);
  _write(
      chunk: <span class="vael-tok-kw">any</span>,
      encoding: <span class="vael-tok-kw">string</span>,
      callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">void</span>;
  write(chunk: <span class="vael-tok-kw">any</span>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  write(
      chunk: <span class="vael-tok-kw">any</span>,
      encoding: <span class="vael-tok-kw">string</span>,
      callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">boolean</span>;
  end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  end(chunk: <span class="vael-tok-kw">any</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  end(chunk: <span class="vael-tok-kw">any</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  cork(): <span class="vael-tok-kw">void</span>;
  uncork(): <span class="vael-tok-kw">void</span>;
  setDefaultEncoding(encoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;
  <span class="vael-tok-kw">static</span> toWeb(streamWritable: <a class="vael-type-link" href="#writable">Writable</a>): <span class="vael-tok-kw">unknown</span>;
  <span class="vael-tok-kw">static</span> fromWeb(writableStream: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#writableoptions">WritableOptions</a>): <a class="vael-type-link" href="#writable">Writable</a>;
}</code></pre>

Node-compatible writable stream.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#writableoptions">WritableOptions</a>);</code></pre>

Construct a `Writable` stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writableoptions">WritableOptions</a></code></td><td>Optional stream configuration.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Writable } from "node:stream";

const chunks: unknown[] = [];
const w = new Writable({
  write(chunk, _enc, cb) {
    chunks.push(chunk);
    cb();
  },
});
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>writable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream is currently writable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableEnded</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>end()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableFinished</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>&quot;finish&quot;</code> has been emitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableHighWaterMark</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Configured buffer high-water mark.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableLength</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes or objects currently queued for writing.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableObjectMode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream operates in object mode.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableCorked</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Nesting depth of <code>cork()</code> calls.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableAborted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the writable side was destroyed with an error.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>writableNeedDrain</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>write()</code> last returned <code>false</code> and <code>&quot;drain&quot;</code> has not yet fired.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>destroyed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>destroy()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>errored</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span></code></td><td>Error passed to <code>destroy(err)</code>, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>&quot;close&quot;</code> has been emitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Writable._write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>_write(
  chunk: <span class="vael-tok-kw">any</span>,
  encoding: <span class="vael-tok-kw">string</span>,
  callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Internal write hook overridden by subclasses.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Writable } from "node:stream";

class LogWritable extends Writable {
  override _write(chunk: unknown, _enc: string, cb: (err?: Error | null) => void): void {
    console.log(String(chunk));
    cb();
  }
}
```

#### Writable.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(chunk: <span class="vael-tok-kw">any</span>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
write(
  chunk: <span class="vael-tok-kw">any</span>,
  encoding: <span class="vael-tok-kw">string</span>,
  callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">boolean</span>;</code></pre>

Write `chunk` to the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>write(chunk, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>write(chunk, encoding, callback?)</code></div><p>Write <code>chunk</code> with explicit string <code>encoding</code> to the stream.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { PassThrough } from "node:stream";

const w = new PassThrough();
w.write("hello");
w.end();
```

```ts
import { PassThrough } from "node:stream";

const w = new PassThrough();
w.write("hello", "utf8", () => console.log("written"));
w.end();
```

#### Writable.end

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
end(chunk: <span class="vael-tok-kw">any</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
end(chunk: <span class="vael-tok-kw">any</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Signal that no more data will be written.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>end(callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>end(chunk, callback?)</code></div><p>Write a final <code>chunk</code> and close the writable stream.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>end(chunk, encoding, callback?)</code></div><p>Write a final <code>chunk</code> with <code>encoding</code> and close the writable stream.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { PassThrough } from "node:stream";

const w = new PassThrough();
w.end(() => console.log("finished"));
```

```ts
import { PassThrough } from "node:stream";

const w = new PassThrough();
w.end("final chunk", "utf8", () => console.log("done"));
```

#### Writable.cork

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>cork(): <span class="vael-tok-kw">void</span>;</code></pre>

Buffer subsequent writes in memory until `uncork()` is called.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const w = new PassThrough();
w.cork();
w.write("a");
w.write("b");
w.uncork();
```

#### Writable.uncork

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>uncork(): <span class="vael-tok-kw">void</span>;</code></pre>

Flush all writes buffered since `cork()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const w = new PassThrough();
w.cork();
w.write("buffered");
w.uncork();
```

#### Writable.setDefaultEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setDefaultEncoding(encoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the default string encoding for `write()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const w = new PassThrough();
w.setDefaultEncoding("utf8");
```

#### Writable.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Destroy the stream and optionally emit `"error"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const w = new PassThrough();
w.destroy();
```

#### Writable.toWeb

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> toWeb(streamWritable: <a class="vael-type-link" href="#writable">Writable</a>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Convert a `Writable` into a WHATWG `WritableStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>streamWritable</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writable">Writable</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough, Writable } from "node:stream";

const webWritable = Writable.toWeb(new PassThrough());
console.log(webWritable);
```

#### Writable.fromWeb

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> fromWeb(writableStream: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#writableoptions">WritableOptions</a>): <a class="vael-type-link" href="#writable">Writable</a>;</code></pre>

Convert a WHATWG `WritableStream` into a Node `Writable`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>writableStream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writableoptions">WritableOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#writable">Writable</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Writable } from "node:stream";
import { WritableStream } from "node:stream/web";

const webWritable = new WritableStream();
const nodeWritable = Writable.fromWeb(webWritable);
```

### Duplex

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Duplex <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#readable">Readable</a> {
  <span class="vael-tok-kw">readonly</span> writable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableEnded: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableFinished: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableHighWaterMark: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> writableLength: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> writableObjectMode: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableCorked: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> writableAborted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableNeedDrain: <span class="vael-tok-kw">boolean</span>;
  allowHalfOpen: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#duplexoptions">DuplexOptions</a>);
  _write(
      chunk: <span class="vael-tok-kw">any</span>,
      encoding: <span class="vael-tok-kw">string</span>,
      callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">void</span>;
  write(chunk: <span class="vael-tok-kw">any</span>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  write(
      chunk: <span class="vael-tok-kw">any</span>,
      encoding: <span class="vael-tok-kw">string</span>,
      callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">boolean</span>;
  end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  end(chunk: <span class="vael-tok-kw">any</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  end(chunk: <span class="vael-tok-kw">any</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  cork(): <span class="vael-tok-kw">void</span>;
  uncork(): <span class="vael-tok-kw">void</span>;
  setDefaultEncoding(encoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  <span class="vael-tok-kw">static</span> from(src: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#duplex">Duplex</a>;
  <span class="vael-tok-kw">static</span> toWeb(streamDuplex: <a class="vael-type-link" href="#duplex">Duplex</a>): { readable: <span class="vael-tok-kw">unknown</span>; writable: <span class="vael-tok-kw">unknown</span> };
  <span class="vael-tok-kw">static</span> fromWeb(
      pair: { readable: <span class="vael-tok-kw">unknown</span>; writable: <span class="vael-tok-kw">unknown</span> },
      options?: <a class="vael-type-link" href="#duplexoptions">DuplexOptions</a>,
    ): <a class="vael-type-link" href="#duplex">Duplex</a>;
}</code></pre>

Node-compatible bidirectional `Duplex` stream implementing both `Readable` and `Writable`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#duplexoptions">DuplexOptions</a>);</code></pre>

Construct a `Duplex` stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#duplexoptions">DuplexOptions</a></code></td><td>Optional duplex stream configuration.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Duplex } from "node:stream";

const d = new Duplex({
  read() {
    this.push(null);
  },
  write(_chunk, _enc, cb) {
    cb();
  },
});
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>writable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the writable side is currently writable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableEnded</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>end()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableFinished</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>&quot;finish&quot;</code> has been emitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableHighWaterMark</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Writable high-water mark.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableLength</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Queued bytes or objects on the writable side.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableObjectMode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the writable side operates in object mode.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableCorked</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Nesting depth of <code>cork()</code> calls.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableAborted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the writable side was destroyed with an error.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>writableNeedDrain</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>write()</code> last returned <code>false</code> and <code>&quot;drain&quot;</code> has not yet fired.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>allowHalfOpen</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether half-open mode is enabled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Duplex._write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>_write(
  chunk: <span class="vael-tok-kw">any</span>,
  encoding: <span class="vael-tok-kw">string</span>,
  callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Internal write hook overridden by subclasses.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Duplex } from "node:stream";

class EchoDuplex extends Duplex {
  override _read(_size: number): void {}
  override _write(chunk: unknown, _enc: string, cb: (err?: Error | null) => void): void {
    this.push(chunk);
    cb();
  }
}
```

#### Duplex.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(chunk: <span class="vael-tok-kw">any</span>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
write(
  chunk: <span class="vael-tok-kw">any</span>,
  encoding: <span class="vael-tok-kw">string</span>,
  callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">boolean</span>;</code></pre>

Write `chunk` to the writable side.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>write(chunk, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>write(chunk, encoding, callback?)</code></div><p>Write <code>chunk</code> with explicit <code>encoding</code> to the writable side.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { PassThrough } from "node:stream";

const d = new PassThrough();
d.write("ping");
```

```ts
import { PassThrough } from "node:stream";

const d = new PassThrough();
d.write("ping", "utf8", () => console.log("sent"));
```

#### Duplex.end

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
end(chunk: <span class="vael-tok-kw">any</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
end(chunk: <span class="vael-tok-kw">any</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

End the writable side of the duplex stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>end(callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>end(chunk, callback?)</code></div><p>Write a final <code>chunk</code> and end the writable side.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>end(chunk, encoding, callback?)</code></div><p>Write a final <code>chunk</code> with <code>encoding</code> and end the writable side.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { PassThrough } from "node:stream";

const d = new PassThrough();
d.end();
```

```ts
import { PassThrough } from "node:stream";

const d = new PassThrough();
d.end("last", "utf8", () => console.log("ended"));
```

#### Duplex.cork

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>cork(): <span class="vael-tok-kw">void</span>;</code></pre>

Buffer subsequent writes until `uncork()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const d = new PassThrough();
d.cork();
d.write("a");
d.uncork();
```

#### Duplex.uncork

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>uncork(): <span class="vael-tok-kw">void</span>;</code></pre>

Flush buffered writes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const d = new PassThrough();
d.cork();
d.write("a");
d.uncork();
```

#### Duplex.setDefaultEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setDefaultEncoding(encoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the default string encoding for `write()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const d = new PassThrough();
d.setDefaultEncoding("utf8");
```

#### Duplex.from

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> from(src: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#duplex">Duplex</a>;</code></pre>

Create a `Duplex` stream from a string, buffer, iterable (or async-iterable
factory function), `Blob`, web `ReadableStream`, or `{ readable, writable }` pair.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#duplex">Duplex</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Duplex } from "node:stream";

const d = Duplex.from("hello");
for await (const chunk of d) {
  console.log(chunk);
}
```

#### Duplex.toWeb

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> toWeb(streamDuplex: <a class="vael-type-link" href="#duplex">Duplex</a>): { readable: <span class="vael-tok-kw">unknown</span>; writable: <span class="vael-tok-kw">unknown</span> };</code></pre>

Convert a `Duplex` into a `{ readable, writable }` WHATWG pair.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>streamDuplex</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#duplex">Duplex</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ readable: <span class="vael-tok-kw">unknown</span>; writable: <span class="vael-tok-kw">unknown</span> }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Duplex, PassThrough } from "node:stream";

const pair = Duplex.toWeb(new PassThrough());
console.log(pair.readable, pair.writable);
```

#### Duplex.fromWeb

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> fromWeb(
  pair: { readable: <span class="vael-tok-kw">unknown</span>; writable: <span class="vael-tok-kw">unknown</span> },
  options?: <a class="vael-type-link" href="#duplexoptions">DuplexOptions</a>,
): <a class="vael-type-link" href="#duplex">Duplex</a>;</code></pre>

Convert a `{ readable, writable }` WHATWG pair into a `Duplex`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pair</code></td><td><code class="vael-type-inline">{ readable: <span class="vael-tok-kw">unknown</span>; writable: <span class="vael-tok-kw">unknown</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#duplexoptions">DuplexOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#duplex">Duplex</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Duplex } from "node:stream";
import { TransformStream } from "node:stream/web";

const ts = new TransformStream();
const d = Duplex.fromWeb({ readable: ts.readable, writable: ts.writable });
```

### Transform

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Transform <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#duplex">Duplex</a> {
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#transformoptions">TransformOptions</a>);
  _transform(
      chunk: <span class="vael-tok-kw">any</span>,
      encoding: <span class="vael-tok-kw">string</span>,
      callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, data?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">void</span>;
  _flush(callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, data?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Duplex stream whose output is computed from its input.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#transformoptions">TransformOptions</a>);</code></pre>

Construct a `Transform` stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transformoptions">TransformOptions</a></code></td><td>Optional transform hooks and stream configuration.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Transform } from "node:stream";

const upper = new Transform({
  transform(chunk, _enc, cb) {
    cb(null, String(chunk).toUpperCase());
  },
});
```

<div class="vael-api-sublabel">Methods</div>

#### Transform._transform

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>_transform(
  chunk: <span class="vael-tok-kw">any</span>,
  encoding: <span class="vael-tok-kw">string</span>,
  callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, data?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Internal transform hook overridden by subclasses.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, data?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Transform } from "node:stream";

class UpperTransform extends Transform {
  override _transform(chunk: unknown, _enc: string, cb: (err?: Error | null, data?: unknown) => void): void {
    cb(null, String(chunk).toUpperCase());
  }
}
```

#### Transform._flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>_flush(callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, data?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Internal flush hook invoked before the readable side ends.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, data?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Transform } from "node:stream";

class FooterTransform extends Transform {
  override _flush(cb: (err?: Error | null, data?: unknown) => void): void {
    cb(null, "\n--end--");
  }
}
```

### PassThrough

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> PassThrough <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#transform">Transform</a> {
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#transformoptions">TransformOptions</a>);
}</code></pre>

Trivial `Transform` implementation passing input bytes or objects directly to output.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#transformoptions">TransformOptions</a>);</code></pre>

Construct a `PassThrough` stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transformoptions">TransformOptions</a></code></td><td>Optional transform stream configuration.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";

const pass = new PassThrough();
pass.end("echo");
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

Minimal abort-signal contract accepted by stream options and `addAbortSignal`.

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
import type { AbortSignalLike } from "node:stream";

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
import type { AbortSignalLike } from "node:stream";

const ac = new AbortController();
const signal: AbortSignalLike = ac.signal;
const onAbort = () => console.log("aborted");
signal.addEventListener("abort", onAbort);
signal.removeEventListener?.("abort", onAbort);
```

### StreamOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StreamOptions&lt;T = <span class="vael-tok-kw">any</span>&gt; {
  emitClose?: <span class="vael-tok-kw">boolean</span>;
  highWaterMark?: <span class="vael-tok-kw">number</span>;
  objectMode?: <span class="vael-tok-kw">boolean</span>;
  autoDestroy?: <span class="vael-tok-kw">boolean</span>;
  signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
  destroy?: (
      <span class="vael-tok-kw">this</span>: T,
      error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>,
      callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span>;
  construct?: (<span class="vael-tok-kw">this</span>: T, callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

Common stream options shared by `Readable`, `Writable`, `Duplex`, and `Transform`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>emitClose</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Emit <code>close</code> automatically when destroyed (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>highWaterMark</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Buffer threshold before backpressure is signaled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>objectMode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable object mode instead of byte/string mode.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>autoDestroy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Automatically destroy the stream after ending/finishing.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Optional abort signal destroying the stream on abort.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>destroy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(
      <span class="vael-tok-kw">this</span>: T,
      error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>,
      callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Custom <code>destroy()</code> implementation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>construct</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">this</span>: T, callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Custom <code>construct()</code> implementation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ReadableOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ReadableOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#streamoptions">StreamOptions</a>&lt;<a class="vael-type-link" href="#readable">Readable</a>&gt; {
  encoding?: <span class="vael-tok-kw">string</span>;
  read?: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#readable">Readable</a>, size: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

Options accepted by `new Readable(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Default string encoding for decoded chunks.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>read</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#readable">Readable</a>, size: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Custom <code>_read(size)</code> implementation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### WritableOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WritableOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#streamoptions">StreamOptions</a>&lt;<a class="vael-type-link" href="#writable">Writable</a>&gt; {
  decodeStrings?: <span class="vael-tok-kw">boolean</span>;
  defaultEncoding?: <span class="vael-tok-kw">string</span>;
  write?: (
      <span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#writable">Writable</a>,
      chunk: <span class="vael-tok-kw">any</span>,
      encoding: <span class="vael-tok-kw">string</span>,
      callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span>;
  writev?: (
      <span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#writable">Writable</a>,
      chunks: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;{ chunk: <span class="vael-tok-kw">any</span>; encoding: <span class="vael-tok-kw">string</span> }&gt;,
      callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span>;
  final?: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#writable">Writable</a>, callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

Options accepted by `new Writable(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>decodeStrings</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Decode string arguments to <code>Buffer</code> before <code>_write</code> (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>defaultEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Default encoding for string chunks.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>write</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(
      <span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#writable">Writable</a>,
      chunk: <span class="vael-tok-kw">any</span>,
      encoding: <span class="vael-tok-kw">string</span>,
      callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Custom <code>_write(chunk, encoding, callback)</code> implementation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writev</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(
      <span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#writable">Writable</a>,
      chunks: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;{ chunk: <span class="vael-tok-kw">any</span>; encoding: <span class="vael-tok-kw">string</span> }&gt;,
      callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Custom <code>_writev(chunks, callback)</code> batch write implementation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>final</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#writable">Writable</a>, callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Custom <code>_final(callback)</code> implementation invoked before <code>finish</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### DuplexOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DuplexOptions
    <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<a class="vael-type-link" href="#readableoptions">ReadableOptions</a>, <span class="vael-tok-str">&quot;construct&quot;</span> | <span class="vael-tok-str">&quot;destroy&quot;</span>&gt;,
      <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<a class="vael-type-link" href="#writableoptions">WritableOptions</a>, <span class="vael-tok-str">&quot;construct&quot;</span> | <span class="vael-tok-str">&quot;destroy&quot;</span>&gt;
  {
  construct?(<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#duplex">Duplex</a>, callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  destroy?(<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#duplex">Duplex</a>, error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  allowHalfOpen?: <span class="vael-tok-kw">boolean</span>;
  readableHighWaterMark?: <span class="vael-tok-kw">number</span>;
  writableHighWaterMark?: <span class="vael-tok-kw">number</span>;
  readableObjectMode?: <span class="vael-tok-kw">boolean</span>;
  writableObjectMode?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `new Duplex(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>allowHalfOpen</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Allow the readable side to stay open after the writable side ends (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>readableHighWaterMark</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>High-water mark for the readable side.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableHighWaterMark</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>High-water mark for the writable side.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>readableObjectMode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Object mode for the readable side.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableObjectMode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Object mode for the writable side.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### DuplexOptions.construct

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>construct?(<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#duplex">Duplex</a>, callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Custom `_construct(callback)` hook invoked before I/O.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>this</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#duplex">Duplex</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Duplex, type DuplexOptions } from "node:stream";

const opts: DuplexOptions = {
  construct(callback) {
    callback(null);
  },
};
const d = new Duplex(opts);
d.end();
```

#### DuplexOptions.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>destroy?(<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#duplex">Duplex</a>, error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Custom `_destroy(err, callback)` implementation.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>this</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#duplex">Duplex</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>error</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Duplex, type DuplexOptions } from "node:stream";

const opts: DuplexOptions = {
  destroy(err, callback) {
    callback(err);
  },
};
const d = new Duplex(opts);
d.destroy();
```

### TransformOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TransformOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#duplexoptions">DuplexOptions</a> {
  transform?: (
      <span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#transform">Transform</a>,
      chunk: <span class="vael-tok-kw">any</span>,
      encoding: <span class="vael-tok-kw">string</span>,
      callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, data?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span>;
  flush?: (
      <span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#transform">Transform</a>,
      callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, data?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

Options accepted by `new Transform(options)` and `new PassThrough(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>transform</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(
      <span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#transform">Transform</a>,
      chunk: <span class="vael-tok-kw">any</span>,
      encoding: <span class="vael-tok-kw">string</span>,
      callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, data?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Custom <code>_transform(chunk, encoding, callback)</code> implementation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>flush</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(
      <span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#transform">Transform</a>,
      callback: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, data?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Custom <code>_flush(callback)</code> implementation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### FinishedOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FinishedOptions {
  error?: <span class="vael-tok-kw">boolean</span>;
  readable?: <span class="vael-tok-kw">boolean</span>;
  writable?: <span class="vael-tok-kw">boolean</span>;
  signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
  cleanup?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `finished()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Report stream errors (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>readable</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Observe readable completion on duplex streams.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writable</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Observe writable completion on duplex streams.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Optional abort signal cancelling the listener.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cleanup</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Remove registered listeners on completion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### PipelineOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PipelineOptions {
  signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
  end?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `promises.pipeline()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Optional abort signal cancelling the pipeline.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>End the destination stream when the source finishes (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### BlobLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> BlobLike {
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>;
  arrayBuffer(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>, contentType?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#bloblike">BlobLike</a>;
  stream(): <span class="vael-tok-kw">unknown</span>;
  <span class="vael-tok-kw">readonly</span> [Symbol.toStringTag]: <span class="vael-tok-kw">string</span>;
}</code></pre>

Minimal `Blob` structural interface returned by `stream.consumers.blob()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total size in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>MIME media type string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>[Symbol.toStringTag]</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Brand string for <code>Object.prototype.toString.call(blob)</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### BlobLike.arrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>arrayBuffer(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Read contents into an `ArrayBuffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable, consumers } from "node:stream";

const b = await consumers.blob(Readable.from(["abc"]));
console.log((await b.arrayBuffer()).byteLength);
```

#### BlobLike.bytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Read contents into a `Uint8Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable, consumers } from "node:stream";

const b = await consumers.blob(Readable.from(["abc"]));
console.log(await b.bytes());
```

#### BlobLike.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Decode contents as UTF-8 text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable, consumers } from "node:stream";

const b = await consumers.blob(Readable.from(["hello"]));
console.log(await b.text());
```

#### BlobLike.slice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>, contentType?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#bloblike">BlobLike</a>;</code></pre>

Return a sliced `BlobLike`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>contentType</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#bloblike">BlobLike</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable, consumers } from "node:stream";

const b = await consumers.blob(Readable.from(["abcdef"]));
console.log(await b.slice(0, 3).text());
```

#### BlobLike.stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>stream(): <span class="vael-tok-kw">unknown</span>;</code></pre>

Stream blob contents as byte chunks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable, consumers } from "node:stream";

const b = await consumers.blob(Readable.from(["hello"]));
const body = await consumers.text(Readable.fromWeb(b.stream()));
console.log(body);
```

### StreamPromises

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StreamPromises {
  pipeline(streams: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[], options?: <a class="vael-type-link" href="#pipelineoptions">PipelineOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;
  pipeline(...streams: <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;
  finished(stream: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#finishedoptions">FinishedOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Promise-based stream helpers exposed as `stream.promises` (`node:stream/promises`).

<div class="vael-api-sublabel">Methods</div>

#### StreamPromises.pipeline

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pipeline(streams: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[], options?: <a class="vael-type-link" href="#pipelineoptions">PipelineOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;
pipeline(...streams: <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Pipe an array of streams and await completion.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>pipeline(streams, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>streams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pipelineoptions">PipelineOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>pipeline(...streams)</code></div><p>Pipe variadic stream stages and await completion.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...streams</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { PassThrough, Readable, promises } from "node:stream";

const src = Readable.from(["hello"]);
const dst = new PassThrough();
await promises.pipeline([src, dst]);
```

```ts
import { PassThrough, Readable, promises } from "node:stream";

const ac = new AbortController();
await promises.pipeline(Readable.from(["hi"]), new PassThrough(), { signal: ac.signal });
```

#### StreamPromises.finished

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>finished(stream: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#finishedoptions">FinishedOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Wait for a stream to finish, close, or error.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#finishedoptions">FinishedOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough, promises } from "node:stream";

const pass = new PassThrough();
pass.end("done");
await promises.finished(pass);
```

### StreamConsumers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StreamConsumers {
  arrayBuffer(stream: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  blob(stream: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#bloblike">BlobLike</a>&gt;;
  buffer(stream: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  bytes(stream: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  json(stream: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;
  text(stream: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
}</code></pre>

Stream consumption helpers exposed as `stream.consumers` (`node:stream/consumers`).

<div class="vael-api-sublabel">Methods</div>

#### StreamConsumers.arrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>arrayBuffer(stream: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Consume stream into an `ArrayBuffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable, consumers } from "node:stream";

const ab = await consumers.arrayBuffer(Readable.from(["abc"]));
console.log(ab.byteLength);
```

#### StreamConsumers.blob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>blob(stream: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#bloblike">BlobLike</a>&gt;;</code></pre>

Consume stream into a `Blob`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#bloblike">BlobLike</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable, consumers } from "node:stream";

const b = await consumers.blob(Readable.from(["abc"]));
console.log(b.size);
```

#### StreamConsumers.buffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>buffer(stream: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Consume stream into a `Buffer` (`Uint8Array`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable, consumers } from "node:stream";

const buf = await consumers.buffer(Readable.from(["abc"]));
console.log(buf.byteLength);
```

#### StreamConsumers.bytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>bytes(stream: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Consume stream into a `Uint8Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable, consumers } from "node:stream";

const raw = await consumers.bytes(Readable.from(["abc"]));
console.log(raw.byteLength);
```

#### StreamConsumers.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>json(stream: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Consume stream and parse JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable, consumers } from "node:stream";

const obj = await consumers.json(Readable.from(['{"ok":true}']));
console.log(obj);
```

#### StreamConsumers.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>text(stream: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Consume stream and decode UTF-8 text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | { getReader(): <span class="vael-tok-kw">unknown</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable, consumers } from "node:stream";

const s = await consumers.text(Readable.from(["hello"]));
console.log(s);
```

## Constants

### promises

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> promises: <a class="vael-type-link" href="#streampromises">StreamPromises</a>;</code></pre>

Promise-based stream utilities (`node:stream/promises`).

### consumers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> consumers: <a class="vael-type-link" href="#streamconsumers">StreamConsumers</a>;</code></pre>

Stream consumer utilities (`node:stream/consumers`).

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> Stream;</code></pre>

Default export: the `Stream` base class with all stream constructors and helpers attached.
