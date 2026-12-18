---
title: "node:buffer"
description: "Node-compatible `Buffer` implementation backed by `Uint8Array`."
---

Node-compatible `Buffer` implementation backed by `Uint8Array`.

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:buffer"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note"><code>SlowBuffer</code> is available on both engines. Global <code>Buffer</code> remains opt-in via <code>--node-globals</code>.</div>
</div>

## Example

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from("hello vaeljs", "utf8");
console.log(buf.toString("hex"));
console.log(buf.toString("base64url"));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#atob"><div class="vael-api-toc-name"><code>atob</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Decode a base64-encoded ASCII string into a binary string.</div></a>
<a class="vael-api-toc-item" href="#btoa"><div class="vael-api-toc-name"><code>btoa</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Encode a binary string (bytes <code>0..=255</code>) as base64.</div></a>
<a class="vael-api-toc-item" href="#isutf8"><div class="vael-api-toc-name"><code>isUtf8</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>input</code> contains only valid UTF-8 byte sequences.</div></a>
<a class="vael-api-toc-item" href="#isascii"><div class="vael-api-toc-name"><code>isAscii</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>input</code> contains only 7-bit ASCII bytes (<code>0x00..=0x7F</code>).</div></a>
<a class="vael-api-toc-item" href="#islatin1"><div class="vael-api-toc-name"><code>isLatin1</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if every UTF-16 code unit of <code>input</code> is &lt;= <code>0xFF</code> (the string can be represented in Latin-1 without loss).</div></a>
<a class="vael-api-toc-item" href="#transcode"><div class="vael-api-toc-name"><code>transcode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Convert <code>source</code> bytes from <code>fromEnc</code> to <code>toEnc</code> through a string intermediate. Supported encodings are <code>&quot;utf8&quot;</code>/<code>&quot;utf-8&quot;</code>, <code>&quot;utf16le&quot;</code>/...</div></a>
<a class="vael-api-toc-item" href="#resolveobjecturl"><div class="vael-api-toc-name"><code>resolveObjectURL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Resolve a <code>blob:</code> object URL to its <code>Blob</code>, or <code>undefined</code> when the URL is not a registered blob URL (VaelJS installs no...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#blob"><div class="vael-api-toc-name"><code>Blob</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Immutable, raw-data <code>Blob</code> container exported by <code>node:buffer</code>.</div></a>
<a class="vael-api-toc-item" href="#file"><div class="vael-api-toc-name"><code>File</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">File metadata plus read-only byte content, extending <code>Blob</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#buffer"><div class="vael-api-toc-name"><code>Buffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Fixed-length sequence of bytes extending <code>Uint8Array</code>.</div></a>
<a class="vael-api-toc-item" href="#bufferconstructor"><div class="vael-api-toc-name"><code>BufferConstructor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Constructor and static helpers for Buffer.</div></a>
<a class="vael-api-toc-item" href="#bloboptions"><div class="vael-api-toc-name"><code>BlobOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new Blob(sources, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#bufferconstants"><div class="vael-api-toc-name"><code>BufferConstants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Buffer size limits exposed on <code>buffer.constants</code>.</div></a>
<a class="vael-api-toc-item" href="#slowbufferconstructor"><div class="vael-api-toc-name"><code>SlowBufferConstructor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Legacy constructor signature for deprecated <code>SlowBuffer</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#bufferencoding"><div class="vael-api-toc-name"><code>BufferEncoding</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Supported character encodings for <code>Buffer</code> string conversions.</div></a>
<a class="vael-api-toc-item" href="#transcodeencoding"><div class="vael-api-toc-name"><code>TranscodeEncoding</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Encodings accepted by <code>transcode()</code> for source and target: only the string-conversion encodings (<code>&quot;hex&quot;</code>/<code>&quot;base64&quot;</code>/<code>&quot;base64url&quot;</code> are rej...</div></a>
<a class="vael-api-toc-item" href="#blobpart"><div class="vael-api-toc-name"><code>BlobPart</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">A single part accepted by <code>Blob</code>/<code>File</code> constructors: binary data (buffer, view, or another <code>Blob</code>) or text.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#buffer-1"><div class="vael-api-toc-name"><code>Buffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Fixed-length byte buffer constructor extending <code>Uint8Array</code>.</div></a>
<a class="vael-api-toc-item" href="#slowbuffer"><div class="vael-api-toc-name"><code>SlowBuffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Deprecated unpooled buffer constructor sharing <code>Buffer.prototype</code>.</div></a>
<a class="vael-api-toc-item" href="#constants-1"><div class="vael-api-toc-name"><code>constants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Buffer size limit constants.</div></a>
<a class="vael-api-toc-item" href="#kmaxlength"><div class="vael-api-toc-name"><code>kMaxLength</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Alias of <code>constants.MAX_LENGTH</code> (<code>9007199254740991</code>).</div></a>
<a class="vael-api-toc-item" href="#kstringmaxlength"><div class="vael-api-toc-name"><code>kStringMaxLength</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Alias of <code>constants.MAX_STRING_LENGTH</code> (<code>536870888</code>).</div></a>
<a class="vael-api-toc-item" href="#inspect_max_bytes"><div class="vael-api-toc-name"><code>INSPECT_MAX_BYTES</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Maximum number of bytes inspected by <code>util.inspect</code> for buffers (<code>50</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export object providing <code>{ Buffer, Blob, atob, btoa, isUtf8, isAscii, constants }</code>.</div></a>
</div></div>
</div>

## Functions

### atob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> atob(data: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Decode a base64-encoded ASCII string into a binary string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Base64-encoded string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Decoded binary string (one character per byte).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { atob } from "node:buffer";

console.log(atob("dmFlbGpz")); // "vaeljs"
```

### btoa

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> btoa(data: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Encode a binary string (bytes `0..=255`) as base64.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Binary string to encode.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Base64-encoded ASCII string.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { btoa } from "node:buffer";

console.log(btoa("vaeljs")); // "dmFlbGpz"
```

### isUtf8

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isUtf8(input: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `input` contains only valid UTF-8 byte sequences.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td>Byte buffer or view to validate.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if valid UTF-8, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer, isUtf8 } from "node:buffer";

console.log(isUtf8(Buffer.from("café", "utf8"))); // true
console.log(isUtf8(new Uint8Array([0xff, 0xfe]))); // false
```

### isAscii

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAscii(input: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `input` contains only 7-bit ASCII bytes (`0x00..=0x7F`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td>Byte buffer or view to validate.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if all bytes are ASCII, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer, isAscii } from "node:buffer";

console.log(isAscii(Buffer.from("hello"))); // true
console.log(isAscii(Buffer.from("café", "utf8"))); // false
```

### isLatin1

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isLatin1(input: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if every UTF-16 code unit of `input` is <= `0xFF`
(the string can be represented in Latin-1 without loss).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>String to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>input</code> is Latin-1 representable.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>input</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isLatin1 } from "node:buffer";

console.log(isLatin1("café")); // true
console.log(isLatin1("€")); // false
```

### transcode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> transcode(source: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, fromEnc?: <a class="vael-type-link" href="#transcodeencoding">TranscodeEncoding</a>, toEnc?: <a class="vael-type-link" href="#transcodeencoding">TranscodeEncoding</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Convert `source` bytes from `fromEnc` to `toEnc` through a string
intermediate. Supported encodings are `"utf8"`/`"utf-8"`,
`"utf16le"`/`"utf-16le"`/`"ucs2"`/`"ucs-2"`, `"latin1"`/`"binary"`,
and `"ascii"`. Omitted encodings default to `"utf8"`. Identical
encodings still reconvert/normalize rather than returning a raw
copy. Malformed-source handling is per-encoding, not uniform
replacement: invalid UTF-8 sequences and invalid ASCII source
bytes above `0x7F` become U+FFFD, while malformed UTF-16LE source
preserves lone surrogates as raw code units — transcoding
`"utf16le"` to `"utf16le"` reconverts them unchanged (an odd
trailing byte is dropped rather than replaced), transcoding to
`"utf8"` turns each lone surrogate into U+FFFD, and transcoding
to a single-byte target turns each lone surrogate into `?`,
counted per code point like an astral pair. Code points above a
single-byte target range likewise become `?` (`0x3F`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Buffer or <code>Uint8Array</code> to transcode.</td></tr><tr><td><code>fromEnc</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transcodeencoding">TranscodeEncoding</a></code></td><td>Source encoding.</td></tr><tr><td><code>toEnc</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transcodeencoding">TranscodeEncoding</a></code></td><td>Destination encoding.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — New transcoded <code>Buffer</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>source</code> is not a Buffer/Uint8Array.</li><li><code>Error</code> — with <code>code = &quot;U_ILLEGAL_ARGUMENT_ERROR&quot;</code> for unsupported encoding combinations.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer, transcode } from "node:buffer";

console.log(transcode(Buffer.from("hi", "utf16le"), "utf16le", "utf8").toString()); // "hi"
```

### resolveObjectURL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveObjectURL(url: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#blob">Blob</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Resolve a `blob:` object URL to its `Blob`, or `undefined` when the URL
is not a registered blob URL (VaelJS installs no `URL.createObjectURL`
registry, matching Node.js behavior for unknown URLs).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>URL to resolve.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#blob">Blob</a> | <span class="vael-tok-kw">undefined</span></code> — The registered <code>Blob</code>, or <code>undefined</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveObjectURL } from "node:buffer";

console.log(resolveObjectURL("blob:http://example.com/unknown")); // undefined
```

## Classes

### Blob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Blob {
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">constructor</span>(sources?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#blobpart">BlobPart</a>&gt;, options?: <a class="vael-type-link" href="#bloboptions">BlobOptions</a>);
  arrayBuffer(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>, contentType?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#blob">Blob</a>;
  stream(): import(<span class="vael-tok-str">&quot;node:stream/web&quot;</span>).ReadableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
}</code></pre>

Immutable, raw-data `Blob` container exported by `node:buffer`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(sources?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#blobpart">BlobPart</a>&gt;, options?: <a class="vael-type-link" href="#bloboptions">BlobOptions</a>);</code></pre>

Construct a `Blob` from `sources`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sources</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#blobpart">BlobPart</a>&gt;</code></td><td>Sequence of strings, <code>ArrayBufferView</code>s, <code>ArrayBuffer</code>s, or <code>Blob</code>s.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bloboptions">BlobOptions</a></code></td><td>Optional MIME type and line-ending mode.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Blob } from "node:buffer";

const blob = new Blob(["hello ", "vaeljs"], { type: "text/plain" });
console.log(blob.size, blob.type); // 12, "text/plain"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total size of the <code>Blob</code> in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Normalized MIME media type string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Blob.arrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>arrayBuffer(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Read blob contents into a new `ArrayBuffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Blob } from "node:buffer";

const blob = new Blob(["abc"]);
const ab = await blob.arrayBuffer();
console.log(ab.byteLength); // 3
```

#### Blob.bytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Read blob contents into a `Uint8Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Blob } from "node:buffer";

const blob = new Blob(["abc"]);
const bytes = await blob.bytes();
console.log(bytes[0]); // 97
```

#### Blob.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Decode blob contents as a UTF-8 string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Blob } from "node:buffer";

const blob = new Blob(["hello"]);
console.log(await blob.text()); // "hello"
```

#### Blob.slice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>, contentType?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#blob">Blob</a>;</code></pre>

Return a new `Blob` containing bytes `[start, end)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>contentType</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#blob">Blob</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Blob } from "node:buffer";

const blob = new Blob(["hello world"], { type: "text/plain" });
const sub = blob.slice(0, 5, "text/plain");
console.log(await sub.text()); // "hello"
```

#### Blob.stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>stream(): import(<span class="vael-tok-str">&quot;node:stream/web&quot;</span>).ReadableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Stream the `Blob` contents as a `ReadableStream<Uint8Array>`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:stream/web&quot;</span>).ReadableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Blob } from "node:buffer";

const blob = new Blob(["hello"]);
const reader = blob.stream().getReader();
console.log((await reader.read()).done);
```

### File

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> File <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#blob">Blob</a> {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> lastModified: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">constructor</span>(
      fileBits: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#blobpart">BlobPart</a>&gt;,
      fileName: <span class="vael-tok-kw">string</span>,
      options?: <a class="vael-type-link" href="#bloboptions">BlobOptions</a> &amp; { lastModified?: <span class="vael-tok-kw">number</span> },
    );
}</code></pre>

File metadata plus read-only byte content, extending `Blob`.

`node:buffer`'s `File` is the same constructor as the global `File`
(matching Node.js).

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(
  fileBits: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#blobpart">BlobPart</a>&gt;,
  fileName: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#bloboptions">BlobOptions</a> &amp; { lastModified?: <span class="vael-tok-kw">number</span> },
);</code></pre>

Create a `File` from `fileBits`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fileBits</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#blobpart">BlobPart</a>&gt;</code></td><td>Sequence of strings, <code>ArrayBufferView</code>s, <code>ArrayBuffer</code>s, or <code>Blob</code>s.</td></tr><tr><td><code>fileName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>File name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bloboptions">BlobOptions</a> &amp; { lastModified?: <span class="vael-tok-kw">number</span> }</code></td><td>Optional <code>type</code> (MIME), <code>endings</code>, and <code>lastModified</code> (milliseconds since epoch).</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { File } from "node:buffer";

const file = new File(["hello"], "hello.txt", { type: "text/plain" });
console.log(file.name, file.size); // "hello.txt" 5
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>File name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>lastModified</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Milliseconds since the Unix epoch of last modification.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

## Interfaces

### Buffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Buffer&lt;TArrayBuffer <span class="vael-tok-kw">extends</span> ArrayBufferLike = ArrayBufferLike&gt;
    <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&lt;TArrayBuffer&gt; {
  <span class="vael-tok-kw">readonly</span> buffer: TArrayBuffer;
  toString(encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;
  toJSON(): { <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;Buffer&quot;</span>; data: <span class="vael-tok-kw">number</span>[] };
  equals(otherBuffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">boolean</span>;
  write(<span class="vael-tok-kw">string</span>: <span class="vael-tok-kw">string</span>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <span class="vael-tok-kw">number</span>;
  write(<span class="vael-tok-kw">string</span>: <span class="vael-tok-kw">string</span>, offset: <span class="vael-tok-kw">number</span>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <span class="vael-tok-kw">number</span>;
  write(<span class="vael-tok-kw">string</span>: <span class="vael-tok-kw">string</span>, offset: <span class="vael-tok-kw">number</span>, length: <span class="vael-tok-kw">number</span>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <span class="vael-tok-kw">number</span>;
  copy(
      target: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
      targetStart?: <span class="vael-tok-kw">number</span>,
      sourceStart?: <span class="vael-tok-kw">number</span>,
      sourceEnd?: <span class="vael-tok-kw">number</span>,
    ): <span class="vael-tok-kw">number</span>;
  compare(
      target: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
      targetStart?: <span class="vael-tok-kw">number</span>,
      targetEnd?: <span class="vael-tok-kw">number</span>,
      sourceStart?: <span class="vael-tok-kw">number</span>,
      sourceEnd?: <span class="vael-tok-kw">number</span>,
    ): -<span class="vael-tok-num">1</span> | <span class="vael-tok-num">0</span> | <span class="vael-tok-num">1</span>;
  indexOf(
      value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
      byteOffset?: <span class="vael-tok-kw">number</span>,
      encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>,
    ): <span class="vael-tok-kw">number</span>;
  lastIndexOf(
      value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
      byteOffset?: <span class="vael-tok-kw">number</span>,
      encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>,
    ): <span class="vael-tok-kw">number</span>;
  includes(
      value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
      byteOffset?: <span class="vael-tok-kw">number</span>,
      encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>,
    ): <span class="vael-tok-kw">boolean</span>;
  subarray(begin?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>&lt;TArrayBuffer&gt;;
  slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>&lt;TArrayBuffer&gt;;
  fill(
      value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
      offset?: <span class="vael-tok-kw">number</span>,
      end?: <span class="vael-tok-kw">number</span>,
      encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>,
    ): <span class="vael-tok-kw">this</span>;
  readUInt8(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readInt8(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readUIntLE(offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readUintLE(offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readUIntBE(offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readUintBE(offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readIntLE(offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readIntBE(offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readUInt16BE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readUInt16LE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readInt16BE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readInt16LE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readUInt32BE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readUInt32LE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readInt32BE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readInt32LE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readBigUInt64BE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">bigint</span>;
  readBigUInt64LE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">bigint</span>;
  readBigInt64BE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">bigint</span>;
  readBigInt64LE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">bigint</span>;
  readFloatBE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readFloatLE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readDoubleBE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readDoubleLE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeUInt8(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeInt8(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeUInt16BE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeUInt16LE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeInt16BE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeInt16LE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeUInt32BE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeUInt32LE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeInt32BE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeInt32LE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeBigUInt64BE(value: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeBigUInt64LE(value: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeBigInt64BE(value: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeBigInt64LE(value: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeUIntLE(value: <span class="vael-tok-kw">number</span>, offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeUintLE(value: <span class="vael-tok-kw">number</span>, offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeUIntBE(value: <span class="vael-tok-kw">number</span>, offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeUintBE(value: <span class="vael-tok-kw">number</span>, offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeIntLE(value: <span class="vael-tok-kw">number</span>, offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeIntBE(value: <span class="vael-tok-kw">number</span>, offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeFloatBE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeFloatLE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeDoubleBE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  writeDoubleLE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  swap16(): <span class="vael-tok-kw">this</span>;
  swap32(): <span class="vael-tok-kw">this</span>;
  swap64(): <span class="vael-tok-kw">this</span>;
}</code></pre>

Fixed-length sequence of bytes extending `Uint8Array`.

Provides Node-compatible static constructors (`from`, `alloc`,
`allocUnsafe`, `concat`, `isBuffer`, `isEncoding`, `byteLength`) and
instance helpers (`toString`, `toJSON`, `equals`).

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const a = Buffer.from("vael", "utf8");
const b = Buffer.alloc(4, 0x21);
const combined = Buffer.concat([a, b]);
console.log(combined.toString("utf8")); // "vael!!!!"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>buffer</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">TArrayBuffer</code></td><td>Underlying <code>ArrayBuffer</code> backing this <code>Buffer</code> instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Buffer.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toString(encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Decode bytes `[start, end)` to a string using `encoding` (default `"utf8"`).

Negative `start` or `end` indices are resolved relative to `this.length`.
Invalid UTF-8 sequences are replaced with `U+FFFD`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Output string encoding (default <code>&quot;utf8&quot;</code>).</td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to begin decoding (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to stop decoding, exclusive (default <code>this.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Encoded string representation of the slice.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_UNKNOWN_ENCODING&quot;</code> when <code>encoding</code> is unsupported.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from("hello", "utf8");
console.log(buf.toString("base64")); // "aGVsbG8="
```

#### Buffer.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toJSON(): { <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;Buffer&quot;</span>; data: <span class="vael-tok-kw">number</span>[] };</code></pre>

Return a JSON representation `{ type: "Buffer", data: number[] }`.

Invoked automatically by `JSON.stringify()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;Buffer&quot;</span>; data: <span class="vael-tok-kw">number</span>[] }</code> — Plain object with <code>type: &quot;Buffer&quot;</code> and byte values in <code>data</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from([1, 2, 3]);
console.log(buf.toJSON()); // { type: "Buffer", data: [1, 2, 3] }
```

#### Buffer.equals

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>equals(otherBuffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `this` and `otherBuffer` have identical bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>otherBuffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Other <code>Buffer</code> or <code>Uint8Array</code> to compare against.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if both buffers have the same length and identical byte values.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>otherBuffer</code> is not a <code>Uint8Array</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const a = Buffer.from("abc");
const b = Buffer.from([97, 98, 99]);
console.log(a.equals(b)); // true
```

#### Buffer.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(<span class="vael-tok-kw">string</span>: <span class="vael-tok-kw">string</span>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <span class="vael-tok-kw">number</span>;
write(<span class="vael-tok-kw">string</span>: <span class="vael-tok-kw">string</span>, offset: <span class="vael-tok-kw">number</span>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <span class="vael-tok-kw">number</span>;
write(<span class="vael-tok-kw">string</span>: <span class="vael-tok-kw">string</span>, offset: <span class="vael-tok-kw">number</span>, length: <span class="vael-tok-kw">number</span>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <span class="vael-tok-kw">number</span>;</code></pre>

Write `string` to `this` at `offset` using `encoding` (default `"utf8"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>write(string, encoding?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>string</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>String to encode into <code>this</code>.</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Character encoding (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of bytes written.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>write(string, offset, encoding?)</code></div><p>Write <code>string</code> to <code>this</code> starting at <code>offset</code> using <code>encoding</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>string</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>String to encode into <code>this</code>.</td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to begin writing at.</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Character encoding (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of bytes written.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>write(string, offset, length, encoding?)</code></div><p>Write up to <code>length</code> bytes of <code>string</code> to <code>this</code> starting at <code>offset</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>string</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>String to encode into <code>this</code>.</td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to begin writing at.</td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of bytes to write.</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Character encoding (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of bytes written.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(16);
const n = buf.write("hello", "utf8");
console.log(buf.subarray(0, n).toString("utf8")); // "hello"
```

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(10);
buf.write("abc", 2, "utf8");
buf.write("xyz", 5, 2, "ascii");
console.log(buf.subarray(2, 7).toString("utf8")); // "abcxy"
```

#### Buffer.copy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>copy(
  target: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  targetStart?: <span class="vael-tok-kw">number</span>,
  sourceStart?: <span class="vael-tok-kw">number</span>,
  sourceEnd?: <span class="vael-tok-kw">number</span>,
): <span class="vael-tok-kw">number</span>;</code></pre>

Copy bytes from `[sourceStart, sourceEnd)` of `this` into `target` at `targetStart`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Destination <code>Uint8Array</code> or <code>Buffer</code>.</td></tr><tr><td><code>targetStart</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Destination start offset (default <code>0</code>).</td></tr><tr><td><code>sourceStart</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Source start offset (default <code>0</code>).</td></tr><tr><td><code>sourceEnd</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Source end offset, exclusive (default <code>this.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of bytes copied.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const src = Buffer.from("abcdef");
const dst = Buffer.alloc(4);
src.copy(dst, 0, 2, 6);
console.log(dst.toString("utf8")); // "cdef"
```

#### Buffer.compare

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>compare(
  target: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  targetStart?: <span class="vael-tok-kw">number</span>,
  targetEnd?: <span class="vael-tok-kw">number</span>,
  sourceStart?: <span class="vael-tok-kw">number</span>,
  sourceEnd?: <span class="vael-tok-kw">number</span>,
): -<span class="vael-tok-num">1</span> | <span class="vael-tok-num">0</span> | <span class="vael-tok-num">1</span>;</code></pre>

Compare `this` with `target` lexicographically by byte value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Target <code>Uint8Array</code> or <code>Buffer</code> to compare against.</td></tr><tr><td><code>targetStart</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Start offset in <code>target</code> (default <code>0</code>).</td></tr><tr><td><code>targetEnd</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>End offset in <code>target</code> (default <code>target.length</code>).</td></tr><tr><td><code>sourceStart</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Start offset in <code>this</code> (default <code>0</code>).</td></tr><tr><td><code>sourceEnd</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>End offset in <code>this</code> (default <code>this.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">-<span class="vael-tok-num">1</span> | <span class="vael-tok-num">0</span> | <span class="vael-tok-num">1</span></code> — <code>-1</code>, <code>0</code>, or <code>1</code> indicating sort order.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const a = Buffer.from("abc");
const b = Buffer.from("abd");
console.log(a.compare(b)); // -1
```

#### Buffer.indexOf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>indexOf(
  value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  byteOffset?: <span class="vael-tok-kw">number</span>,
  encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>,
): <span class="vael-tok-kw">number</span>;</code></pre>

Return the first byte index at which `value` is found in `this`, or `-1`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>String, byte integer, or <code>Uint8Array</code> sequence to search for.</td></tr><tr><td><code>byteOffset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Starting byte index (default <code>0</code>).</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Encoding used when <code>value</code> is a string (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — First matching byte index, or <code>-1</code> if not found.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from("vaeljs-runtime");
console.log(buf.indexOf("runtime")); // 7
```

#### Buffer.lastIndexOf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>lastIndexOf(
  value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  byteOffset?: <span class="vael-tok-kw">number</span>,
  encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>,
): <span class="vael-tok-kw">number</span>;</code></pre>

Return the last byte index at which `value` is found in `this`, or `-1`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>String, byte integer, or <code>Uint8Array</code> sequence to search for.</td></tr><tr><td><code>byteOffset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Starting byte index searching backwards (default <code>this.length - 1</code>).</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Encoding used when <code>value</code> is a string (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Last matching byte index, or <code>-1</code> if not found.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from("foo-bar-foo");
console.log(buf.lastIndexOf("foo")); // 8
```

#### Buffer.includes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>includes(
  value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  byteOffset?: <span class="vael-tok-kw">number</span>,
  encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>,
): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` occurs inside `this`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>String, byte integer, or <code>Uint8Array</code> sequence to search for.</td></tr><tr><td><code>byteOffset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Starting byte index (default <code>0</code>).</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Encoding used when <code>value</code> is a string (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if found, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from("hello vaeljs");
console.log(buf.includes("vaeljs")); // true
```

#### Buffer.subarray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>subarray(begin?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>&lt;TArrayBuffer&gt;;</code></pre>

Return a new `Buffer` referencing the same memory for `[begin, end)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>begin</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Start offset (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>End offset, exclusive (default <code>this.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a>&lt;TArrayBuffer&gt;</code> — Sliced <code>Buffer</code> view sharing memory with <code>this</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from("abcdef");
console.log(buf.subarray(1, 4).toString("utf8")); // "bcd"
```

#### Buffer.slice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>&lt;TArrayBuffer&gt;;</code></pre>

Return a new `Buffer` referencing the same memory for `[start, end)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Start offset (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>End offset, exclusive (default <code>this.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a>&lt;TArrayBuffer&gt;</code> — Sliced <code>Buffer</code> view sharing memory with <code>this</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from("abcdef");
console.log(buf.slice(0, 3).toString("utf8")); // "abc"
```

#### Buffer.fill

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>fill(
  value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  offset?: <span class="vael-tok-kw">number</span>,
  end?: <span class="vael-tok-kw">number</span>,
  encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>,
): <span class="vael-tok-kw">this</span>;</code></pre>

Fill bytes `[offset, end)` of `this` with `value`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Byte value, string pattern, or <code>Uint8Array</code> pattern to repeat.</td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Start offset (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>End offset, exclusive (default <code>this.length</code>).</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Encoding used when <code>value</code> is a string (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(6).fill("xy", 0, 6, "utf8");
console.log(buf.toString("utf8")); // "xyxyxy"
```

#### Buffer.readUInt8

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readUInt8(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read an unsigned 8-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([0xfe]).readUInt8(0)); // 254
```

#### Buffer.readInt8

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readInt8(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read a signed 8-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([0xfe]).readInt8(0)); // -2
```

#### Buffer.readUIntLE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>readUIntLE(offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read an unsigned little-endian integer of `byteLength` bytes (1–6) at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to read from.</td></tr><tr><td><code>byteLength</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to read (1–6).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Unsigned integer value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code = &quot;ERR_OUT_OF_RANGE&quot;</code> when <code>byteLength</code> is not an integer in 1–6 or <code>offset</code> is out of bounds.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([1, 2, 3]).readUIntLE(0, 3)); // 197121
```

#### Buffer.readUintLE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>readUintLE(offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Alias of Buffer.readUIntLE with lowercase `Uint` casing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>byteLength</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([1, 2, 3]).readUintLE(0, 3)); // 197121
```

#### Buffer.readUIntBE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>readUIntBE(offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read an unsigned big-endian integer of `byteLength` bytes (1–6) at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to read from.</td></tr><tr><td><code>byteLength</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to read (1–6).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Unsigned integer value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code = &quot;ERR_OUT_OF_RANGE&quot;</code> when <code>byteLength</code> is not an integer in 1–6 or <code>offset</code> is out of bounds.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([1, 2, 3]).readUIntBE(0, 3)); // 66051
```

#### Buffer.readUintBE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>readUintBE(offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Alias of Buffer.readUIntBE with lowercase `Uint` casing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>byteLength</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([1, 2, 3]).readUintBE(0, 3)); // 66051
```

#### Buffer.readIntLE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>readIntLE(offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read a signed little-endian integer of `byteLength` bytes (1–6) at `offset` (sign-extended).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to read from.</td></tr><tr><td><code>byteLength</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to read (1–6).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Signed integer value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code = &quot;ERR_OUT_OF_RANGE&quot;</code> when <code>byteLength</code> is not an integer in 1–6 or <code>offset</code> is out of bounds.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([0xff, 0xff]).readIntLE(0, 2)); // -1
```

#### Buffer.readIntBE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>readIntBE(offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read a signed big-endian integer of `byteLength` bytes (1–6) at `offset` (sign-extended).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to read from.</td></tr><tr><td><code>byteLength</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to read (1–6).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Signed integer value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code = &quot;ERR_OUT_OF_RANGE&quot;</code> when <code>byteLength</code> is not an integer in 1–6 or <code>offset</code> is out of bounds.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([0xff, 0xff]).readIntBE(0, 2)); // -1
```

#### Buffer.readUInt16BE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readUInt16BE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read an unsigned big-endian 16-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([0x12, 0x34]).readUInt16BE(0)); // 0x1234
```

#### Buffer.readUInt16LE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readUInt16LE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read an unsigned little-endian 16-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([0x34, 0x12]).readUInt16LE(0)); // 0x1234
```

#### Buffer.readInt16BE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readInt16BE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read a signed big-endian 16-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([0xff, 0xfe]).readInt16BE(0)); // -2
```

#### Buffer.readInt16LE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readInt16LE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read a signed little-endian 16-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([0xfe, 0xff]).readInt16LE(0)); // -2
```

#### Buffer.readUInt32BE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readUInt32BE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read an unsigned big-endian 32-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([0x00, 0x01, 0x00, 0x00]).readUInt32BE(0)); // 65536
```

#### Buffer.readUInt32LE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readUInt32LE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read an unsigned little-endian 32-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([0x00, 0x00, 0x01, 0x00]).readUInt32LE(0)); // 65536
```

#### Buffer.readInt32BE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readInt32BE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read a signed big-endian 32-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([0xff, 0xff, 0xff, 0xff]).readInt32BE(0)); // -1
```

#### Buffer.readInt32LE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readInt32LE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read a signed little-endian 32-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.from([0xff, 0xff, 0xff, 0xff]).readInt32LE(0)); // -1
```

#### Buffer.readBigUInt64BE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readBigUInt64BE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">bigint</span>;</code></pre>

Read an unsigned big-endian 64-bit integer as `bigint` at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from([0, 0, 0, 0, 0, 0, 0, 42]);
console.log(buf.readBigUInt64BE(0)); // 42n
```

#### Buffer.readBigUInt64LE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readBigUInt64LE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">bigint</span>;</code></pre>

Read an unsigned little-endian 64-bit integer as `bigint` at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from([42, 0, 0, 0, 0, 0, 0, 0]);
console.log(buf.readBigUInt64LE(0)); // 42n
```

#### Buffer.readBigInt64BE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readBigInt64BE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">bigint</span>;</code></pre>

Read a signed big-endian 64-bit integer as `bigint` at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(8, 0xff);
console.log(buf.readBigInt64BE(0)); // -1n
```

#### Buffer.readBigInt64LE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readBigInt64LE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">bigint</span>;</code></pre>

Read a signed little-endian 64-bit integer as `bigint` at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(8, 0xff);
console.log(buf.readBigInt64LE(0)); // -1n
```

#### Buffer.readFloatBE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readFloatBE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read a big-endian 32-bit IEEE 754 float at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(4);
buf.writeFloatBE(1.5, 0);
console.log(buf.readFloatBE(0)); // 1.5
```

#### Buffer.readFloatLE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readFloatLE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read a little-endian 32-bit IEEE 754 float at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(4);
buf.writeFloatLE(1.5, 0);
console.log(buf.readFloatLE(0)); // 1.5
```

#### Buffer.readDoubleBE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readDoubleBE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read a big-endian 64-bit IEEE 754 double at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(8);
buf.writeDoubleBE(3.14, 0);
console.log(buf.readDoubleBE(0)); // 3.14
```

#### Buffer.readDoubleLE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readDoubleLE(offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read a little-endian 64-bit IEEE 754 double at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(8);
buf.writeDoubleLE(3.14, 0);
console.log(buf.readDoubleLE(0)); // 3.14
```

#### Buffer.writeUInt8

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeUInt8(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write an unsigned 8-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(2);
buf.writeUInt8(255, 0);
console.log(buf[0]); // 255
```

#### Buffer.writeInt8

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeInt8(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write a signed 8-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(1);
buf.writeInt8(-5, 0);
console.log(buf.readInt8(0)); // -5
```

#### Buffer.writeUInt16BE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeUInt16BE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write an unsigned big-endian 16-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(2);
buf.writeUInt16BE(0x1234, 0);
console.log(buf.toString("hex")); // "1234"
```

#### Buffer.writeUInt16LE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeUInt16LE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write an unsigned little-endian 16-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(2);
buf.writeUInt16LE(0x1234, 0);
console.log(buf.toString("hex")); // "3412"
```

#### Buffer.writeInt16BE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeInt16BE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write a signed big-endian 16-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(2);
buf.writeInt16BE(-2, 0);
console.log(buf.readInt16BE(0)); // -2
```

#### Buffer.writeInt16LE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeInt16LE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write a signed little-endian 16-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(2);
buf.writeInt16LE(-2, 0);
console.log(buf.readInt16LE(0)); // -2
```

#### Buffer.writeUInt32BE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeUInt32BE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write an unsigned big-endian 32-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(4);
buf.writeUInt32BE(0x01020304, 0);
console.log(buf.toString("hex")); // "01020304"
```

#### Buffer.writeUInt32LE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeUInt32LE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write an unsigned little-endian 32-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(4);
buf.writeUInt32LE(0x01020304, 0);
console.log(buf.toString("hex")); // "04030201"
```

#### Buffer.writeInt32BE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeInt32BE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write a signed big-endian 32-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(4);
buf.writeInt32BE(-100, 0);
console.log(buf.readInt32BE(0)); // -100
```

#### Buffer.writeInt32LE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeInt32LE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write a signed little-endian 32-bit integer at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(4);
buf.writeInt32LE(-100, 0);
console.log(buf.readInt32LE(0)); // -100
```

#### Buffer.writeBigUInt64BE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeBigUInt64BE(value: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write an unsigned big-endian 64-bit `bigint` at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(8);
buf.writeBigUInt64BE(42n, 0);
console.log(buf.readBigUInt64BE(0)); // 42n
```

#### Buffer.writeBigUInt64LE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeBigUInt64LE(value: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write an unsigned little-endian 64-bit `bigint` at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(8);
buf.writeBigUInt64LE(42n, 0);
console.log(buf.readBigUInt64LE(0)); // 42n
```

#### Buffer.writeBigInt64BE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeBigInt64BE(value: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write a signed big-endian 64-bit `bigint` at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(8);
buf.writeBigInt64BE(-42n, 0);
console.log(buf.readBigInt64BE(0)); // -42n
```

#### Buffer.writeBigInt64LE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeBigInt64LE(value: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write a signed little-endian 64-bit `bigint` at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(8);
buf.writeBigInt64LE(-42n, 0);
console.log(buf.readBigInt64LE(0)); // -42n
```

#### Buffer.writeUIntLE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>writeUIntLE(value: <span class="vael-tok-kw">number</span>, offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write an unsigned little-endian integer of `byteLength` bytes (1–6) at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Unsigned integer (range-checked for <code>byteLength</code>).</td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to write at.</td></tr><tr><td><code>byteLength</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to write (1–6).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — <code>offset + byteLength</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code = &quot;ERR_OUT_OF_RANGE&quot;</code> when <code>value</code> or <code>byteLength</code> is out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(3);
buf.writeUIntLE(0xffffff, 0, 3);
console.log(Array.from(buf)); // [255, 255, 255]
```

#### Buffer.writeUintLE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>writeUintLE(value: <span class="vael-tok-kw">number</span>, offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Alias of Buffer.writeUIntLE with lowercase `Uint` casing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>byteLength</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(3);
buf.writeUintLE(0xffffff, 0, 3);
console.log(Array.from(buf)); // [255, 255, 255]
```

#### Buffer.writeUIntBE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>writeUIntBE(value: <span class="vael-tok-kw">number</span>, offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write an unsigned big-endian integer of `byteLength` bytes (1–6) at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Unsigned integer (range-checked for <code>byteLength</code>).</td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to write at.</td></tr><tr><td><code>byteLength</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to write (1–6).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — <code>offset + byteLength</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code = &quot;ERR_OUT_OF_RANGE&quot;</code> when <code>value</code> or <code>byteLength</code> is out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(3);
buf.writeUIntBE(0xffffff, 0, 3);
console.log(Array.from(buf)); // [255, 255, 255]
```

#### Buffer.writeUintBE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>writeUintBE(value: <span class="vael-tok-kw">number</span>, offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Alias of Buffer.writeUIntBE with lowercase `Uint` casing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>byteLength</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(3);
buf.writeUintBE(0xffffff, 0, 3);
console.log(Array.from(buf)); // [255, 255, 255]
```

#### Buffer.writeIntLE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>writeIntLE(value: <span class="vael-tok-kw">number</span>, offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write a signed little-endian integer of `byteLength` bytes (1–6) at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Signed integer (range-checked for <code>byteLength</code>).</td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to write at.</td></tr><tr><td><code>byteLength</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to write (1–6).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — <code>offset + byteLength</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code = &quot;ERR_OUT_OF_RANGE&quot;</code> when <code>value</code> or <code>byteLength</code> is out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(3);
buf.writeIntLE(-2, 0, 3);
console.log(buf.readIntLE(0, 3)); // -2
```

#### Buffer.writeIntBE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>writeIntBE(value: <span class="vael-tok-kw">number</span>, offset: <span class="vael-tok-kw">number</span>, byteLength: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write a signed big-endian integer of `byteLength` bytes (1–6) at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Signed integer (range-checked for <code>byteLength</code>).</td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to write at.</td></tr><tr><td><code>byteLength</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to write (1–6).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — <code>offset + byteLength</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code = &quot;ERR_OUT_OF_RANGE&quot;</code> when <code>value</code> or <code>byteLength</code> is out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(3);
buf.writeIntBE(-2, 0, 3);
console.log(buf.readIntBE(0, 3)); // -2
```

#### Buffer.writeFloatBE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeFloatBE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write a big-endian 32-bit IEEE 754 float at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(4);
buf.writeFloatBE(2.5, 0);
console.log(buf.readFloatBE(0)); // 2.5
```

#### Buffer.writeFloatLE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeFloatLE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write a little-endian 32-bit IEEE 754 float at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(4);
buf.writeFloatLE(2.5, 0);
console.log(buf.readFloatLE(0)); // 2.5
```

#### Buffer.writeDoubleBE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeDoubleBE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write a big-endian 64-bit IEEE 754 double at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(8);
buf.writeDoubleBE(6.25, 0);
console.log(buf.readDoubleBE(0)); // 6.25
```

#### Buffer.writeDoubleLE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeDoubleLE(value: <span class="vael-tok-kw">number</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Write a little-endian 64-bit IEEE 754 double at `offset`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.alloc(8);
buf.writeDoubleLE(6.25, 0);
console.log(buf.readDoubleLE(0)); // 6.25
```

#### Buffer.swap16

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>swap16(): <span class="vael-tok-kw">this</span>;</code></pre>

Interpret `this` as 16-bit integers and swap byte order in place.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from([0x01, 0x02, 0x03, 0x04]).swap16();
console.log(buf.toString("hex")); // "02010403"
```

#### Buffer.swap32

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>swap32(): <span class="vael-tok-kw">this</span>;</code></pre>

Interpret `this` as 32-bit integers and swap byte order in place.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from([0x01, 0x02, 0x03, 0x04]).swap32();
console.log(buf.toString("hex")); // "04030201"
```

#### Buffer.swap64

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>swap64(): <span class="vael-tok-kw">this</span>;</code></pre>

Interpret `this` as 64-bit integers and swap byte order in place.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const buf = Buffer.from([1, 2, 3, 4, 5, 6, 7, 8]).swap64();
console.log(buf[0], buf[7]); // 8, 1
```

### BufferConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> BufferConstructor {
  <span class="vael-tok-kw">new</span> (length: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  <span class="vael-tok-kw">new</span> (array: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ArrayLike</a>&lt;<span class="vael-tok-kw">number</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  <span class="vael-tok-kw">new</span> (buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>, byteOffset?: <span class="vael-tok-kw">number</span>, length?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  (value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ArrayLike</a>&lt;<span class="vael-tok-kw">number</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, encodingOrOffset?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>, length?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#buffer">Buffer</a>;
  poolSize: <span class="vael-tok-kw">number</span>;
  from(value: <span class="vael-tok-kw">string</span>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  from(value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>, byteOffset?: <span class="vael-tok-kw">number</span>, length?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  from(value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ArrayLike</a>&lt;<span class="vael-tok-kw">number</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  alloc(size: <span class="vael-tok-kw">number</span>, fill?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  allocUnsafe(size: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  concat(list: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>[], totalLength?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  isBuffer(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#buffer">Buffer</a>;
  isEncoding(encoding: <span class="vael-tok-kw">string</span>): encoding <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>;
  compare(buf1: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, buf2: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): -<span class="vael-tok-num">1</span> | <span class="vael-tok-num">0</span> | <span class="vael-tok-num">1</span>;
  copyBytesFrom(
      view:
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array" target="_blank" rel="noopener">Int8Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray" target="_blank" rel="noopener">Uint8ClampedArray</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array" target="_blank" rel="noopener">Int16Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array" target="_blank" rel="noopener">Uint16Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array" target="_blank" rel="noopener">Int32Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array" target="_blank" rel="noopener">Float32Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array" target="_blank" rel="noopener">Float64Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array" target="_blank" rel="noopener">BigInt64Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array" target="_blank" rel="noopener">BigUint64Array</a>,
      offset?: <span class="vael-tok-kw">number</span>,
      length?: <span class="vael-tok-kw">number</span>,
    ): <a class="vael-type-link" href="#buffer">Buffer</a>;
  byteLength(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <span class="vael-tok-kw">number</span>;
}</code></pre>

Constructor and static helpers for Buffer.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (length: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;
<span class="vael-tok-kw">new</span> (array: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ArrayLike</a>&lt;<span class="vael-tok-kw">number</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;
<span class="vael-tok-kw">new</span> (buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>, byteOffset?: <span class="vael-tok-kw">number</span>, length?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Allocate a zero-filled `Buffer` of `length` bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>new BufferConstructor(length)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>new BufferConstructor(array)</code></div><p>Create a <code>Buffer</code> copied from an array-like or backed by an <code>ArrayBuffer</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>array</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ArrayLike</a>&lt;<span class="vael-tok-kw">number</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>new BufferConstructor(buffer, byteOffset?, length?)</code></div><p>Create a <code>Buffer</code> view over an <code>ArrayBuffer</code> or <code>SharedArrayBuffer</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>byteOffset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Buffer } from "node:buffer";

const buf = new Buffer(8);
console.log(buf.length); // 8
```

```ts
import { Buffer } from "node:buffer";

const ab = new ArrayBuffer(8);
const view = new Buffer(ab, 2, 4);
console.log(view.length); // 4
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ArrayLike</a>&lt;<span class="vael-tok-kw">number</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, encodingOrOffset?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>, length?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Allocate or decode a `Buffer` without `new`.

Available in both `vjs` and `vjs-lite`, including `wasm32`. Legacy
`Buffer(string)`, `Buffer(size)`, `Buffer(array)`, and `Buffer(uint8Array)`
calls return a real `Buffer` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ArrayLike</a>&lt;<span class="vael-tok-kw">number</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Size, string, array, typed array, or <code>ArrayBuffer</code>.</td></tr><tr><td><code>encodingOrOffset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td>Encoding for strings, or byte offset for array buffers.</td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte length when viewing an <code>ArrayBuffer</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — A <code>Buffer</code> that is also a <code>Uint8Array</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>value</code> is not a supported Buffer argument.</li><li><code>RangeError</code> — when a numeric size is negative or not an integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const text = Buffer("hi");
const sized = Buffer(4);
console.log(text.toString(), sized.length);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code></td><td>Prototype object shared by all <code>Buffer</code> instances.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>poolSize</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Size in bytes of the slab used by <code>Buffer.allocUnsafe</code> for small allocations (default <code>65536</code>, matching Node.js). Assigning a new positive integer up to the 16 MiB ceiling (<code>16777216</code>) changes the slab size for subsequent <code>allocUnsafe</code> allocations; any other assigned value is ignored by the allocator, which falls back to the default <code>65536</code>-byte slab. Only <code>allocUnsafe</code> draws from this shared pool. By contrast, <code>Buffer.from(arrayBuffer, ...)</code> creates a view aliasing the given <code>ArrayBuffer</code> (it shares memory with it and copies nothing), whereas the allocating <code>Buffer.from(...)</code> overloads (string, array, TypedArray), <code>Buffer.concat</code>, and <code>Buffer.alloc</code> always use independent, unpooled backing stores, so their <code>.buffer</code> never exposes a shared slab.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### BufferConstructor.from

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>from(value: <span class="vael-tok-kw">string</span>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;
from(value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>, byteOffset?: <span class="vael-tok-kw">number</span>, length?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;
from(value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ArrayLike</a>&lt;<span class="vael-tok-kw">number</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Create a `Buffer` containing the encoded string `value`.

Decodes `value` using `encoding` (default `"utf8"`). Base64 decoding
is lenient like Node.js (invalid characters ignored, both alphabets
accepted); hex decoding remains strict (documented policy divergence).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>from(value, encoding?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>String to encode into bytes.</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Character encoding of <code>value</code> (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — Newly allocated <code>Buffer</code> containing the decoded bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>from(value, byteOffset?, length?)</code></div><p>Create a <code>Buffer</code> view over an <code>ArrayBuffer</code> or <code>SharedArrayBuffer</code>.<br><br>Shares memory with the underlying buffer without copying.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a></code></td><td>Backing <code>ArrayBuffer</code> or <code>SharedArrayBuffer</code>.</td></tr><tr><td><code>byteOffset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset to start the view at (default <code>0</code>).</td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to include in the view (default: to end of buffer).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — <code>Buffer</code> view sharing memory with <code>value</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>from(value)</code></div><p>Create a <code>Buffer</code> copied from an array-like or <code>ArrayBufferView</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ArrayLike</a>&lt;<span class="vael-tok-kw">number</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>Array of byte values, <code>TypedArray</code>, or <code>DataView</code> to copy.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — Newly allocated <code>Buffer</code> containing a copy of <code>value</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_UNKNOWN_ENCODING&quot;</code> when <code>encoding</code> is unsupported, or on malformed hex input (strict hex policy).<br><br>when <code>value</code> is not an array-like object or <code>ArrayBufferView</code>.</li><li><code>RangeError</code> — with <code>code = &quot;ERR_OUT_OF_RANGE&quot;</code> when <code>value</code> exceeds the maximum string length.<br><br>when <code>byteOffset</code> or <code>length</code> is out of bounds for <code>value</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Buffer } from "node:buffer";

const bytes = Buffer.from("6869", "hex");
console.log(bytes.toString("utf8")); // "hi"
```

```ts
import { Buffer } from "node:buffer";

const ab = new Uint8Array([10, 20, 30, 40]).buffer;
const view = Buffer.from(ab, 1, 2);
console.log(view[0], view[1]); // 20, 30
```

```ts
import { Buffer } from "node:buffer";

const copied = Buffer.from([0x76, 0x61, 0x65, 0x6c]);
console.log(copied.toString("utf8")); // "vael"
```

#### BufferConstructor.alloc

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>alloc(size: <span class="vael-tok-kw">number</span>, fill?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Allocate a zero-filled (or `fill`-initialized) `Buffer` of `size` bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to allocate (non-negative integer).</td></tr><tr><td><code>fill</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Optional byte value, string, or <code>Uint8Array</code> pattern repeated to fill the buffer.</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Encoding used when <code>fill</code> is a string (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — Newly allocated and initialized <code>Buffer</code> of length <code>size</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when <code>size</code> is negative or not an integer.</li><li><code>TypeError</code> — with <code>code = &quot;ERR_UNKNOWN_ENCODING&quot;</code> when <code>encoding</code> is unsupported.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const padded = Buffer.alloc(6, "ab", "utf8");
console.log(padded.toString("utf8")); // "ababab"
```

#### BufferConstructor.allocUnsafe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>allocUnsafe(size: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Allocate a `Buffer` of `size` bytes.

In `vaeljs`, newly allocated memory is zero-initialized for safety.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to allocate (non-negative integer).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — Newly allocated <code>Buffer</code> of length <code>size</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when <code>size</code> is negative or not an integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const scratch = Buffer.allocUnsafe(16);
console.log(scratch.length); // 16
```

#### BufferConstructor.concat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>concat(list: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>[], totalLength?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Concatenate an array of `Uint8Array` instances into a new `Buffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>list</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>[]</code></td><td>Array of <code>Buffer</code> or <code>Uint8Array</code> instances to concatenate.</td></tr><tr><td><code>totalLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional exact byte length of the resulting <code>Buffer</code> (truncated or zero-padded if different from the sum).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — New <code>Buffer</code> containing the concatenated bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>list</code> is not an array or contains a non-<code>Uint8Array</code> element.</li><li><code>RangeError</code> — when <code>totalLength</code> is negative or not an integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const out = Buffer.concat([Buffer.from("foo"), Buffer.from("bar")]);
console.log(out.toString("utf8")); // "foobar"
```

#### BufferConstructor.isBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isBuffer(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Return `true` if `value` is a `Buffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#buffer">Buffer</a></code> — <code>true</code> if <code>value</code> is an instance of <code>Buffer</code>, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.isBuffer(Buffer.from("hi"))); // true
console.log(Buffer.isBuffer(new Uint8Array(2))); // false
```

#### BufferConstructor.isEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isEncoding(encoding: <span class="vael-tok-kw">string</span>): encoding <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>;</code></pre>

Return `true` if `encoding` is the name of a supported character encoding.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Encoding name to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">encoding <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code> — <code>true</code> if <code>encoding</code> is supported by <code>Buffer</code>, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.isEncoding("utf8")); // true
console.log(Buffer.isEncoding("unknown-enc")); // false
```

#### BufferConstructor.compare

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>compare(buf1: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, buf2: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): -<span class="vael-tok-num">1</span> | <span class="vael-tok-num">0</span> | <span class="vael-tok-num">1</span>;</code></pre>

Compare two `Uint8Array` or `Buffer` instances lexicographically by byte value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf1</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>First buffer to compare.</td></tr><tr><td><code>buf2</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Second buffer to compare.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">-<span class="vael-tok-num">1</span> | <span class="vael-tok-num">0</span> | <span class="vael-tok-num">1</span></code> — <code>-1</code> if <code>buf1 &lt; buf2</code>, <code>1</code> if <code>buf1 &gt; buf2</code>, or <code>0</code> if equal.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.compare(Buffer.from("a"), Buffer.from("b"))); // -1
```

#### BufferConstructor.copyBytesFrom

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>copyBytesFrom(
  view:
    | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array" target="_blank" rel="noopener">Int8Array</a>
    | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
    | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray" target="_blank" rel="noopener">Uint8ClampedArray</a>
    | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array" target="_blank" rel="noopener">Int16Array</a>
    | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array" target="_blank" rel="noopener">Uint16Array</a>
    | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array" target="_blank" rel="noopener">Int32Array</a>
    | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>
    | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array" target="_blank" rel="noopener">Float32Array</a>
    | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array" target="_blank" rel="noopener">Float64Array</a>
    | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array" target="_blank" rel="noopener">BigInt64Array</a>
    | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array" target="_blank" rel="noopener">BigUint64Array</a>,
  offset?: <span class="vael-tok-kw">number</span>,
  length?: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Copy `length` elements from `view` starting at `offset` into a newly allocated `Buffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>view</code></td><td><code class="vael-type-inline">| <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array" target="_blank" rel="noopener">Int8Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray" target="_blank" rel="noopener">Uint8ClampedArray</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array" target="_blank" rel="noopener">Int16Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array" target="_blank" rel="noopener">Uint16Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array" target="_blank" rel="noopener">Int32Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array" target="_blank" rel="noopener">Float32Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array" target="_blank" rel="noopener">Float64Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array" target="_blank" rel="noopener">BigInt64Array</a>
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array" target="_blank" rel="noopener">BigUint64Array</a></code></td><td>Source <code>TypedArray</code> (<code>DataView</code> is not accepted, matching the runtime).</td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Element offset in <code>view</code> to start copying from (default <code>0</code>).</td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of elements to copy (default: remainder of <code>view</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code> — Newly allocated <code>Buffer</code> containing copied bytes.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

const u16 = new Uint16Array([0x0102, 0x0304, 0x0506]);
const buf = Buffer.copyBytesFrom(u16, 1, 2);
console.log(buf.byteLength); // 4
```

#### BufferConstructor.byteLength

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>byteLength(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a>, encoding?: <a class="vael-type-link" href="#bufferencoding">BufferEncoding</a>): <span class="vael-tok-kw">number</span>;</code></pre>

Return the byte length of `value` when encoded with `encoding`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a></code></td><td>String, <code>ArrayBufferView</code>, <code>ArrayBuffer</code>, or <code>SharedArrayBuffer</code> to measure.</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bufferencoding">BufferEncoding</a></code></td><td>Encoding applied when <code>value</code> is a string (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Byte length of <code>value</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>value</code> has an unsupported type or <code>encoding</code> is unknown (<code>ERR_UNKNOWN_ENCODING</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";

console.log(Buffer.byteLength("€", "utf8")); // 3
```

### BlobOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> BlobOptions {
  endings?: <span class="vael-tok-str">&quot;transparent&quot;</span> | <span class="vael-tok-str">&quot;native&quot;</span>;
  <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Options accepted by `new Blob(sources, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>endings</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;transparent&quot;</span> | <span class="vael-tok-str">&quot;native&quot;</span></code></td><td>Line-ending handling for string parts: <code>&quot;native&quot;</code> converts <code>\r\n</code> and <code>\r</code> to <code>\n</code> (POSIX line endings); <code>&quot;transparent&quot;</code> (default) preserves the source bytes. Non-string parts are never converted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>MIME media type string (default <code>&quot;&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### BufferConstants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> BufferConstants {
  <span class="vael-tok-kw">readonly</span> MAX_LENGTH: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> MAX_STRING_LENGTH: <span class="vael-tok-kw">number</span>;
}</code></pre>

Buffer size limits exposed on `buffer.constants`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>MAX_LENGTH</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum allowed <code>Buffer</code> byte length.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>MAX_STRING_LENGTH</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum allowed string length in characters.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SlowBufferConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SlowBufferConstructor {
  <span class="vael-tok-kw">new</span> (size: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  (size: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#buffer">Buffer</a>;
}</code></pre>

Legacy constructor signature for deprecated `SlowBuffer`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (size: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Construct a legacy `SlowBuffer` instance sharing `Buffer.prototype`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { SlowBuffer } from "node:buffer";

const buf = new SlowBuffer(16);
console.log(buf.length);
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(size: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#buffer">Buffer</a>;</code></pre>

Allocate a `Buffer` via `SlowBuffer(size)` without `new`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { SlowBuffer } from "node:buffer";

const buf = SlowBuffer(8);
console.log(buf instanceof Buffer);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#buffer">Buffer</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

## Type Aliases

### BufferEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> BufferEncoding =
  | <span class="vael-tok-str">&quot;utf8&quot;</span>
  | <span class="vael-tok-str">&quot;utf-8&quot;</span>
  | <span class="vael-tok-str">&quot;utf16le&quot;</span>
  | <span class="vael-tok-str">&quot;ucs2&quot;</span>
  | <span class="vael-tok-str">&quot;hex&quot;</span>
  | <span class="vael-tok-str">&quot;base64&quot;</span>
  | <span class="vael-tok-str">&quot;base64url&quot;</span>
  | <span class="vael-tok-str">&quot;latin1&quot;</span>
  | <span class="vael-tok-str">&quot;binary&quot;</span>
  | <span class="vael-tok-str">&quot;ascii&quot;</span>;</code></pre>

Supported character encodings for `Buffer` string conversions.

Supports `"utf8"` / `"utf-8"`, `"utf16le"` / `"ucs2"`, `"hex"`, `"base64"`,
`"base64url"` (unpadded), `"latin1"` / `"binary"`, and `"ascii"`.

### TranscodeEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TranscodeEncoding =
  | <span class="vael-tok-str">&quot;ascii&quot;</span>
  | <span class="vael-tok-str">&quot;utf8&quot;</span>
  | <span class="vael-tok-str">&quot;utf-8&quot;</span>
  | <span class="vael-tok-str">&quot;utf16le&quot;</span>
  | <span class="vael-tok-str">&quot;utf-16le&quot;</span>
  | <span class="vael-tok-str">&quot;ucs2&quot;</span>
  | <span class="vael-tok-str">&quot;ucs-2&quot;</span>
  | <span class="vael-tok-str">&quot;latin1&quot;</span>
  | <span class="vael-tok-str">&quot;binary&quot;</span>;</code></pre>

Encodings accepted by `transcode()` for source and target: only the
string-conversion encodings (`"hex"`/`"base64"`/`"base64url"` are
rejected at runtime with `U_ILLEGAL_ARGUMENT_ERROR`).

### BlobPart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> BlobPart = <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link" href="#blob">Blob</a>;</code></pre>

A single part accepted by `Blob`/`File` constructors: binary data
(buffer, view, or another `Blob`) or text.

## Constants

### Buffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> Buffer: <a class="vael-type-link" href="#bufferconstructor">BufferConstructor</a>;</code></pre>

Fixed-length byte buffer constructor extending `Uint8Array`.

### SlowBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SlowBuffer: <a class="vael-type-link" href="#slowbufferconstructor">SlowBufferConstructor</a>;</code></pre>

Deprecated unpooled buffer constructor sharing `Buffer.prototype`.

### constants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> constants: <a class="vael-type-link" href="#bufferconstants">BufferConstants</a>;</code></pre>

Buffer size limit constants.

### kMaxLength

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> kMaxLength: <span class="vael-tok-kw">number</span>;</code></pre>

Alias of `constants.MAX_LENGTH` (`9007199254740991`).

### kStringMaxLength

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> kStringMaxLength: <span class="vael-tok-kw">number</span>;</code></pre>

Alias of `constants.MAX_STRING_LENGTH` (`536870888`).

### INSPECT_MAX_BYTES

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> INSPECT_MAX_BYTES: <span class="vael-tok-kw">number</span>;</code></pre>

Maximum number of bytes inspected by `util.inspect` for buffers (`50`).

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** The `Buffer` class constructor. @since 0.0.0-alpha.0 */</span>
  Buffer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#buffer">Buffer</a>;
  <span class="vael-tok-cmt">/** Legacy `SlowBuffer` constructor sharing `Buffer.prototype`. @since 0.0.0-alpha.14 */</span>
  SlowBuffer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#slowbuffer">SlowBuffer</a>;
  <span class="vael-tok-cmt">/** Immutable `Blob` class. @since 0.0.0-alpha.2 */</span>
  Blob: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#blob">Blob</a>;
  <span class="vael-tok-cmt">/** File class (same constructor as global `File`). @since Unreleased */</span>
  File: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#file">File</a>;
  <span class="vael-tok-cmt">/** Decode a base64-encoded string. @since 0.0.0-alpha.2 */</span>
  atob: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#atob">atob</a>;
  <span class="vael-tok-cmt">/** Encode a binary string as base64. @since 0.0.0-alpha.2 */</span>
  btoa: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#btoa">btoa</a>;
  <span class="vael-tok-cmt">/** Validate UTF-8 byte sequence. @since 0.0.0-alpha.2 */</span>
  isUtf8: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isutf8">isUtf8</a>;
  <span class="vael-tok-cmt">/** Validate 7-bit ASCII byte sequence. @since 0.0.0-alpha.2 */</span>
  isAscii: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isascii">isAscii</a>;
  <span class="vael-tok-cmt">/** Test Latin-1 representability of a string. @since Unreleased */</span>
  isLatin1: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#islatin1">isLatin1</a>;
  <span class="vael-tok-cmt">/** Buffer limit constants. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> constants: <a class="vael-type-link" href="#bufferconstants">BufferConstants</a>;
  <span class="vael-tok-cmt">/** Alias of `constants.MAX_LENGTH`. @since Unreleased */</span>
  <span class="vael-tok-kw">readonly</span> kMaxLength: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-cmt">/** Alias of `constants.MAX_STRING_LENGTH`. @since Unreleased */</span>
  <span class="vael-tok-kw">readonly</span> kStringMaxLength: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-cmt">/** `util.inspect` byte limit (`50`). @since Unreleased */</span>
  <span class="vael-tok-kw">readonly</span> INSPECT_MAX_BYTES: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-cmt">/** Transcode a buffer between supported encodings. @since Unreleased */</span>
  transcode: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#transcode">transcode</a>;
  <span class="vael-tok-cmt">/** Resolve a `blob:` URL to its Blob, or `undefined`. @since Unreleased */</span>
  resolveObjectURL: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolveobjecturl">resolveObjectURL</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing `{ Buffer, Blob, atob, btoa, isUtf8, isAscii, constants }`.
