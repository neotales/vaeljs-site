---
title: "node:stream/web"
description: "Node-compatible WHATWG Streams API (`node:stream/web`)."
---

Node-compatible WHATWG Streams API (`node:stream/web`).

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:stream/web"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { ReadableStream, TransformStream } from "node:stream/web";

const stream = new ReadableStream<string>({
  start(controller) {
    controller.enqueue("hello");
    controller.close();
  },
});
for await (const chunk of stream) {
  console.log(chunk);
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (14)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#readablestreamdefaultcontroller"><div class="vael-api-toc-name"><code>ReadableStreamDefaultController</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Controller passed to <code>UnderlyingSource</code> methods on a <code>ReadableStream</code>.</div></a>
<a class="vael-api-toc-item" href="#readablestreamdefaultreader"><div class="vael-api-toc-name"><code>ReadableStreamDefaultReader</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default reader returned by <code>ReadableStream.getReader()</code>.</div></a>
<a class="vael-api-toc-item" href="#readablestreambyobreader"><div class="vael-api-toc-name"><code>ReadableStreamBYOBReader</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></span></div><div class="vael-api-toc-desc">BYOB reader returned by <code>ReadableStream.getReader({ mode: &quot;byob&quot; })</code> on byte streams.</div></a>
<a class="vael-api-toc-item" href="#readablebytestreamcontroller"><div class="vael-api-toc-name"><code>ReadableByteStreamController</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></span></div><div class="vael-api-toc-desc">Controller for byte streams (<code>new ReadableStream({ type: &quot;bytes&quot; })</code>).</div></a>
<a class="vael-api-toc-item" href="#readablestream"><div class="vael-api-toc-name"><code>ReadableStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">WHATWG <code>ReadableStream</code> implementation.</div></a>
<a class="vael-api-toc-item" href="#writablestreamdefaultcontroller"><div class="vael-api-toc-name"><code>WritableStreamDefaultController</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Controller passed to <code>UnderlyingSink</code> methods on a <code>WritableStream</code>.</div></a>
<a class="vael-api-toc-item" href="#writablestreamdefaultwriter"><div class="vael-api-toc-name"><code>WritableStreamDefaultWriter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Writer returned by <code>WritableStream.getWriter()</code>.</div></a>
<a class="vael-api-toc-item" href="#writablestream"><div class="vael-api-toc-name"><code>WritableStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">WHATWG <code>WritableStream</code> implementation.</div></a>
<a class="vael-api-toc-item" href="#transformstreamdefaultcontroller"><div class="vael-api-toc-name"><code>TransformStreamDefaultController</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Controller passed to <code>Transformer</code> methods on a <code>TransformStream</code>.</div></a>
<a class="vael-api-toc-item" href="#transformstream"><div class="vael-api-toc-name"><code>TransformStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">WHATWG <code>TransformStream</code> pairing a <code>WritableStream</code> and <code>ReadableStream</code>.</div></a>
<a class="vael-api-toc-item" href="#textencoderstream"><div class="vael-api-toc-name"><code>TextEncoderStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></span></div><div class="vael-api-toc-desc">Transform stream encoding strings into UTF-8 bytes.</div></a>
<a class="vael-api-toc-item" href="#textdecoderstream"><div class="vael-api-toc-name"><code>TextDecoderStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></span></div><div class="vael-api-toc-desc">Transform stream decoding bytes into strings.</div></a>
<a class="vael-api-toc-item" href="#bytelengthqueuingstrategy"><div class="vael-api-toc-name"><code>ByteLengthQueuingStrategy</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Queuing strategy measuring chunk size via <code>chunk.byteLength</code>.</div></a>
<a class="vael-api-toc-item" href="#countqueuingstrategy"><div class="vael-api-toc-name"><code>CountQueuingStrategy</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Queuing strategy counting each chunk as size <code>1</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#abortsignallike"><div class="vael-api-toc-name"><code>AbortSignalLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Minimal abort-signal contract exposed on stream controllers.</div></a>
<a class="vael-api-toc-item" href="#queuingstrategy"><div class="vael-api-toc-name"><code>QueuingStrategy</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Queuing strategy contract measuring chunk size and high-water mark.</div></a>
<a class="vael-api-toc-item" href="#underlyingsource"><div class="vael-api-toc-name"><code>UnderlyingSource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Underlying source callbacks for constructing a <code>ReadableStream</code>.</div></a>
<a class="vael-api-toc-item" href="#underlyingsink"><div class="vael-api-toc-name"><code>UnderlyingSink</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Underlying sink callbacks for constructing a <code>WritableStream</code>.</div></a>
<a class="vael-api-toc-item" href="#transformer"><div class="vael-api-toc-name"><code>Transformer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Transformer callbacks for constructing a <code>TransformStream</code>.</div></a>
<a class="vael-api-toc-item" href="#streampipeoptions"><div class="vael-api-toc-name"><code>StreamPipeOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>ReadableStream.pipeTo()</code> and <code>ReadableStream.pipeThrough()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#readablestreamreadresult"><div class="vael-api-toc-name"><code>ReadableStreamReadResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Result yielded by <code>ReadableStreamDefaultReader.read()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing all <code>node:stream/web</code> classes.</div></a>
</div></div>
</div>

## Classes

### ReadableStreamDefaultController

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ReadableStreamDefaultController&lt;R = <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> desiredSize: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  close(): <span class="vael-tok-kw">void</span>;
  enqueue(chunk?: R): <span class="vael-tok-kw">void</span>;
  error(e?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Controller passed to `UnderlyingSource` methods on a `ReadableStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>desiredSize</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Desired queue size to fill up to the high-water mark (<code>null</code> if closed/errored).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ReadableStreamDefaultController.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Close the controlled `ReadableStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const stream = new ReadableStream<string>({
  start(controller) {
    controller.close();
  },
});
```

#### ReadableStreamDefaultController.enqueue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>enqueue(chunk?: R): <span class="vael-tok-kw">void</span>;</code></pre>

Enqueue `chunk` into the stream's internal queue.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">R</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const stream = new ReadableStream<number>({
  start(controller) {
    controller.enqueue(1);
    controller.close();
  },
});
```

#### ReadableStreamDefaultController.error

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>error(e?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Transition the controlled `ReadableStream` into an errored state.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>e</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const stream = new ReadableStream({
  start(controller) {
    controller.error(new Error("source failure"));
  },
});
```

### ReadableStreamDefaultReader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ReadableStreamDefaultReader&lt;R = <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> closed: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  <span class="vael-tok-kw">constructor</span>(stream: <a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;R&gt;);
  cancel(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  read(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#readablestreamreadresult">ReadableStreamReadResult</a>&lt;R&gt;&gt;;
  releaseLock(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Default reader returned by `ReadableStream.getReader()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(stream: <a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;R&gt;);</code></pre>

Construct a reader locked to `stream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;R&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream, ReadableStreamDefaultReader } from "node:stream/web";

const stream = ReadableStream.from(["a", "b"]);
const reader = new ReadableStreamDefaultReader(stream);
console.log(await reader.read());
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Promise resolving when the stream closes or rejecting if it errors.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ReadableStreamDefaultReader.cancel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>cancel(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Cancel the underlying stream with `reason`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const reader = ReadableStream.from([1, 2, 3]).getReader();
await reader.cancel("stop");
```

#### ReadableStreamDefaultReader.read

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>read(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#readablestreamreadresult">ReadableStreamReadResult</a>&lt;R&gt;&gt;;</code></pre>

Read the next chunk from the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#readablestreamreadresult">ReadableStreamReadResult</a>&lt;R&gt;&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const reader = ReadableStream.from(["hello"]).getReader();
const { value, done } = await reader.read();
console.log(value, done);
```

#### ReadableStreamDefaultReader.releaseLock

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>releaseLock(): <span class="vael-tok-kw">void</span>;</code></pre>

Release the reader's lock on the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const stream = ReadableStream.from(["hello"]);
const reader = stream.getReader();
reader.releaseLock();
console.log(stream.locked); // false
```

### ReadableStreamBYOBReader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ReadableStreamBYOBReader <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#readablestreamdefaultreader">ReadableStreamDefaultReader</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt; {
  read(view: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>; done: <span class="vael-tok-kw">boolean</span> }&gt;;
}</code></pre>

BYOB reader returned by `ReadableStream.getReader({ mode: "byob" })` on byte streams.

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const stream = new ReadableStream({ type: "bytes" });
const reader = stream.getReader({ mode: "byob" });
console.log(typeof reader.read);
```

<div class="vael-api-sublabel">Methods</div>

#### ReadableStreamBYOBReader.read

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>read(view: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>; done: <span class="vael-tok-kw">boolean</span> }&gt;;</code></pre>

Read bytes directly into `view`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>view</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>Destination view to fill.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>; done: <span class="vael-tok-kw">boolean</span> }&gt;</code> — Promise resolving with <code>{ value: view, done }</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const stream = new ReadableStream<Uint8Array>({
  type: "bytes",
  start(controller) {
    controller.enqueue(new Uint8Array([104, 105]));
    controller.close();
  },
});
const reader = stream.getReader({ mode: "byob" });
const view = new Uint8Array(8);
const { done } = await reader.read(view);
console.log(done, view[0]); // false 104
```

### ReadableByteStreamController

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ReadableByteStreamController <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#readablestreamdefaultcontroller">ReadableStreamDefaultController</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt; {
  <span class="vael-tok-kw">readonly</span> byobRequest: <span class="vael-tok-kw">unknown</span>;
  respond(bytesWritten: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  respondWithNewView(view: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Controller for byte streams (`new ReadableStream({ type: "bytes" })`).

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const stream = new ReadableStream({
  type: "bytes",
  start(controller) {
    console.log(controller.byobRequest);
  },
});
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>byobRequest</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Pending BYOB read request, or <code>null</code> when none is active.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ReadableByteStreamController.respond

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>respond(bytesWritten: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Report that `bytesWritten` bytes were fulfilled from a BYOB request.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bytesWritten</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes written into the BYOB view.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const stream = new ReadableStream({
  type: "bytes",
  pull(controller) {
    controller.respond(0);
  },
});
console.log(typeof stream.getReader);
```

#### ReadableByteStreamController.respondWithNewView

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>respondWithNewView(view: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Respond to a BYOB request with a new view over the filled bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>view</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>View holding the fulfilled bytes.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const stream = new ReadableStream<Uint8Array>({
  type: "bytes",
  pull(controller) {
    controller.respondWithNewView(new Uint8Array([65]));
  },
});
console.log(stream.locked); // false
```

### ReadableStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ReadableStream&lt;R = <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> locked: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">constructor</span>(
      underlyingSource?: <a class="vael-type-link" href="#underlyingsource">UnderlyingSource</a>&lt;R&gt;,
      strategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;R&gt;,
    );
  cancel(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  getReader(): <a class="vael-type-link" href="#readablestreamdefaultreader">ReadableStreamDefaultReader</a>&lt;R&gt;;
  getReader(options: { mode: <span class="vael-tok-str">&quot;byob&quot;</span> }): <a class="vael-type-link" href="#readablestreambyobreader">ReadableStreamBYOBReader</a>;
  getReader(options?: { mode?: <span class="vael-tok-str">&quot;byob&quot;</span> | <span class="vael-tok-str">&quot;default&quot;</span> }): <a class="vael-type-link" href="#readablestreamdefaultreader">ReadableStreamDefaultReader</a>&lt;R&gt; | <a class="vael-type-link" href="#readablestreambyobreader">ReadableStreamBYOBReader</a>;
  pipeThrough&lt;T&gt;(
      transform: { readable: <a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;T&gt;; writable: <a class="vael-type-link" href="#writablestream">WritableStream</a>&lt;R&gt; },
      options?: <a class="vael-type-link" href="#streampipeoptions">StreamPipeOptions</a>,
    ): <a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;T&gt;;
  pipeTo(destination: <a class="vael-type-link" href="#writablestream">WritableStream</a>&lt;R&gt;, options?: <a class="vael-type-link" href="#streampipeoptions">StreamPipeOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  tee(): [<a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;R&gt;, <a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;R&gt;];
  values(options?: { preventCancel?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;R&gt;;
  [Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;R&gt;;
  <span class="vael-tok-kw">static</span> from&lt;T&gt;(iterable: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;T&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;T&gt;): <a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;T&gt;;
}</code></pre>

WHATWG `ReadableStream` implementation.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(
  underlyingSource?: <a class="vael-type-link" href="#underlyingsource">UnderlyingSource</a>&lt;R&gt;,
  strategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;R&gt;,
);</code></pre>

Construct a `ReadableStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>underlyingSource</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#underlyingsource">UnderlyingSource</a>&lt;R&gt;</code></td><td>Optional source callbacks.</td></tr><tr><td><code>strategy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;R&gt;</code></td><td>Optional queuing strategy.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CountQueuingStrategy, ReadableStream } from "node:stream/web";

const stream = new ReadableStream<string>(
  { start(c) { c.enqueue("item"); c.close(); } },
  new CountQueuingStrategy({ highWaterMark: 4 }),
);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>locked</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream is currently locked to a reader.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ReadableStream.cancel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>cancel(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Cancel the stream with optional `reason`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const stream = ReadableStream.from([1, 2, 3]);
await stream.cancel("no longer needed");
```

#### ReadableStream.getReader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getReader(): <a class="vael-type-link" href="#readablestreamdefaultreader">ReadableStreamDefaultReader</a>&lt;R&gt;;
getReader(options: { mode: <span class="vael-tok-str">&quot;byob&quot;</span> }): <a class="vael-type-link" href="#readablestreambyobreader">ReadableStreamBYOBReader</a>;
getReader(options?: { mode?: <span class="vael-tok-str">&quot;byob&quot;</span> | <span class="vael-tok-str">&quot;default&quot;</span> }): <a class="vael-type-link" href="#readablestreamdefaultreader">ReadableStreamDefaultReader</a>&lt;R&gt; | <a class="vael-type-link" href="#readablestreambyobreader">ReadableStreamBYOBReader</a>;</code></pre>

Acquire a reader and lock the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ mode: <span class="vael-tok-str">&quot;byob&quot;</span> } | { mode?: <span class="vael-tok-str">&quot;byob&quot;</span> | <span class="vael-tok-str">&quot;default&quot;</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#readablestreamdefaultreader">ReadableStreamDefaultReader</a>&lt;R&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link" href="#readablestreambyobreader">ReadableStreamBYOBReader</a></code></li><li><code class="vael-type-inline"><a class="vael-type-link" href="#readablestreamdefaultreader">ReadableStreamDefaultReader</a>&lt;R&gt; | <a class="vael-type-link" href="#readablestreambyobreader">ReadableStreamBYOBReader</a></code></li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const stream = ReadableStream.from(["x"]);
const reader = stream.getReader();
console.log(stream.locked); // true
reader.releaseLock();
```

#### ReadableStream.pipeThrough

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pipeThrough&lt;T&gt;(
  transform: { readable: <a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;T&gt;; writable: <a class="vael-type-link" href="#writablestream">WritableStream</a>&lt;R&gt; },
  options?: <a class="vael-type-link" href="#streampipeoptions">StreamPipeOptions</a>,
): <a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;T&gt;;</code></pre>

Pipe chunks through a readable/writable transform pair.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>transform</code></td><td><code class="vael-type-inline">{ readable: <a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;T&gt;; writable: <a class="vael-type-link" href="#writablestream">WritableStream</a>&lt;R&gt; }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streampipeoptions">StreamPipeOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;T&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream, TransformStream } from "node:stream/web";

const upper = new TransformStream<string, string>({
  transform(chunk, controller) { controller.enqueue(chunk.toUpperCase()); },
});
const out = ReadableStream.from(["hi"]).pipeThrough(upper);
```

#### ReadableStream.pipeTo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pipeTo(destination: <a class="vael-type-link" href="#writablestream">WritableStream</a>&lt;R&gt;, options?: <a class="vael-type-link" href="#streampipeoptions">StreamPipeOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Pipe all chunks to `destination`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>destination</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writablestream">WritableStream</a>&lt;R&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streampipeoptions">StreamPipeOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream, WritableStream } from "node:stream/web";

const items: string[] = [];
const sink = new WritableStream<string>({ write(chunk) { items.push(chunk); } });
await ReadableStream.from(["a", "b"]).pipeTo(sink);
```

#### ReadableStream.tee

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>tee(): [<a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;R&gt;, <a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;R&gt;];</code></pre>

Split the stream into two independent readable branches.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[<a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;R&gt;, <a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;R&gt;]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const [branchA, branchB] = ReadableStream.from(["hello"]).tee();
console.log(branchA.locked, branchB.locked);
```

#### ReadableStream.values

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>values(options?: { preventCancel?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;R&gt;;</code></pre>

Return an async iterator over chunks in the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ preventCancel?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;R&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const stream = ReadableStream.from([1, 2]);
for await (const n of stream.values({ preventCancel: true })) {
  console.log(n);
}
```

#### ReadableStream.[Symbol.asyncIterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;R&gt;;</code></pre>

Default async iterator yielding chunks from the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;R&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

for await (const chunk of ReadableStream.from(["a", "b"])) {
  console.log(chunk);
}
```

#### ReadableStream.from

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> from&lt;T&gt;(iterable: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;T&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;T&gt;): <a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;T&gt;;</code></pre>

Create a `ReadableStream` from an iterable or async iterable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>iterable</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;T&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;T&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;T&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream } from "node:stream/web";

const stream = ReadableStream.from(["one", "two"]);
for await (const v of stream) {
  console.log(v);
}
```

### WritableStreamDefaultController

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> WritableStreamDefaultController {
  <span class="vael-tok-kw">readonly</span> signal: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
  error(e?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Controller passed to `UnderlyingSink` methods on a `WritableStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Abort signal aborted when the stream is aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### WritableStreamDefaultController.error

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>error(e?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Error the controlled `WritableStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>e</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { WritableStream } from "node:stream/web";

const sink = new WritableStream({
  write(_chunk, controller) {
    controller.error(new Error("sink failure"));
  },
});
```

### WritableStreamDefaultWriter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> WritableStreamDefaultWriter&lt;W = <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> closed: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  <span class="vael-tok-kw">readonly</span> desiredSize: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> ready: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  <span class="vael-tok-kw">constructor</span>(stream: <a class="vael-type-link" href="#writablestream">WritableStream</a>&lt;W&gt;);
  abort(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  releaseLock(): <span class="vael-tok-kw">void</span>;
  write(chunk?: W): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Writer returned by `WritableStream.getWriter()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(stream: <a class="vael-type-link" href="#writablestream">WritableStream</a>&lt;W&gt;);</code></pre>

Construct a writer locked to `stream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writablestream">WritableStream</a>&lt;W&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { WritableStream, WritableStreamDefaultWriter } from "node:stream/web";

const stream = new WritableStream<string>();
const writer = new WritableStreamDefaultWriter(stream);
await writer.write("hello");
await writer.close();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Promise resolving when the stream finishes closing.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>desiredSize</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Desired queue size before backpressure applies (<code>null</code> if closed/errored).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ready</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Promise resolving when backpressure clears.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### WritableStreamDefaultWriter.abort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>abort(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Abort the stream with `reason`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { WritableStream } from "node:stream/web";

const writer = new WritableStream().getWriter();
await writer.abort("cancelled");
```

#### WritableStreamDefaultWriter.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the writable stream after pending writes complete.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { WritableStream } from "node:stream/web";

const writer = new WritableStream<string>().getWriter();
await writer.write("done");
await writer.close();
```

#### WritableStreamDefaultWriter.releaseLock

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>releaseLock(): <span class="vael-tok-kw">void</span>;</code></pre>

Release the writer's lock on the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { WritableStream } from "node:stream/web";

const stream = new WritableStream();
const writer = stream.getWriter();
writer.releaseLock();
console.log(stream.locked); // false
```

#### WritableStreamDefaultWriter.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(chunk?: W): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Write `chunk` to the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">W</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { WritableStream } from "node:stream/web";

const writer = new WritableStream<string>().getWriter();
await writer.ready;
await writer.write("payload");
await writer.close();
```

### WritableStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> WritableStream&lt;W = <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> locked: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">constructor</span>(
      underlyingSink?: <a class="vael-type-link" href="#underlyingsink">UnderlyingSink</a>&lt;W&gt;,
      strategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;W&gt;,
    );
  abort(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  getWriter(): <a class="vael-type-link" href="#writablestreamdefaultwriter">WritableStreamDefaultWriter</a>&lt;W&gt;;
}</code></pre>

WHATWG `WritableStream` implementation.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(
  underlyingSink?: <a class="vael-type-link" href="#underlyingsink">UnderlyingSink</a>&lt;W&gt;,
  strategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;W&gt;,
);</code></pre>

Construct a `WritableStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>underlyingSink</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#underlyingsink">UnderlyingSink</a>&lt;W&gt;</code></td><td>Optional sink callbacks.</td></tr><tr><td><code>strategy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;W&gt;</code></td><td>Optional queuing strategy.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { WritableStream } from "node:stream/web";

const sink = new WritableStream<string>({
  write(chunk) { console.log(chunk); },
});
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>locked</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream is currently locked to a writer.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### WritableStream.abort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>abort(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Abort the stream with optional `reason`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { WritableStream } from "node:stream/web";

const sink = new WritableStream();
await sink.abort("timeout");
```

#### WritableStream.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { WritableStream } from "node:stream/web";

const sink = new WritableStream();
await sink.close();
```

#### WritableStream.getWriter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getWriter(): <a class="vael-type-link" href="#writablestreamdefaultwriter">WritableStreamDefaultWriter</a>&lt;W&gt;;</code></pre>

Acquire a writer and lock the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#writablestreamdefaultwriter">WritableStreamDefaultWriter</a>&lt;W&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { WritableStream } from "node:stream/web";

const sink = new WritableStream<string>();
const writer = sink.getWriter();
await writer.write("line");
await writer.close();
```

### TransformStreamDefaultController

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> TransformStreamDefaultController&lt;O = <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> desiredSize: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  enqueue(chunk?: O): <span class="vael-tok-kw">void</span>;
  error(reason?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;
  terminate(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Controller passed to `Transformer` methods on a `TransformStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>desiredSize</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Desired queue size on the readable side (<code>null</code> if closed/errored).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### TransformStreamDefaultController.enqueue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>enqueue(chunk?: O): <span class="vael-tok-kw">void</span>;</code></pre>

Enqueue `chunk` to the readable side.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">O</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TransformStream } from "node:stream/web";

const ts = new TransformStream<string, string>({
  transform(chunk, controller) {
    controller.enqueue(chunk.trim());
  },
});
```

#### TransformStreamDefaultController.error

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>error(reason?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Error both sides of the `TransformStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TransformStream } from "node:stream/web";

const ts = new TransformStream({
  transform(_chunk, controller) {
    controller.error(new Error("invalid chunk"));
  },
});
```

#### TransformStreamDefaultController.terminate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>terminate(): <span class="vael-tok-kw">void</span>;</code></pre>

Close the readable side and error the writable side.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TransformStream } from "node:stream/web";

const ts = new TransformStream({
  transform(_chunk, controller) {
    controller.terminate();
  },
});
```

### TransformStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> TransformStream&lt;I = <span class="vael-tok-kw">any</span>, O = <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> readable: <a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;O&gt;;
  <span class="vael-tok-kw">readonly</span> writable: <a class="vael-type-link" href="#writablestream">WritableStream</a>&lt;I&gt;;
  <span class="vael-tok-kw">constructor</span>(
      transformer?: <a class="vael-type-link" href="#transformer">Transformer</a>&lt;I, O&gt;,
      writableStrategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;I&gt;,
      readableStrategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;O&gt;,
    );
}</code></pre>

WHATWG `TransformStream` pairing a `WritableStream` and `ReadableStream`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(
  transformer?: <a class="vael-type-link" href="#transformer">Transformer</a>&lt;I, O&gt;,
  writableStrategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;I&gt;,
  readableStrategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;O&gt;,
);</code></pre>

Construct a `TransformStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>transformer</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transformer">Transformer</a>&lt;I, O&gt;</code></td><td>Optional transform callbacks.</td></tr><tr><td><code>writableStrategy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;I&gt;</code></td><td>Optional writable-side queuing strategy.</td></tr><tr><td><code>readableStrategy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;O&gt;</code></td><td>Optional readable-side queuing strategy.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TransformStream } from "node:stream/web";

const ts = new TransformStream<string, number>({
  transform(chunk, controller) {
    controller.enqueue(chunk.length);
  },
});
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>readable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readablestream">ReadableStream</a>&lt;O&gt;</code></td><td>Readable output side of the transform stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writablestream">WritableStream</a>&lt;I&gt;</code></td><td>Writable input side of the transform stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### TextEncoderStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> TextEncoderStream <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#transformstream">TransformStream</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt; {
  <span class="vael-tok-kw">readonly</span> encoding: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">constructor</span>();
}</code></pre>

Transform stream encoding strings into UTF-8 bytes.

<div class="vael-api-sublabel">Example</div>

```ts
import { TextDecoderStream, TextEncoderStream } from "node:stream/web";

const stream = new ReadableStream<string>({
  start(controller) {
    controller.enqueue("hello");
    controller.close();
  },
});
const bytes = await new Response(
  stream.pipeThrough(new TextEncoderStream()),
).arrayBuffer();
console.log(bytes.byteLength);
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

Create a UTF-8 encoding transform stream.

<div class="vael-api-sublabel">Example</div>

```ts
import { TextEncoderStream } from "node:stream/web";

const stream = new TextEncoderStream();
console.log(stream.encoding); // "utf-8"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Fixed encoding label (<code>&quot;utf-8&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr></tbody></table></div>

### TextDecoderStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> TextDecoderStream <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#transformstream">TransformStream</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, <span class="vael-tok-kw">string</span>&gt; {
  <span class="vael-tok-kw">readonly</span> encoding: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">constructor</span>(label?: <span class="vael-tok-kw">string</span>, options?: { fatal?: <span class="vael-tok-kw">boolean</span>; ignoreBOM?: <span class="vael-tok-kw">boolean</span> });
  <span class="vael-tok-kw">constructor</span>(options?: { encoding?: <span class="vael-tok-kw">string</span>; fatal?: <span class="vael-tok-kw">boolean</span>; ignoreBOM?: <span class="vael-tok-kw">boolean</span> });
}</code></pre>

Transform stream decoding bytes into strings.

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadableStream, TextDecoderStream } from "node:stream/web";

const stream = new ReadableStream<Uint8Array>({
  start(controller) {
    controller.enqueue(new TextEncoder().encode("hello"));
    controller.close();
  },
});
const text = await new Response(stream.pipeThrough(new TextDecoderStream())).text();
console.log(text);
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(label?: <span class="vael-tok-kw">string</span>, options?: { fatal?: <span class="vael-tok-kw">boolean</span>; ignoreBOM?: <span class="vael-tok-kw">boolean</span> });
<span class="vael-tok-kw">constructor</span>(options?: { encoding?: <span class="vael-tok-kw">string</span>; fatal?: <span class="vael-tok-kw">boolean</span>; ignoreBOM?: <span class="vael-tok-kw">boolean</span> });</code></pre>

Create a decoding transform stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>new TextDecoderStream(label?, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ fatal?: <span class="vael-tok-kw">boolean</span>; ignoreBOM?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Decoder options (<code>encoding</code>, <code>fatal</code>, <code>ignoreBOM</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>new TextDecoderStream(options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ encoding?: <span class="vael-tok-kw">string</span>; fatal?: <span class="vael-tok-kw">boolean</span>; ignoreBOM?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TextDecoderStream } from "node:stream/web";

const stream = new TextDecoderStream();
console.log(stream.encoding);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Encoding label used by the decoder.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr></tbody></table></div>

### ByteLengthQueuingStrategy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ByteLengthQueuingStrategy {
  <span class="vael-tok-kw">readonly</span> highWaterMark: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">constructor</span>(init: { highWaterMark: <span class="vael-tok-kw">number</span> });
  size(chunk: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <span class="vael-tok-kw">number</span>;
}</code></pre>

Queuing strategy measuring chunk size via `chunk.byteLength`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(init: { highWaterMark: <span class="vael-tok-kw">number</span> });</code></pre>

Construct a `ByteLengthQueuingStrategy`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>init</code></td><td><code class="vael-type-inline">{ highWaterMark: <span class="vael-tok-kw">number</span> }</code></td><td>Configuration containing <code>highWaterMark</code>.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ByteLengthQueuingStrategy, WritableStream } from "node:stream/web";

const strategy = new ByteLengthQueuingStrategy({ highWaterMark: 1024 });
const stream = new WritableStream<Uint8Array>({}, strategy);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>highWaterMark</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Desired byte high-water mark.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ByteLengthQueuingStrategy.size

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>size(chunk: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <span class="vael-tok-kw">number</span>;</code></pre>

Return `chunk.byteLength`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ByteLengthQueuingStrategy } from "node:stream/web";

const strategy = new ByteLengthQueuingStrategy({ highWaterMark: 64 });
console.log(strategy.size(new Uint8Array(16))); // 16
```

### CountQueuingStrategy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> CountQueuingStrategy {
  <span class="vael-tok-kw">readonly</span> highWaterMark: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">constructor</span>(init: { highWaterMark: <span class="vael-tok-kw">number</span> });
  size(): <span class="vael-tok-num">1</span>;
}</code></pre>

Queuing strategy counting each chunk as size `1`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(init: { highWaterMark: <span class="vael-tok-kw">number</span> });</code></pre>

Construct a `CountQueuingStrategy`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>init</code></td><td><code class="vael-type-inline">{ highWaterMark: <span class="vael-tok-kw">number</span> }</code></td><td>Configuration containing <code>highWaterMark</code>.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CountQueuingStrategy, ReadableStream } from "node:stream/web";

const strategy = new CountQueuingStrategy({ highWaterMark: 8 });
const stream = new ReadableStream({}, strategy);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>highWaterMark</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Desired chunk count high-water mark.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### CountQueuingStrategy.size

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>size(): <span class="vael-tok-num">1</span>;</code></pre>

Return `1` for every chunk.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-num">1</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CountQueuingStrategy } from "node:stream/web";

const strategy = new CountQueuingStrategy({ highWaterMark: 4 });
console.log(strategy.size()); // 1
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

Minimal abort-signal contract exposed on stream controllers.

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
import type { AbortSignalLike } from "node:stream/web";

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
import type { AbortSignalLike } from "node:stream/web";

const ac = new AbortController();
const signal: AbortSignalLike = ac.signal;
const onAbort = () => console.log("aborted");
signal.addEventListener("abort", onAbort);
signal.removeEventListener?.("abort", onAbort);
```

### QueuingStrategy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> QueuingStrategy&lt;T = <span class="vael-tok-kw">any</span>&gt; {
  highWaterMark?: <span class="vael-tok-kw">number</span>;
  size?: (chunk: T) =&gt; <span class="vael-tok-kw">number</span>;
}</code></pre>

Queuing strategy contract measuring chunk size and high-water mark.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>highWaterMark</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Desired buffer size before applying backpressure.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(chunk: T) =&gt; <span class="vael-tok-kw">number</span></code></td><td>Compute the byte or unit size of a single chunk.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### UnderlyingSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> UnderlyingSource&lt;R = <span class="vael-tok-kw">any</span>&gt; {
  start?: (controller: <a class="vael-type-link" href="#readablestreamdefaultcontroller">ReadableStreamDefaultController</a>&lt;R&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  pull?: (controller: <a class="vael-type-link" href="#readablestreamdefaultcontroller">ReadableStreamDefaultController</a>&lt;R&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  cancel?: (reason?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  <span class="vael-tok-kw">type</span>?: <span class="vael-tok-str">&quot;bytes&quot;</span> | <span class="vael-tok-kw">undefined</span>;
}</code></pre>

Underlying source callbacks for constructing a `ReadableStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(controller: <a class="vael-type-link" href="#readablestreamdefaultcontroller">ReadableStreamDefaultController</a>&lt;R&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Invoked immediately upon stream construction.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>pull</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(controller: <a class="vael-type-link" href="#readablestreamdefaultcontroller">ReadableStreamDefaultController</a>&lt;R&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Invoked when the internal queue drops below <code>highWaterMark</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cancel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(reason?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Invoked when the stream is canceled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;bytes&quot;</span> | <span class="vael-tok-kw">undefined</span></code></td><td>Stream source type (<code>undefined</code> for default).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### UnderlyingSink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> UnderlyingSink&lt;W = <span class="vael-tok-kw">any</span>&gt; {
  start?: (controller: <a class="vael-type-link" href="#writablestreamdefaultcontroller">WritableStreamDefaultController</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  write?: (chunk: W, controller: <a class="vael-type-link" href="#writablestreamdefaultcontroller">WritableStreamDefaultController</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  close?: () =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  abort?: (reason?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Underlying sink callbacks for constructing a `WritableStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(controller: <a class="vael-type-link" href="#writablestreamdefaultcontroller">WritableStreamDefaultController</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Invoked immediately upon stream construction.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>write</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(chunk: W, controller: <a class="vael-type-link" href="#writablestreamdefaultcontroller">WritableStreamDefaultController</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Invoked for each chunk written to the stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>close</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Invoked when the writer closes the stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>abort</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(reason?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Invoked when the stream aborts.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### Transformer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Transformer&lt;I = <span class="vael-tok-kw">any</span>, O = <span class="vael-tok-kw">any</span>&gt; {
  start?: (controller: <a class="vael-type-link" href="#transformstreamdefaultcontroller">TransformStreamDefaultController</a>&lt;O&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  transform?: (chunk: I, controller: <a class="vael-type-link" href="#transformstreamdefaultcontroller">TransformStreamDefaultController</a>&lt;O&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  flush?: (controller: <a class="vael-type-link" href="#transformstreamdefaultcontroller">TransformStreamDefaultController</a>&lt;O&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Transformer callbacks for constructing a `TransformStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(controller: <a class="vael-type-link" href="#transformstreamdefaultcontroller">TransformStreamDefaultController</a>&lt;O&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Invoked immediately upon stream construction.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>transform</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(chunk: I, controller: <a class="vael-type-link" href="#transformstreamdefaultcontroller">TransformStreamDefaultController</a>&lt;O&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Transform one incoming chunk <code>chunk</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>flush</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(controller: <a class="vael-type-link" href="#transformstreamdefaultcontroller">TransformStreamDefaultController</a>&lt;O&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Flush any buffered output before closing the readable side.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### StreamPipeOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StreamPipeOptions {
  preventClose?: <span class="vael-tok-kw">boolean</span>;
  preventAbort?: <span class="vael-tok-kw">boolean</span>;
  preventCancel?: <span class="vael-tok-kw">boolean</span>;
  signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
}</code></pre>

Options accepted by `ReadableStream.pipeTo()` and `ReadableStream.pipeThrough()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>preventClose</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Keep the destination open when the source closes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>preventAbort</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Do not abort the destination when the source errors.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>preventCancel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Do not cancel the source when the destination errors.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Optional abort signal cancelling the pipe operation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### ReadableStreamReadResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ReadableStreamReadResult&lt;T&gt; =
  | { value: T; done: <span class="vael-tok-kw">false</span> }
  | { value: <span class="vael-tok-kw">undefined</span>; done: <span class="vael-tok-kw">true</span> };</code></pre>

Result yielded by `ReadableStreamDefaultReader.read()`.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** WHATWG `ReadableStream` class. @since 0.0.0-alpha.2 */</span>
  ReadableStream: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readablestream">ReadableStream</a>;
  <span class="vael-tok-cmt">/** WHATWG `ReadableStreamDefaultReader` class. @since 0.0.0-alpha.2 */</span>
  ReadableStreamDefaultReader: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readablestreamdefaultreader">ReadableStreamDefaultReader</a>;
  <span class="vael-tok-cmt">/** WHATWG `ReadableStreamDefaultController` class. @since 0.0.0-alpha.2 */</span>
  ReadableStreamDefaultController: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readablestreamdefaultcontroller">ReadableStreamDefaultController</a>;
  <span class="vael-tok-cmt">/** WHATWG `WritableStream` class. @since 0.0.0-alpha.2 */</span>
  WritableStream: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#writablestream">WritableStream</a>;
  <span class="vael-tok-cmt">/** WHATWG `WritableStreamDefaultWriter` class. @since 0.0.0-alpha.2 */</span>
  WritableStreamDefaultWriter: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#writablestreamdefaultwriter">WritableStreamDefaultWriter</a>;
  <span class="vael-tok-cmt">/** WHATWG `WritableStreamDefaultController` class. @since 0.0.0-alpha.2 */</span>
  WritableStreamDefaultController: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#writablestreamdefaultcontroller">WritableStreamDefaultController</a>;
  <span class="vael-tok-cmt">/** WHATWG `TransformStream` class. @since 0.0.0-alpha.2 */</span>
  TransformStream: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#transformstream">TransformStream</a>;
  <span class="vael-tok-cmt">/** WHATWG `TransformStreamDefaultController` class. @since 0.0.0-alpha.2 */</span>
  TransformStreamDefaultController: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#transformstreamdefaultcontroller">TransformStreamDefaultController</a>;
  <span class="vael-tok-cmt">/** Byte-length queuing strategy class. @since 0.0.0-alpha.2 */</span>
  ByteLengthQueuingStrategy: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#bytelengthqueuingstrategy">ByteLengthQueuingStrategy</a>;
  <span class="vael-tok-cmt">/** Chunk-count queuing strategy class. @since 0.0.0-alpha.2 */</span>
  CountQueuingStrategy: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#countqueuingstrategy">CountQueuingStrategy</a>;
  <span class="vael-tok-cmt">/** BYOB reader class for byte streams. @since 0.0.0-alpha.23 */</span>
  ReadableStreamBYOBReader: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readablestreambyobreader">ReadableStreamBYOBReader</a>;
  <span class="vael-tok-cmt">/** Byte-stream controller class. @since 0.0.0-alpha.23 */</span>
  ReadableByteStreamController: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readablebytestreamcontroller">ReadableByteStreamController</a>;
  <span class="vael-tok-cmt">/** UTF-8 encoding transform stream. @since 0.0.0-alpha.23 */</span>
  TextEncoderStream: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#textencoderstream">TextEncoderStream</a>;
  <span class="vael-tok-cmt">/** Decoding transform stream. @since 0.0.0-alpha.23 */</span>
  TextDecoderStream: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#textdecoderstream">TextDecoderStream</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing all `node:stream/web` classes.
