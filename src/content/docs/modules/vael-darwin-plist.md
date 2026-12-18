---
title: "vael:darwin/plist"
description: "Pure-Rust bounded Apple Property List (`XML` and binary `bplist00`) codec plus bounded filesystem helpers."
---

Pure-Rust bounded Apple Property List (`XML` and binary `bplist00`) codec
plus bounded filesystem helpers.

Safety bounds: at most `16 MiB` input/output, depth `64`, `65_536`
objects, and a cumulative `16 MiB` budget across all decoded
string/data payloads (shared JS references cannot amplify into
unbounded Rust allocations). Serializers cap output at `16 MiB`
so encoder output is always re-parseable. `<integer>` values
outside `Number.MAX_SAFE_INTEGER` are rejected on conversion to
JS instead of being silently rounded. Non-finite reals
(`NaN`/`Infinity`) are rejected by both parsers and both
serializers. `<date>` validates calendar days (including leap
years) and accepts optional fractional seconds.

Byte codecs (`parse`, `parseXml`, `parseBinary`, `stringifyXml`,
`encodeBinary`) run identically on all operating systems and `wasm32`
(`isAvailable()` always returns `true`). File helpers (`readFile`,
`writeXmlFile`, `writeBinaryFile`) need native filesystem access and
reject/throw `"VAEL_UNSUPPORTED_PLATFORM"` in `wasm32` / virtual-fs
sandboxes. Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:darwin/plist"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-darwin</code> (default) in <code>vaeljs-core</code>; <code>vael-darwin-plist</code> / <code>vael-darwin</code> (default) in <code>vaeljs-lite-core</code></div>
  <div class="vael-api-note">Pure-Rust XML and binary (<code>bplist00</code>) codec works cross-platform including <code>wasm32</code>.</div>
</div>

## Example

```ts
import { encodeBinary, parse, stringifyXml } from "vael:darwin/plist";

const xml = stringifyXml({ Label: "com.example.app", RunAtLoad: true });
const bin = encodeBinary({ Label: "com.example.app", RunAtLoad: true });
console.log(parse(xml), parse(bin));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (12)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> (<code>vael:darwin/plist</code> codecs are pure Rust and available on every platform including <code>wasm32</code>).</div></a>
<a class="vael-api-toc-item" href="#parse"><div class="vael-api-toc-name"><code>parse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parse either an XML property list or a binary <code>bplist00</code> buffer automatically.</div></a>
<a class="vael-api-toc-item" href="#parsexml"><div class="vael-api-toc-name"><code>parseXml</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parse an XML property list string.</div></a>
<a class="vael-api-toc-item" href="#parsebinary"><div class="vael-api-toc-name"><code>parseBinary</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parse a binary <code>bplist00</code> property list buffer.</div></a>
<a class="vael-api-toc-item" href="#stringifyxml"><div class="vael-api-toc-name"><code>stringifyXml</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Serialize a <code>PlistValue</code> to an Apple XML property list string.</div></a>
<a class="vael-api-toc-item" href="#encodebinary"><div class="vael-api-toc-name"><code>encodeBinary</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Serialize a <code>PlistValue</code> to Apple binary <code>bplist00</code> bytes.</div></a>
<a class="vael-api-toc-item" href="#readfile"><div class="vael-api-toc-name"><code>readFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read and parse an XML or binary plist file (bounded to <code>16 MiB</code>).</div></a>
<a class="vael-api-toc-item" href="#readfilesync"><div class="vael-api-toc-name"><code>readFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read and parse an XML or binary plist file (bounded to <code>16 MiB</code>).</div></a>
<a class="vael-api-toc-item" href="#writexmlfile"><div class="vael-api-toc-name"><code>writeXmlFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously serialize <code>value</code> as XML and write it to <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#writexmlfilesync"><div class="vael-api-toc-name"><code>writeXmlFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously serialize <code>value</code> as XML and write it to <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#writebinaryfile"><div class="vael-api-toc-name"><code>writeBinaryFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously serialize <code>value</code> as binary <code>bplist00</code> and write it to <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#writebinaryfilesync"><div class="vael-api-toc-name"><code>writeBinaryFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously serialize <code>value</code> as binary <code>bplist00</code> and write it to <code>path</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#plistvalue"><div class="vael-api-toc-name"><code>PlistValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Supported JavaScript representation of an Apple Property List value.</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` (`vael:darwin/plist` codecs are pure Rust and available on
every platform including `wasm32`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:darwin/plist";

console.log(isAvailable());
```

### parse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parse(input: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#plistvalue">PlistValue</a>;</code></pre>

Parse either an XML property list or a binary `bplist00` buffer
automatically.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>UTF-8 XML string or raw <code>Uint8Array</code> bytes.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#plistvalue">PlistValue</a></code> — Decoded <code>PlistValue</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>input</code> is neither a string nor a <code>Uint8Array</code>.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code> (exceeds <code>16 MiB</code>, depth <code>64</code>, or <code>65_536</code> objects) or <code>&quot;VAEL_DARWIN_INVALID_FORMAT&quot;</code> (malformed XML/<code>bplist00</code> or cyclic binary object reference).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse, stringifyXml } from "vael:darwin/plist";

const decoded = parse(stringifyXml({ ok: true, count: 3 }));
console.log(decoded);
```

### parseXml

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseXml(xml: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#plistvalue">PlistValue</a>;</code></pre>

Parse an XML property list string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>xml</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>XML plist payload string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#plistvalue">PlistValue</a></code> — Decoded <code>PlistValue</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>xml</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code> (exceeds <code>16 MiB</code>, depth <code>64</code>, or <code>65_536</code> objects) or <code>&quot;VAEL_DARWIN_INVALID_FORMAT&quot;</code> (malformed XML plist syntax or invalid tag/date/base64 value).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseXml } from "vael:darwin/plist";

const val = parseXml(
  '<?xml version="1.0" encoding="UTF-8"?><plist version="1.0"><dict><key>k</key><string>v</string></dict></plist>',
);
console.log(val);
```

### parseBinary

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseBinary(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#plistvalue">PlistValue</a>;</code></pre>

Parse a binary `bplist00` property list buffer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bytes</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Raw <code>bplist00</code> bytes.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#plistvalue">PlistValue</a></code> — Decoded <code>PlistValue</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>bytes</code> is not a <code>Uint8Array</code>.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code> (exceeds <code>16 MiB</code>, depth <code>64</code>, or <code>65_536</code> objects) or <code>&quot;VAEL_DARWIN_INVALID_FORMAT&quot;</code> (malformed <code>bplist00</code> header/trailer/objects or cyclic object references).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { encodeBinary, parseBinary } from "vael:darwin/plist";

const raw = encodeBinary({ port: 8080 });
console.log(parseBinary(raw));
```

### stringifyXml

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stringifyXml(value: <a class="vael-type-link" href="#plistvalue">PlistValue</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Serialize a `PlistValue` to an Apple XML property list string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#plistvalue">PlistValue</a></code></td><td>Value to serialize.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — XML property list string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>value</code> contains an unsupported JavaScript value (such as <code>null</code>, <code>undefined</code>, symbol, function, or invalid <code>Date</code>).</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code> (exceeds depth <code>64</code>, <code>65_536</code> objects, or <code>16 MiB</code> output) or <code>&quot;VAEL_DARWIN_INVALID_FORMAT&quot;</code> (non-finite <code>NaN</code>/<code>Infinity</code> number or out-of-range date).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stringifyXml } from "vael:darwin/plist";

console.log(stringifyXml({ Name: "vael", Version: 1 }));
```

### encodeBinary

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> encodeBinary(value: <a class="vael-type-link" href="#plistvalue">PlistValue</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Serialize a `PlistValue` to Apple binary `bplist00` bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#plistvalue">PlistValue</a></code></td><td>Value to serialize.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Binary <code>bplist00</code> <code>Uint8Array</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>value</code> contains an unsupported JavaScript value (such as <code>null</code>, <code>undefined</code>, symbol, function, or invalid <code>Date</code>).</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code> (exceeds depth <code>64</code>, <code>65_536</code> objects, or <code>16 MiB</code> output) or <code>&quot;VAEL_DARWIN_INVALID_FORMAT&quot;</code> (non-finite <code>NaN</code>/<code>Infinity</code> number or out-of-range date).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { encodeBinary } from "vael:darwin/plist";

const bytes = encodeBinary({ Name: "vael", Enabled: true });
console.log(bytes.byteLength);
```

### readFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readFile(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#plistvalue">PlistValue</a>&gt;;</code></pre>

Asynchronously read and parse an XML or binary plist file (bounded to
`16 MiB`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Filesystem path to the <code>.plist</code> file.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#plistvalue">PlistValue</a>&gt;</code> — Promise resolving to the decoded <code>PlistValue</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string or contains NUL bytes.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> (in <code>wasm32</code> / virtual-fs sandboxes), <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readFile } from "vael:darwin/plist";

const info = await readFile("/System/Library/CoreServices/SystemVersion.plist");
console.log(info);
```

### readFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readFileSync(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#plistvalue">PlistValue</a>;</code></pre>

Synchronously read and parse an XML or binary plist file (bounded to
`16 MiB`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Filesystem path to the <code>.plist</code> file.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#plistvalue">PlistValue</a></code> — Decoded <code>PlistValue</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string or contains NUL bytes.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> (in <code>wasm32</code> / virtual-fs sandboxes), <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readFileSync } from "vael:darwin/plist";

const info = readFileSync("/System/Library/CoreServices/SystemVersion.plist");
console.log(info);
```

### writeXmlFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeXmlFile(path: <span class="vael-tok-kw">string</span>, value: <a class="vael-type-link" href="#plistvalue">PlistValue</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously serialize `value` as XML and write it to `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination <code>.plist</code> path.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#plistvalue">PlistValue</a></code></td><td>Property list value to serialize.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string (or contains NUL bytes) or <code>value</code> contains unsupported JavaScript values.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> (in <code>wasm32</code> / virtual-fs sandboxes), <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> (invalid/directory target path), <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeXmlFile } from "vael:darwin/plist";

await writeXmlFile("/tmp/app.plist", { Label: "com.example.app" });
```

### writeXmlFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeXmlFileSync(path: <span class="vael-tok-kw">string</span>, value: <a class="vael-type-link" href="#plistvalue">PlistValue</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously serialize `value` as XML and write it to `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination <code>.plist</code> path.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#plistvalue">PlistValue</a></code></td><td>Property list value to serialize.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string (or contains NUL bytes) or <code>value</code> contains unsupported JavaScript values.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> (in <code>wasm32</code> / virtual-fs sandboxes), <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> (invalid/directory target path), <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeXmlFileSync } from "vael:darwin/plist";

writeXmlFileSync("/tmp/app.plist", { Label: "com.example.app" });
```

### writeBinaryFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeBinaryFile(path: <span class="vael-tok-kw">string</span>, value: <a class="vael-type-link" href="#plistvalue">PlistValue</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously serialize `value` as binary `bplist00` and write it to `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination <code>.plist</code> path.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#plistvalue">PlistValue</a></code></td><td>Property list value to serialize.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string (or contains NUL bytes) or <code>value</code> contains unsupported JavaScript values.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> (in <code>wasm32</code> / virtual-fs sandboxes), <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> (invalid/directory target path), <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeBinaryFile } from "vael:darwin/plist";

await writeBinaryFile("/tmp/app.bplist", { Label: "com.example.app" });
```

### writeBinaryFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeBinaryFileSync(path: <span class="vael-tok-kw">string</span>, value: <a class="vael-type-link" href="#plistvalue">PlistValue</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously serialize `value` as binary `bplist00` and write it to `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination <code>.plist</code> path.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#plistvalue">PlistValue</a></code></td><td>Property list value to serialize.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string (or contains NUL bytes) or <code>value</code> contains unsupported JavaScript values.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> (in <code>wasm32</code> / virtual-fs sandboxes), <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> (invalid/directory target path), <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeBinaryFileSync } from "vael:darwin/plist";

writeBinaryFileSync("/tmp/app.bplist", { Label: "com.example.app" });
```

## Type Aliases

### PlistValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> PlistValue =
  | <span class="vael-tok-kw">string</span>
  | <span class="vael-tok-kw">number</span>
  | <span class="vael-tok-kw">boolean</span>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
  | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#plistvalue">PlistValue</a>[]
  | { <span class="vael-tok-kw">readonly</span> [key: <span class="vael-tok-kw">string</span>]: <a class="vael-type-link" href="#plistvalue">PlistValue</a> };</code></pre>

Supported JavaScript representation of an Apple Property List value.

`<data>` maps to `Uint8Array`, `<date>` maps to `Date`, `<integer>` /
`<real>` map to `number` (integers beyond
`Number.MAX_SAFE_INTEGER` are rejected, never rounded),
`<true/>` / `<false/>` map to `boolean`,
`<string>` maps to `string`, `<array>` maps to `PlistValue[]`, and
`<dict>` maps to `{ [key: string]: PlistValue }`.
