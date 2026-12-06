---
title: "vael:stdio"
description: "Bounded synchronous byte readers, writers, and standard output streams."
---

Bounded synchronous byte readers, writers, and standard output streams.

Available in the `vjs` (`vaeljs`) runtime only; absent in `vjs-lite`.
Provides memory-backed `Readable` / `Writable` byte streams bounded by
`MAX_BYTES` (`8 MiB`) and synchronous host `stdout` / `stderr` writers.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:stdio"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code> (absent in <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { Readable, Writable, stdout } from "vael:stdio";

const reader = new Readable(new Uint8Array([104, 105]));
const out = new Uint8Array(2);
reader.readSync(out);
reader.close();

const writer = new Writable();
writer.writeSync("hello\n");
writer.end();
stdout.writeSync(writer.toUint8Array());
writer.close();
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#readable"><div class="vael-api-toc-name"><code>Readable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronous reader over an owned snapshot copy of a <code>Uint8Array</code>.</div></a>
<a class="vael-api-toc-item" href="#writable"><div class="vael-api-toc-name"><code>Writable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronous byte writer (either a bounded in-memory buffer or a shared host stream <code>stdout</code>/<code>stderr</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#stdioerrorcode"><div class="vael-api-toc-name"><code>StdioErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error codes reported on <code>StdioError.code</code> (<code>name = &quot;StdioError&quot;</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#max_bytes"><div class="vael-api-toc-name"><code>MAX_BYTES</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Maximum byte capacity of one memory-backed stream or single <code>writeSync</code> chunk (<code>8 MiB</code> / <code>8_388_608</code> bytes).</div></a>
<a class="vael-api-toc-item" href="#stdout"><div class="vael-api-toc-name"><code>stdout</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Shared host writer targeting the current runtime's standard output.</div></a>
<a class="vael-api-toc-item" href="#stderr"><div class="vael-api-toc-name"><code>stderr</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Shared host writer targeting the current runtime's standard error.</div></a>
</div></div>
</div>

## Classes

### Readable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Readable {
  <span class="vael-tok-kw">constructor</span>(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>);
  <span class="vael-tok-kw">readonly</span> remaining: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  readSync(target: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">number</span>;
  close(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Synchronous reader over an owned snapshot copy of a `Uint8Array`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>);</code></pre>

Copy `bytes` (attached view, at most `MAX_BYTES`) into reader-owned storage.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bytes</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Attached source byte view (at most <code>MAX_BYTES</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>bytes</code> is not a <code>Uint8Array</code> or arity is wrong.</li><li><code>Error</code> — (<code>name = &quot;StdioError&quot;</code>) with <code>code</code> <code>&quot;VAEL_STDIO_DETACHED&quot;</code> or <code>&quot;VAEL_STDIO_LIMIT&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "vael:stdio";

const reader = new Readable(new Uint8Array([65, 66, 67]));
console.log(reader.remaining); // 3
reader.close();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>remaining</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Remaining unread bytes (<code>0</code> at EOF and after <code>close()</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>close()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Readable.readSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>readSync(target: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">number</span>;</code></pre>

Copy up to `target.byteLength` remaining bytes into `target`, returning
the number of bytes copied (`0` at EOF).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Attached, non-empty <code>Uint8Array</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of bytes copied into <code>target</code> (<code>0</code> at EOF).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>target</code> is not a <code>Uint8Array</code> or arity is wrong.</li><li><code>Error</code> — (<code>name = &quot;StdioError&quot;</code>) with <code>code</code> <code>&quot;VAEL_STDIO_CLOSED&quot;</code>, <code>&quot;VAEL_STDIO_DETACHED&quot;</code>, or <code>&quot;VAEL_STDIO_ARGUMENT&quot;</code> (empty <code>target</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "vael:stdio";

const r = new Readable(new Uint8Array([1, 2, 3]));
const buf = new Uint8Array(2);
console.log(r.readSync(buf), r.remaining); // 2 1
r.close();
```

#### Readable.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Release the owned byte snapshot. Idempotent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "vael:stdio";

const reader = new Readable(new Uint8Array([1, 2]));
reader.close();
console.log(reader.closed, reader.remaining); // true 0
```

### Writable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Writable {
  <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;memory&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | <span class="vael-tok-str">&quot;stderr&quot;</span>;
  <span class="vael-tok-kw">readonly</span> length: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> ended: <span class="vael-tok-kw">boolean</span>;
  writeSync(chunk: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">number</span>;
  end(): <span class="vael-tok-kw">void</span>;
  toUint8Array(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  close(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Synchronous byte writer (either a bounded in-memory buffer or a shared
host stream `stdout`/`stderr`).

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

Create an empty memory-backed writer (capacity bounded by `MAX_BYTES`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Writable } from "vael:stdio";

const writer = new Writable();
console.log(writer.kind, writer.length); // "memory" 0
writer.close();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>kind</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;memory&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | <span class="vael-tok-str">&quot;stderr&quot;</span></code></td><td>Stream backing kind.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Bytes retained by a memory writer (<code>0</code> for host streams or after <code>close()</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>close()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>ended</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>end()</code> or <code>close()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Writable.writeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>writeSync(chunk: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Synchronously append `chunk` (or write it to the host stream), returning
the number of bytes accepted.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><code>Uint8Array</code> or UTF-8 string (total memory capacity max <code>MAX_BYTES</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of bytes written.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument type or arity.</li><li><code>Error</code> — (<code>name = &quot;StdioError&quot;</code>) with <code>code</code> <code>&quot;VAEL_STDIO_CLOSED&quot;</code>, <code>&quot;VAEL_STDIO_ENDED&quot;</code>, <code>&quot;VAEL_STDIO_DETACHED&quot;</code>, <code>&quot;VAEL_STDIO_LIMIT&quot;</code>, or <code>&quot;VAEL_STDIO_WRITE&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Writable } from "vael:stdio";

const w = new Writable();
console.log(w.writeSync("hello")); // 5
w.close();
```

#### Writable.end

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>end(): <span class="vael-tok-kw">void</span>;</code></pre>

Stop accepting writes while keeping memory-backed content readable. Idempotent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Writable } from "vael:stdio";

const writer = new Writable();
writer.writeSync("done");
writer.end();
console.log(writer.ended, writer.toUint8Array().byteLength); // true 4
writer.close();
```

#### Writable.toUint8Array

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toUint8Array(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Return a fresh `Uint8Array` copy of a memory-backed writer's contents.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Fresh <code>Uint8Array</code> copy of accumulated bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>name = &quot;StdioError&quot;</code>) with <code>code</code> <code>&quot;VAEL_STDIO_CLOSED&quot;</code> or <code>&quot;VAEL_STDIO_NOT_MEMORY&quot;</code> (when called on <code>stdout</code> or <code>stderr</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Writable } from "vael:stdio";

const writer = new Writable();
writer.writeSync(new Uint8Array([10, 20]));
const copy = writer.toUint8Array();
console.log(copy.byteLength); // 2
writer.close();
```

#### Writable.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Release memory-backed content and retire the writer. Idempotent.
Does not close the underlying OS file descriptor for `stdout`/`stderr`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Writable } from "vael:stdio";

const writer = new Writable();
writer.writeSync("temp");
writer.close();
console.log(writer.closed, writer.length); // true 0
```

## Type Aliases

### StdioErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> StdioErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_STDIO_DETACHED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_STDIO_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_STDIO_ARGUMENT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_STDIO_WRITE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_STDIO_CLOSED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_STDIO_ENDED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_STDIO_NOT_MEMORY&quot;</span>;</code></pre>

Error codes reported on `StdioError.code` (`name = "StdioError"`).

## Constants

### MAX_BYTES

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> MAX_BYTES: <span class="vael-tok-num">8388608</span>;</code></pre>

Maximum byte capacity of one memory-backed stream or single `writeSync`
chunk (`8 MiB` / `8_388_608` bytes).

### stdout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> stdout: <a class="vael-type-link" href="#writable">Writable</a>;</code></pre>

Shared host writer targeting the current runtime's standard output.

### stderr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> stderr: <a class="vael-type-link" href="#writable">Writable</a>;</code></pre>

Shared host writer targeting the current runtime's standard error.
