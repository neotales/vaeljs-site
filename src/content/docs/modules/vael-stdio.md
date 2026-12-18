---
title: "vael:stdio"
description: "Bounded synchronous byte readers, writers, and standard streams."
---

Bounded synchronous byte readers, writers, and standard streams.

Available in native `vjs` and native `vjs-lite` (default `vael-stdio` feature;
absent on `wasm32`). Host stream calls can block indefinitely and synchronous
writes run on the JS thread; a blocked pipe or terminal read is not
cancellable from JavaScript. Embedders must supply a finite or EOF-producing
reader with `RuntimeOptions::with_stdin`; worker termination does not cancel
a blocked host read.

These classes are byte-orientation helpers, not Node or WHATWG streams. On a
Windows interactive console, stdin delivers raw code-page bytes rather than
UTF-8 text; decode with `TextDecoder` and normalize `\r\n` yourself. The
module exposes no TTY detection, terminal size, or raw-mode API, and
`node:tty` `setRawMode` has no native implementation in this runtime.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:stdio"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-stdio</code> (default) in <code>vaeljs-lite-core</code></div>
  <div class="vael-api-note">Available in native <code>vjs</code> and native <code>vjs-lite</code> (default <code>vael-stdio</code> feature); absent on <code>wasm32</code>. Native file runs make process stdin available through <code>vael:stdio</code> to the whole realm; host stream reads and writes can block indefinitely.</div>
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
<div class="vael-api-toc-cat">Classes (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#stdioerror"><div class="vael-api-toc-name"><code>StdioError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error thrown by <code>vael:stdio</code> operations, with an own stable <code>code</code>.</div></a>
<a class="vael-api-toc-item" href="#readable"><div class="vael-api-toc-name"><code>Readable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronous byte reader over either an owned snapshot copy of a <code>Uint8Array</code> or, with <code>Readable.from</code>, a caller-owned live view.</div></a>
<a class="vael-api-toc-item" href="#writable"><div class="vael-api-toc-name"><code>Writable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronous byte writer (a bounded in-memory buffer or a shared host stream <code>stdout</code>/<code>stderr</code>). Writes to host streams are synchronous an...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#stdioerrorcode"><div class="vael-api-toc-name"><code>StdioErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error codes reported on <code>StdioError.code</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#max_bytes"><div class="vael-api-toc-name"><code>MAX_BYTES</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Maximum byte capacity of one memory-backed stream or single <code>writeSync</code> chunk (<code>8 MiB</code> / <code>8_388_608</code> bytes).</div></a>
<a class="vael-api-toc-item" href="#stdin"><div class="vael-api-toc-name"><code>stdin</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Shared host input. Native file runs grant standard input to the whole realm; embeds and workers have no reader by default. Reads block sy...</div></a>
<a class="vael-api-toc-item" href="#stdout"><div class="vael-api-toc-name"><code>stdout</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Shared host writer targeting the current runtime's standard output. The instance is shared realm-wide: <code>end()</code> or <code>close()</code> through any i...</div></a>
<a class="vael-api-toc-item" href="#stderr"><div class="vael-api-toc-name"><code>stderr</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Shared host writer targeting the current runtime's standard error. The instance is shared realm-wide: <code>end()</code> or <code>close()</code> through any im...</div></a>
</div></div>
</div>

## Classes

### StdioError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> StdioError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#stdioerrorcode">StdioErrorCode</a>, message: <span class="vael-tok-kw">string</span>);
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;StdioError&quot;</span>;
  code: <a class="vael-type-link" href="#stdioerrorcode">StdioErrorCode</a>;
}</code></pre>

Error thrown by `vael:stdio` operations, with an own stable `code`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#stdioerrorcode">StdioErrorCode</a>, message: <span class="vael-tok-kw">string</span>);</code></pre>

Create a `StdioError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#stdioerrorcode">StdioErrorCode</a></code></td><td>Machine-readable <code>StdioErrorCode</code>.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable error message.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { StdioError } from "vael:stdio";

const err = new StdioError("VAEL_STDIO_LIMIT", "too large");
console.log(err.code); // "VAEL_STDIO_LIMIT"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;StdioError&quot;</span></code></td><td>Error name (<code>&quot;StdioError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>code</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#stdioerrorcode">StdioErrorCode</a></code></td><td>Stable machine-readable error code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### Readable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Readable {
  <span class="vael-tok-kw">constructor</span>(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>);
  <span class="vael-tok-kw">static</span> from(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#readable">Readable</a>;
  <span class="vael-tok-kw">readonly</span> remaining: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  readSync(target: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">number</span>;
  readAll(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  readLine(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  close(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Synchronous byte reader over either an owned snapshot copy of a
`Uint8Array` or, with `Readable.from`, a caller-owned live view.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>);</code></pre>

Copy `bytes` (attached view, at most `MAX_BYTES`) into reader-owned storage.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bytes</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Attached source byte view (at most <code>MAX_BYTES</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>bytes</code> is not a <code>Uint8Array</code> or arity is wrong.</li><li><code>StdioError</code> — with <code>code</code> <code>&quot;VAEL_STDIO_DETACHED&quot;</code> or <code>&quot;VAEL_STDIO_LIMIT&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "vael:stdio";

const reader = new Readable(new Uint8Array([65, 66, 67]));
console.log(reader.remaining); // 3
reader.close();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>remaining</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Remaining unread bytes (<code>0</code> at EOF and after <code>close()</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>close()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Readable.from

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> from(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#readable">Readable</a>;</code></pre>

Create a zero-copy reader over an attached view without the snapshot copy
or `MAX_BYTES` constructor limit. Later caller mutation or detachment is
visible to the reader.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bytes</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Attached source byte view.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readable">Readable</a></code> — Reader over <code>bytes</code> without copying.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>bytes</code> is not a <code>Uint8Array</code> or arity is wrong.</li><li><code>StdioError</code> — with <code>code</code> <code>&quot;VAEL_STDIO_DETACHED&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "vael:stdio";

const reader = Readable.from(new Uint8Array([1, 2, 3]));
console.log(reader.remaining); // 3
reader.close();
```

#### Readable.readSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>readSync(target: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">number</span>;</code></pre>

Copy up to `target.byteLength` remaining bytes into `target`, returning
the number of bytes copied (`0` at EOF). `target` must be at most
`MAX_BYTES`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Attached, non-empty <code>Uint8Array</code> of at most <code>MAX_BYTES</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of bytes copied into <code>target</code> (<code>0</code> at EOF).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>target</code> is not a <code>Uint8Array</code> or arity is wrong.</li><li><code>StdioError</code> — with <code>code</code> <code>&quot;VAEL_STDIO_CLOSED&quot;</code>, <code>&quot;VAEL_STDIO_DETACHED&quot;</code>, <code>&quot;VAEL_STDIO_ARGUMENT&quot;</code> (empty <code>target</code>), or <code>&quot;VAEL_STDIO_LIMIT&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "vael:stdio";

const r = new Readable(new Uint8Array([1, 2, 3]));
const buf = new Uint8Array(2);
console.log(r.readSync(buf), r.remaining); // 2 1
r.close();
```

#### Readable.readAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>readAll(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Copy all remaining bytes into a fresh `Uint8Array` and advance to EOF.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Fresh copy of the remaining bytes (at most <code>MAX_BYTES</code>).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>StdioError</code> — with <code>code</code> <code>&quot;VAEL_STDIO_CLOSED&quot;</code>, <code>&quot;VAEL_STDIO_DETACHED&quot;</code>, or <code>&quot;VAEL_STDIO_LIMIT&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "vael:stdio";

const all = new Readable(new Uint8Array([1, 2])).readAll();
console.log(all.length); // 2
```

#### Readable.readLine

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>readLine(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Read one UTF-8 line ending at `\n` (or EOF), advancing past the line
terminator.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Decoded line without the terminator, or <code>null</code> at EOF.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>StdioError</code> — with <code>code</code> <code>&quot;VAEL_STDIO_CLOSED&quot;</code>, <code>&quot;VAEL_STDIO_DETACHED&quot;</code>, <code>&quot;VAEL_STDIO_LIMIT&quot;</code>, or <code>&quot;VAEL_STDIO_UNAVAILABLE&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "vael:stdio";

const line = new Readable(new TextEncoder().encode("hi\n")).readLine();
console.log(line); // "hi"
```

#### Readable.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Release the snapshot or live view reference. Idempotent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Readable } from "vael:stdio";

const reader = new Readable(new Uint8Array([1, 2]));
reader.close();
console.log(reader.closed, reader.remaining); // true 0
```

### Writable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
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

Synchronous byte writer (a bounded in-memory buffer or a shared host stream
`stdout`/`stderr`). Writes to host streams are synchronous and flush before
returning.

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
the number of bytes accepted. Host writes flush before returning and may
have written part or all of the chunk before reporting an I/O error. A
closed pipe (`EPIPE`) is treated as benign and returns the chunk length.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td><code>Uint8Array</code> or UTF-8 string (total memory capacity max <code>MAX_BYTES</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of bytes written.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument type or arity.</li><li><code>StdioError</code> — with <code>code</code> <code>&quot;VAEL_STDIO_CLOSED&quot;</code>, <code>&quot;VAEL_STDIO_ENDED&quot;</code>, <code>&quot;VAEL_STDIO_DETACHED&quot;</code>, <code>&quot;VAEL_STDIO_LIMIT&quot;</code>, or <code>&quot;VAEL_STDIO_WRITE&quot;</code>.</li></ul></div>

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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>StdioError</code> — with <code>code</code> <code>&quot;VAEL_STDIO_CLOSED&quot;</code> or <code>&quot;VAEL_STDIO_NOT_MEMORY&quot;</code> (when called on <code>stdout</code> or <code>stderr</code>).</li></ul></div>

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

Release memory-backed content and retire the writer. Idempotent. Does not
close the underlying OS file descriptor for `stdout`/`stderr`.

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

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> StdioErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_STDIO_DETACHED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_STDIO_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_STDIO_ARGUMENT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_STDIO_UNAVAILABLE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_STDIO_READ&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_STDIO_WRITE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_STDIO_CLOSED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_STDIO_ENDED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_STDIO_NOT_MEMORY&quot;</span>;</code></pre>

Error codes reported on `StdioError.code`.

## Constants

### MAX_BYTES

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> MAX_BYTES: <span class="vael-tok-num">8388608</span>;</code></pre>

Maximum byte capacity of one memory-backed stream or single `writeSync`
chunk (`8 MiB` / `8_388_608` bytes).

### stdin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> stdin: {
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  readSync(target: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">number</span>;
  readAll(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  readLine(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  close(): <span class="vael-tok-kw">void</span>;
};</code></pre>

Shared host input. Native file runs grant standard input to the whole realm;
embeds and workers have no reader by default. Reads block synchronously and
cannot be cancelled or timed out from JavaScript; supply a finite or
EOF-producing reader.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the shared wrapper has been closed, regardless of EOF.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### stdin.readSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>readSync(target: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">number</span>;</code></pre>

Read into an attached, nonempty view of at most `MAX_BYTES`. Returns the
number of bytes read (possibly short), or `0` only at EOF. Leaves the
unfilled tail untouched. Can block indefinitely.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Attached, non-empty <code>Uint8Array</code> of at most <code>MAX_BYTES</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of bytes read, or <code>0</code> at EOF.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for bad arity or a non-<code>Uint8Array</code> target.</li><li><code>StdioError</code> — with <code>code</code> <code>&quot;VAEL_STDIO_CLOSED&quot;</code>, <code>&quot;VAEL_STDIO_DETACHED&quot;</code>, <code>&quot;VAEL_STDIO_ARGUMENT&quot;</code> (empty target), <code>&quot;VAEL_STDIO_LIMIT&quot;</code>, <code>&quot;VAEL_STDIO_UNAVAILABLE&quot;</code> (no reader supplied), or <code>&quot;VAEL_STDIO_READ&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdin, stdout } from "vael:stdio";
const target = new Uint8Array(4096);
for (let count; (count = stdin.readSync(target)) !== 0;) {
  stdout.writeSync(target.subarray(0, count));
}
```

#### stdin.readAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>readAll(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Read standard input until EOF into one fresh `Uint8Array`, bounded by
`MAX_BYTES`. Blocks until EOF or the bound is exceeded.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Fresh copy of all bytes read until EOF.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>StdioError</code> — with <code>code</code> <code>&quot;VAEL_STDIO_CLOSED&quot;</code>, <code>&quot;VAEL_STDIO_LIMIT&quot;</code>, <code>&quot;VAEL_STDIO_UNAVAILABLE&quot;</code>, or <code>&quot;VAEL_STDIO_READ&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdin } from "vael:stdio";

const bytes = stdin.readAll();
console.log(bytes.length);
```

#### stdin.readLine

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>readLine(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Read one UTF-8 line from standard input ending at `\n` (or EOF).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Decoded line without the terminator, or <code>null</code> at EOF.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>StdioError</code> — with <code>code</code> <code>&quot;VAEL_STDIO_CLOSED&quot;</code>, <code>&quot;VAEL_STDIO_LIMIT&quot;</code>, <code>&quot;VAEL_STDIO_UNAVAILABLE&quot;</code>, or <code>&quot;VAEL_STDIO_READ&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdin } from "vael:stdio";

const line = stdin.readLine();
console.log(line);
```

#### stdin.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Retire this wrapper for all importers without closing the host reader.
Idempotent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdin } from "vael:stdio";
stdin.close();
console.log(stdin.closed); // true
```

### stdout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> stdout: <a class="vael-type-link" href="#writable">Writable</a>;</code></pre>

Shared host writer targeting the current runtime's standard output. The
instance is shared realm-wide: `end()` or `close()` through any import
retires it for every importer until the runtime ends. It does not close the
OS descriptor.

### stderr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> stderr: <a class="vael-type-link" href="#writable">Writable</a>;</code></pre>

Shared host writer targeting the current runtime's standard error. The
instance is shared realm-wide: `end()` or `close()` through any import
retires it for every importer until the runtime ends. It does not close the
OS descriptor.
