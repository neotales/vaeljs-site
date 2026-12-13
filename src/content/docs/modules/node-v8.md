---
title: "node:v8"
description: "Heap statistics and structured serialization for the current engine."
---

Heap statistics and structured serialization for the current engine.

V8 uses its native serialization format, including Node's default
ArrayBuffer view encoding. Lite uses VaelJS wire format version 1;
its buffers are not interchangeable with Node or V8.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:v8"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Supports <code>serialize</code>/<code>deserialize</code>, <code>Serializer</code>/<code>Deserializer</code> (native V8 format on <code>vjs</code>; VaelJS wire format v1 on <code>vjs-lite</code>, max 32 MiB), and heap statistics (<code>getHeapStatistics</code>, <code>getHeapSpaceStatistics</code>, <code>getHeapCodeStatistics</code>). <code>getHeapSnapshot()</code> throws <code>ERR_NOT_IMPLEMENTED</code>, <code>setFlagsFromString()</code> is a no-op, and <code>startupSnapshot.isBuildingSnapshot()</code> is always <code>false</code>. Runs on both <code>vjs</code> and native <code>vjs-lite</code>; not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { deserialize, serialize } from "node:v8";
console.log(deserialize(serialize({ count: 42n })));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#cacheddataversiontag"><div class="vael-api-toc-name"><code>cachedDataVersionTag</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc">Returns zero; code-cache version tagging is not implemented.</div></a>
<a class="vael-api-toc-item" href="#getheapstatistics"><div class="vael-api-toc-name"><code>getHeapStatistics</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc">Byte counters; Lite reports zero for unavailable V8-only counters.</div></a>
<a class="vael-api-toc-item" href="#getheapspacestatistics"><div class="vael-api-toc-name"><code>getHeapSpaceStatistics</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc">Returns an empty list on Lite.</div></a>
<a class="vael-api-toc-item" href="#getheapcodestatistics"><div class="vael-api-toc-name"><code>getHeapCodeStatistics</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc">V8 code and metadata counters, or zero counters on Lite.</div></a>
<a class="vael-api-toc-item" href="#getheapsnapshot"><div class="vael-api-toc-name"><code>getHeapSnapshot</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc">Throws <code>ERR_NOT_IMPLEMENTED</code>.</div></a>
<a class="vael-api-toc-item" href="#setflagsfromstring"><div class="vael-api-toc-name"><code>setFlagsFromString</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc">No-op. Runtime flags cannot be changed through this API.</div></a>
<a class="vael-api-toc-item" href="#takecoverage"><div class="vael-api-toc-name"><code>takeCoverage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc">No-op.</div></a>
<a class="vael-api-toc-item" href="#stopcoverage"><div class="vael-api-toc-name"><code>stopCoverage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc">No-op.</div></a>
<a class="vael-api-toc-item" href="#serialize"><div class="vael-api-toc-name"><code>serialize</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc">Encode a structured value into at most 32 MiB of wire data.</div></a>
<a class="vael-api-toc-item" href="#deserialize"><div class="vael-api-toc-name"><code>deserialize</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc">Decode bytes written by the engine's corresponding serializer.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#serializer"><div class="vael-api-toc-name"><code>Serializer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc">Writes at most 32 MiB of cumulative output before each <code>releaseBuffer()</code>. An over-budget write throws a RangeError. Discard the serialize...</div></a>
<a class="vael-api-toc-item" href="#deserializer"><div class="vael-api-toc-name"><code>Deserializer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#defaultserializer"><div class="vael-api-toc-name"><code>DefaultSerializer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc">V8 encodes view bytes without unrelated bytes from their backing buffer.</div></a>
<a class="vael-api-toc-item" href="#defaultdeserializer"><div class="vael-api-toc-name"><code>DefaultDeserializer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#heapstatistics"><div class="vael-api-toc-name"><code>HeapStatistics</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#heapspacestatistics"><div class="vael-api-toc-name"><code>HeapSpaceStatistics</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#heapcodestatistics"><div class="vael-api-toc-name"><code>HeapCodeStatistics</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#startupsnapshot"><div class="vael-api-toc-name"><code>StartupSnapshot</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#startupsnapshot-1"><div class="vael-api-toc-name"><code>startupSnapshot</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></span></div><div class="vael-api-toc-desc">Default export of <code>node:v8</code>.</div></a>
</div></div>
</div>

## Functions

### cachedDataVersionTag

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cachedDataVersionTag(): <span class="vael-tok-kw">number</span>;</code></pre>

Returns zero; code-cache version tagging is not implemented.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cachedDataVersionTag } from "node:v8";
console.log(cachedDataVersionTag());
```

### getHeapStatistics

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getHeapStatistics(): <a class="vael-type-link" href="#heapstatistics">HeapStatistics</a>;</code></pre>

Byte counters; Lite reports zero for unavailable V8-only counters.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#heapstatistics">HeapStatistics</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getHeapStatistics } from "node:v8";
console.log(getHeapStatistics().used_heap_size);
```

### getHeapSpaceStatistics

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getHeapSpaceStatistics(): <a class="vael-type-link" href="#heapspacestatistics">HeapSpaceStatistics</a>[];</code></pre>

Returns an empty list on Lite.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#heapspacestatistics">HeapSpaceStatistics</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getHeapSpaceStatistics } from "node:v8";
console.log(getHeapSpaceStatistics().map((space) => space.space_name));
```

### getHeapCodeStatistics

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getHeapCodeStatistics(): <a class="vael-type-link" href="#heapcodestatistics">HeapCodeStatistics</a>;</code></pre>

V8 code and metadata counters, or zero counters on Lite.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#heapcodestatistics">HeapCodeStatistics</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getHeapCodeStatistics } from "node:v8";
console.log(getHeapCodeStatistics().bytecode_and_metadata_size);
```

### getHeapSnapshot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getHeapSnapshot(): <span class="vael-tok-kw">never</span>;</code></pre>

Throws `ERR_NOT_IMPLEMENTED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getHeapSnapshot } from "node:v8";
try { getHeapSnapshot(); } catch (error) { console.log(String(error)); }
```

### setFlagsFromString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setFlagsFromString(flags: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

No-op. Runtime flags cannot be changed through this API.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>flags</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setFlagsFromString } from "node:v8";
setFlagsFromString("");
```

### takeCoverage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> takeCoverage(): <span class="vael-tok-kw">void</span>;</code></pre>

No-op.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { takeCoverage } from "node:v8";
takeCoverage();
```

### stopCoverage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stopCoverage(): <span class="vael-tok-kw">void</span>;</code></pre>

No-op.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stopCoverage } from "node:v8";
stopCoverage();
```

### serialize

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> serialize(value: <span class="vael-tok-kw">unknown</span>): import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).Buffer;</code></pre>

Encode a structured value into at most 32 MiB of wire data.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).Buffer</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { serialize } from "node:v8";
const bytes = serialize({ count: 42n });
```

### deserialize

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deserialize(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Decode bytes written by the engine's corresponding serializer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deserialize, serialize } from "node:v8";
console.log(deserialize(serialize({ count: 42n })));
```

## Classes

### Serializer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Serializer {
  writeHeader(): <span class="vael-tok-kw">void</span>;
  writeValue(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
  releaseBuffer(): import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).Buffer;
  transferArrayBuffer(id: <span class="vael-tok-kw">number</span>, arrayBuffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>): <span class="vael-tok-kw">void</span>;
  writeUint32(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  writeUint64(hi: <span class="vael-tok-kw">number</span>, lo: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  writeDouble(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  writeRawBytes(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Writes at most 32 MiB of cumulative output before each `releaseBuffer()`.
An over-budget write throws a RangeError. Discard the serializer after a failed `writeValue()`.

<div class="vael-api-sublabel">Methods</div>

#### Serializer.writeHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>writeHeader(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Serializer } from "node:v8";
new Serializer().writeHeader();
```

#### Serializer.writeValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>writeValue(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Serializer } from "node:v8";
new Serializer().writeValue({ count: 42 });
```

#### Serializer.releaseBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>releaseBuffer(): import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).Buffer;</code></pre>

Returns the bytes written so far and clears the writer's output buffer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).Buffer</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Serializer } from "node:v8";
const writer = new Serializer();
writer.writeHeader();
console.log(writer.releaseBuffer().length);
```

#### Serializer.transferArrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>transferArrayBuffer(id: <span class="vael-tok-kw">number</span>, arrayBuffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Registers a buffer supplied separately to the reader; does not detach it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>id</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>arrayBuffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Serializer } from "node:v8";
new Serializer().transferArrayBuffer(1, new ArrayBuffer(8));
```

#### Serializer.writeUint32

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>writeUint32(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Serializer } from "node:v8";
new Serializer().writeUint32(1);
```

#### Serializer.writeUint64

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>writeUint64(hi: <span class="vael-tok-kw">number</span>, lo: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hi</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>lo</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Serializer } from "node:v8";
new Serializer().writeUint64(0, 1);
```

#### Serializer.writeDouble

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>writeDouble(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Serializer } from "node:v8";
new Serializer().writeDouble(1.5);
```

#### Serializer.writeRawBytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>writeRawBytes(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bytes</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Serializer } from "node:v8";
new Serializer().writeRawBytes(new Uint8Array([1, 2]));
```

### Deserializer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Deserializer {
  <span class="vael-tok-kw">constructor</span>(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>);
  readHeader(): <span class="vael-tok-kw">boolean</span>;
  readValue(): <span class="vael-tok-kw">unknown</span>;
  transferArrayBuffer(id: <span class="vael-tok-kw">number</span>, arrayBuffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>): <span class="vael-tok-kw">void</span>;
  getWireFormatVersion(): <span class="vael-tok-kw">number</span>;
  readUint32(): <span class="vael-tok-kw">number</span>;
  readUint64(): [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>];
  readDouble(): <span class="vael-tok-kw">number</span>;
  readRawBytes(length: <span class="vael-tok-kw">number</span>): import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).Buffer;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Deserializer, serialize } from "node:v8";
const reader = new Deserializer(serialize(42));
```

<div class="vael-api-sublabel">Methods</div>

#### Deserializer.readHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>readHeader(): <span class="vael-tok-kw">boolean</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Deserializer, serialize } from "node:v8";
console.log(new Deserializer(serialize(42)).readHeader());
```

#### Deserializer.readValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>readValue(): <span class="vael-tok-kw">unknown</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Deserializer, serialize } from "node:v8";
const reader = new Deserializer(serialize(42));
reader.readHeader();
console.log(reader.readValue());
```

#### Deserializer.transferArrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>transferArrayBuffer(id: <span class="vael-tok-kw">number</span>, arrayBuffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>id</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>arrayBuffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Deserializer, serialize } from "node:v8";
new Deserializer(serialize(null)).transferArrayBuffer(1, new ArrayBuffer(8));
```

#### Deserializer.getWireFormatVersion

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>getWireFormatVersion(): <span class="vael-tok-kw">number</span>;</code></pre>

Zero before reading a header; Lite reports 1 after a successful header read.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Deserializer, serialize } from "node:v8";
const reader = new Deserializer(serialize(42));
reader.readHeader();
console.log(reader.getWireFormatVersion());
```

#### Deserializer.readUint32

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>readUint32(): <span class="vael-tok-kw">number</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Deserializer, Serializer } from "node:v8";
const writer = new Serializer();
writer.writeUint32(42);
console.log(new Deserializer(writer.releaseBuffer()).readUint32());
```

#### Deserializer.readUint64

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>readUint64(): [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>];</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Deserializer, Serializer } from "node:v8";
const writer = new Serializer();
writer.writeUint64(0, 42);
console.log(new Deserializer(writer.releaseBuffer()).readUint64());
```

#### Deserializer.readDouble

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>readDouble(): <span class="vael-tok-kw">number</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Deserializer, Serializer } from "node:v8";
const writer = new Serializer();
writer.writeDouble(1.5);
console.log(new Deserializer(writer.releaseBuffer()).readDouble());
```

#### Deserializer.readRawBytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>readRawBytes(length: <span class="vael-tok-kw">number</span>): import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).Buffer;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).Buffer</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Deserializer, Serializer } from "node:v8";
const writer = new Serializer();
writer.writeRawBytes(new Uint8Array([1]));
console.log(new Deserializer(writer.releaseBuffer()).readRawBytes(1));
```

### DefaultSerializer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> DefaultSerializer <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#serializer">Serializer</a> { }</code></pre>

V8 encodes view bytes without unrelated bytes from their backing buffer.

### DefaultDeserializer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> DefaultDeserializer <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#deserializer">Deserializer</a> { }</code></pre>

## Interfaces

### HeapStatistics

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> HeapStatistics {
  total_heap_size: <span class="vael-tok-kw">number</span>;
  total_heap_size_executable: <span class="vael-tok-kw">number</span>;
  total_physical_size: <span class="vael-tok-kw">number</span>;
  total_available_size: <span class="vael-tok-kw">number</span>;
  used_heap_size: <span class="vael-tok-kw">number</span>;
  heap_size_limit: <span class="vael-tok-kw">number</span>;
  malloced_memory: <span class="vael-tok-kw">number</span>;
  peak_malloced_memory: <span class="vael-tok-kw">number</span>;
  does_zap_garbage: <span class="vael-tok-kw">number</span>;
  number_of_native_contexts: <span class="vael-tok-kw">number</span>;
  number_of_detached_contexts: <span class="vael-tok-kw">number</span>;
  total_global_handles_size: <span class="vael-tok-kw">number</span>;
  used_global_handles_size: <span class="vael-tok-kw">number</span>;
  external_memory: <span class="vael-tok-kw">number</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>total_heap_size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>total_heap_size_executable</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>total_physical_size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>total_available_size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>used_heap_size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>heap_size_limit</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>malloced_memory</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>peak_malloced_memory</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>does_zap_garbage</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>number_of_native_contexts</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>number_of_detached_contexts</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>total_global_handles_size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>used_global_handles_size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>external_memory</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr></tbody></table></div>

### HeapSpaceStatistics

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> HeapSpaceStatistics {
  space_name: <span class="vael-tok-kw">string</span>;
  space_size: <span class="vael-tok-kw">number</span>;
  space_used_size: <span class="vael-tok-kw">number</span>;
  space_available_size: <span class="vael-tok-kw">number</span>;
  physical_space_size: <span class="vael-tok-kw">number</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>space_name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>space_size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>space_used_size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>space_available_size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>physical_space_size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr></tbody></table></div>

### HeapCodeStatistics

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> HeapCodeStatistics {
  code_and_metadata_size: <span class="vael-tok-kw">number</span>;
  bytecode_and_metadata_size: <span class="vael-tok-kw">number</span>;
  external_script_source_size: <span class="vael-tok-kw">number</span>;
  cpu_profiler_metadata_size: <span class="vael-tok-kw">number</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code_and_metadata_size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>bytecode_and_metadata_size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>external_script_source_size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr><tr><td><code>cpu_profiler_metadata_size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.13</span></td></tr></tbody></table></div>

### StartupSnapshot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StartupSnapshot {
  isBuildingSnapshot(): <span class="vael-tok-kw">false</span>;
  addSerializeCallback(callback: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>, data?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;
  addDeserializeCallback(callback: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>, data?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;
  setDeserializeMainFunction(callback: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>, data?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Methods</div>

#### StartupSnapshot.isBuildingSnapshot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>isBuildingSnapshot(): <span class="vael-tok-kw">false</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">false</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startupSnapshot } from "node:v8";
console.log(startupSnapshot.isBuildingSnapshot());
```

#### StartupSnapshot.addSerializeCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>addSerializeCallback(callback: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>, data?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Validates the callback without registering snapshot work in VaelJS.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startupSnapshot as snapshot } from "node:v8";
if (snapshot.isBuildingSnapshot()) snapshot.addSerializeCallback(() => {});
```

#### StartupSnapshot.addDeserializeCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>addDeserializeCallback(callback: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>, data?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startupSnapshot as snapshot } from "node:v8";
if (snapshot.isBuildingSnapshot()) snapshot.addDeserializeCallback(() => {});
```

#### StartupSnapshot.setDeserializeMainFunction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span></div>
<pre class="vael-sig"><code>setDeserializeMainFunction(callback: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>, data?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startupSnapshot as snapshot } from "node:v8";
if (snapshot.isBuildingSnapshot()) snapshot.setDeserializeMainFunction(() => {});
```

## Constants

### startupSnapshot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> startupSnapshot: <a class="vael-type-link" href="#startupsnapshot">StartupSnapshot</a>;</code></pre>

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.13</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> v8: {
  startupSnapshot: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#startupsnapshot-1">startupSnapshot</a>;
  Serializer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#serializer">Serializer</a>;
  Deserializer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deserializer">Deserializer</a>;
  DefaultSerializer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#defaultserializer">DefaultSerializer</a>;
  DefaultDeserializer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#defaultdeserializer">DefaultDeserializer</a>;
  cachedDataVersionTag: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#cacheddataversiontag">cachedDataVersionTag</a>;
  getHeapStatistics: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getheapstatistics">getHeapStatistics</a>;
  getHeapSpaceStatistics: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getheapspacestatistics">getHeapSpaceStatistics</a>;
  getHeapCodeStatistics: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getheapcodestatistics">getHeapCodeStatistics</a>;
  getHeapSnapshot: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getheapsnapshot">getHeapSnapshot</a>;
  setFlagsFromString: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setflagsfromstring">setFlagsFromString</a>;
  takeCoverage: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#takecoverage">takeCoverage</a>;
  stopCoverage: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stopcoverage">stopCoverage</a>;
  serialize: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#serialize">serialize</a>;
  deserialize: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deserialize">deserialize</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> v8;</code></pre>

Default export of `node:v8`.
