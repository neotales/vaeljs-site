---
title: "node:url"
description: "Node-compatible WHATWG `URL`, `URLSearchParams`, and `file://` path conversion helpers."
---

Node-compatible WHATWG `URL`, `URLSearchParams`, and `file://` path conversion helpers.

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

Residual non-goal (NURL-18): the WHATWG `URLPattern` global is intentionally
not provided by either runtime; there is no stub or partial implementation.
Use `URL`/`URLSearchParams` and the helpers in this module instead.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:url"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note"><code>domainToASCII</code> / <code>domainToUnicode</code> use pure-Rust <code>idna</code>; <code>urlToHttpOptions</code> is available on both engines. <code>URL</code> and <code>URLSearchParams</code> re-export the shared native WHATWG platform constructors (<code>web-url</code>), which also stay active under <code>--no-node-compat</code> and on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { URL, URLSearchParams, fileURLToPath, pathToFileURL } from "node:url";

const u = new URL("https://example.com/search?q=vaeljs");
u.searchParams.append("mode", "fast");
console.log(u.toString());

const fileUrl = pathToFileURL("/tmp/example.txt");
console.log(fileUrl.href, fileURLToPath(fileUrl));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#fileurltopath"><div class="vael-api-toc-name"><code>fileURLToPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Convert a <code>file://</code> URL string or <code>URL</code> object to a platform filesystem path.</div></a>
<a class="vael-api-toc-item" href="#fileurltopathbuffer"><div class="vael-api-toc-name"><code>fileURLToPathBuffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Convert a <code>file://</code> URL to a <code>Buffer</code> containing the filesystem path bytes, with the same validation as fileURLToPath. Percent decoding i...</div></a>
<a class="vael-api-toc-item" href="#pathtofileurl"><div class="vael-api-toc-name"><code>pathToFileURL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Convert a filesystem <code>path</code> to a <code>file://</code> <code>URL</code> object.</div></a>
<a class="vael-api-toc-item" href="#parse"><div class="vael-api-toc-name"><code>parse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Parse a URL with the legacy Node.js <code>url.parse</code> algorithm.</div></a>
<a class="vael-api-toc-item" href="#format"><div class="vael-api-toc-name"><code>format</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Serialize a WHATWG <code>URL</code> or a legacy URL object.</div></a>
<a class="vael-api-toc-item" href="#resolve"><div class="vael-api-toc-name"><code>resolve</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Resolve <code>to</code> against <code>from</code> using legacy Node.js URL resolution.</div></a>
<a class="vael-api-toc-item" href="#resolveobject"><div class="vael-api-toc-name"><code>resolveObject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Resolve <code>relative</code> against <code>from</code> into a legacy <code>Url</code> object, without serializing it to a string.</div></a>
<a class="vael-api-toc-item" href="#domaintoascii"><div class="vael-api-toc-name"><code>domainToASCII</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Convert an internationalized <code>domain</code> name to its Punycode ASCII form.</div></a>
<a class="vael-api-toc-item" href="#domaintounicode"><div class="vael-api-toc-name"><code>domainToUnicode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Convert a Punycode ASCII or internationalized <code>domain</code> name to Unicode.</div></a>
<a class="vael-api-toc-item" href="#urltohttpoptions"><div class="vael-api-toc-name"><code>urlToHttpOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Convert a WHATWG <code>URL</code> instance into an options object for <code>node:http</code> / <code>node:https</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#urlsearchparams"><div class="vael-api-toc-name"><code>URLSearchParams</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Mutable URL query string parameter collection.</div></a>
<a class="vael-api-toc-item" href="#url"><div class="vael-api-toc-name"><code>URL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">WHATWG URL parser and serializer.</div></a>
<a class="vael-api-toc-item" href="#url-1"><div class="vael-api-toc-name"><code>Url</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Legacy Node.js <code>Url</code> constructor.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#urlobject"><div class="vael-api-toc-name"><code>UrlObject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Legacy <code>url.Url</code> object produced by parse.</div></a>
<a class="vael-api-toc-item" href="#httprequestoptions"><div class="vael-api-toc-name"><code>HttpRequestOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Plain options object returned by urlToHttpOptions.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export object providing <code>{ fileURLToPath, pathToFileURL, URL, URLSearchParams, parse, format, resolve, Url }</code>.</div></a>
</div></div>
</div>

## Functions

### fileURLToPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fileURLToPath(url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a>, options?: { windows?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">string</span>;</code></pre>

Convert a `file://` URL string or `URL` object to a platform filesystem path.

Enforces strict `file:` scheme, host, NUL-byte, and percent-encoded
separator validation (max 64 KiB): POSIX rejects `%2f` but permits
`%5c` (a literal backslash); Windows rejects both.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a></code></td><td><code>file://</code> URL string or <code>URL</code> instance.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ windows?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional <code>{ windows }</code> flag forcing the Windows (<code>true</code>) or POSIX (<code>false</code>) interpretation.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Platform-native filesystem path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>url</code> is not a string or <code>URL</code>.<br><br>with <code>code = &quot;ERR_INVALID_URL&quot;</code> when <code>url</code> is malformed.<br><br>with <code>code = &quot;ERR_INVALID_URL_SCHEME&quot;</code> when the scheme is not <code>file:</code>.<br><br>with <code>code = &quot;ERR_INVALID_FILE_URL_HOST&quot;</code> when the host is not empty or <code>localhost</code>.<br><br>with <code>code = &quot;ERR_INVALID_FILE_URL_PATH&quot;</code> when the path is not absolute or contains encoded separators.</li><li><code>RangeError</code> — with <code>code = &quot;ERR_OUT_OF_RANGE&quot;</code> when <code>url</code> exceeds 64 KiB.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { fileURLToPath } from "node:url";

console.log(fileURLToPath("file:///tmp/demo.txt"));
```

### fileURLToPathBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fileURLToPathBuffer(url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a>, options?: { windows?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>;</code></pre>

Convert a `file://` URL to a `Buffer` containing the filesystem path
bytes, with the same validation as fileURLToPath. Percent
decoding is raw byte-oriented, so non-UTF-8 POSIX filenames round-trip
(for example `file:///tmp/%FF` yields a trailing `0xFF` byte).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a></code></td><td><code>file://</code> URL string or <code>URL</code> instance.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ windows?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional <code>{ windows }</code> flag forcing the Windows or POSIX interpretation.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a></code> — <code>Buffer</code> with the raw bytes of the filesystem path.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>url</code> is invalid (see fileURLToPath codes).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { fileURLToPathBuffer } from "node:url";

console.log(fileURLToPathBuffer("file:///tmp/demo.txt").toString());
```

### pathToFileURL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> pathToFileURL(path: <span class="vael-tok-kw">string</span>, options?: { windows?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link" href="#url">URL</a>;</code></pre>

Convert a filesystem `path` to a `file://` `URL` object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Filesystem path string (max 64 KiB); relative and empty paths resolve against the current working directory.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ windows?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional <code>{ windows }</code> flag forcing the Windows (<code>true</code>) or POSIX (<code>false</code>) interpretation regardless of host; absent or <code>undefined</code> uses the native platform.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#url">URL</a></code> — <code>URL</code> instance representing the <code>file://</code> URL for <code>path</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>path</code> is not a string.</li><li><code>Error</code> — with <code>code = &quot;EINVAL&quot;</code> when <code>path</code> contains a NUL byte.</li><li><code>RangeError</code> — with <code>code = &quot;ERR_OUT_OF_RANGE&quot;</code> when <code>path</code> exceeds 64 KiB.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { pathToFileURL } from "node:url";

const u = pathToFileURL("/tmp/demo.txt");
console.log(u.href);
// Force Windows interpretation on any host:
console.log(pathToFileURL("C:\\x", { windows: true }).href); // "file:///C:/x"
```

### parse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parse(urlString: <span class="vael-tok-kw">string</span>, parseQueryString?: <span class="vael-tok-kw">boolean</span>, slashesDenoteHost?: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link" href="#url-1">Url</a>;</code></pre>

Parse a URL with the legacy Node.js `url.parse` algorithm.

Available in both `vjs` and `vjs-lite`, including `wasm32`. This is the
legacy function, distinct from `URL.parse`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>urlString</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>URL string to parse.</td></tr><tr><td><code>parseQueryString</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>When true, <code>query</code> is a null-prototype object.</td></tr><tr><td><code>slashesDenoteHost</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Treat protocol-relative <code>//host/path</code> as an authority.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#url-1">Url</a></code> — Legacy Url object.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>urlString</code> is not a string.</li><li><code>RangeError</code> — with <code>code = &quot;ERR_OUT_OF_RANGE&quot;</code> when <code>urlString</code> exceeds 64 KiB.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "node:url";

const relative = parse("/a/b?x=1#h");
console.log(relative.pathname, relative.search, relative.hash);
const hostRelative = parse("//example.com/path", false, true);
console.log(hostRelative.hostname, hostRelative.pathname);
```

### format

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> format(
  urlObject: <a class="vael-type-link" href="#url">URL</a> | <a class="vael-type-link" href="#url-1">Url</a> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link" href="#urlobject">UrlObject</a>&gt; | <span class="vael-tok-kw">string</span>,
  options?: { auth?: <span class="vael-tok-kw">boolean</span>; fragment?: <span class="vael-tok-kw">boolean</span>; search?: <span class="vael-tok-kw">boolean</span>; unicode?: <span class="vael-tok-kw">boolean</span> },
): <span class="vael-tok-kw">string</span>;</code></pre>

Serialize a WHATWG `URL` or a legacy URL object.

Available in both `vjs` and `vjs-lite`, including `wasm32`. Only own
properties of a legacy object are read.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>urlObject</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#url">URL</a> | <a class="vael-type-link" href="#url-1">Url</a> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link" href="#urlobject">UrlObject</a>&gt; | <span class="vael-tok-kw">string</span></code></td><td>WHATWG <code>URL</code> or legacy URL object.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ auth?: <span class="vael-tok-kw">boolean</span>; fragment?: <span class="vael-tok-kw">boolean</span>; search?: <span class="vael-tok-kw">boolean</span>; unicode?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional WHATWG formatting flags.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Serialized URL string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>urlObject</code> is not a string or object.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URL, format, parse } from "node:url";

console.log(format(parse("http://example.com/a?x=1")));
console.log(format(new URL("https://example.com/docs")));
```

### resolve

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve(from: <span class="vael-tok-kw">string</span>, to: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Resolve `to` against `from` using legacy Node.js URL resolution.

Available in both `vjs` and `vjs-lite`, including `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>from</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Base URL string.</td></tr><tr><td><code>to</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Relative or absolute URL string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Resolved URL string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>from</code> or <code>to</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolve } from "node:url";

console.log(resolve("http://example.com/a/b", "../c"));
```

### resolveObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveObject(from: <span class="vael-tok-kw">string</span>, to: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">Url</a>): <a class="vael-type-link" href="#url-1">Url</a>;</code></pre>

Resolve `relative` against `from` into a legacy `Url` object, without
serializing it to a string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>from</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Base URL string.</td></tr><tr><td><code>to</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">Url</a></code></td><td>Relative or absolute URL string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#url-1">Url</a></code> — Resolved legacy {Url} object.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveObject } from "node:url";

console.log(resolveObject("http://example.com/a/b", "../c").pathname);
```

### domainToASCII

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> domainToASCII(domain: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Convert an internationalized `domain` name to its Punycode ASCII form.

Returns `""` when `domain` is empty or invalid.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Domain string or value coerced to string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — ASCII domain string or <code>&quot;&quot;</code> on invalid input.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — <code>ERR_MISSING_ARGS</code> when called with no arguments.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { domainToASCII } from "node:url";

console.log(domainToASCII("español.com"));
```

### domainToUnicode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> domainToUnicode(domain: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Convert a Punycode ASCII or internationalized `domain` name to Unicode.

Returns `""` when `domain` is empty or invalid.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Domain string or value coerced to string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Unicode domain string or <code>&quot;&quot;</code> on invalid input.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — <code>ERR_MISSING_ARGS</code> when called with no arguments.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { domainToUnicode } from "node:url";

console.log(domainToUnicode("xn--espaol-zwa.com"));
```

### urlToHttpOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> urlToHttpOptions(url: <a class="vael-type-link" href="#url">URL</a>): <a class="vael-type-link" href="#httprequestoptions">HttpRequestOptions</a> &amp; <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Convert a WHATWG `URL` instance into an options object for `node:http` / `node:https`.

Copies all own enumerable string and symbol properties from `url` onto the
returned plain object (preserving an own `"__proto__"` data property without
altering the prototype) before applying the normalized URL fields (`protocol`,
`hostname` with balanced `[...]` IPv6 brackets stripped, `hash`, `search`,
`pathname`, `path`, `href`, optional `port`, and optional decoded `auth`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#url">URL</a></code></td><td>WHATWG <code>URL</code> or URL-like object.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httprequestoptions">HttpRequestOptions</a> &amp; <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, <span class="vael-tok-kw">unknown</span>&gt;</code> — Plain request options object carrying copied own enumerable properties and normalized URL fields.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — <code>ERR_INVALID_ARG_TYPE</code> when <code>url</code> is not an object.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URL, urlToHttpOptions } from "node:url";

const url = new URL("https://example.com:8443/api?v=1");
const opts = urlToHttpOptions(url);
console.log(opts.path, opts.port);
```

## Classes

### URLSearchParams

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> URLSearchParams {
  <span class="vael-tok-kw">constructor</span>(init?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#urlsearchparams">URLSearchParams</a> | <span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>][] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt; | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;);
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  append(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  delete(name: <span class="vael-tok-kw">string</span>, value?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  get(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  getAll(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];
  has(name: <span class="vael-tok-kw">string</span>, value?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  set(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  sort(): <span class="vael-tok-kw">void</span>;
  toString(): <span class="vael-tok-kw">string</span>;
  forEach(callback: (value: <span class="vael-tok-kw">string</span>, name: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#urlsearchparams">URLSearchParams</a>) =&gt; <span class="vael-tok-kw">void</span>, thisArg?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;
  keys(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  values(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  entries(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;
  [Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;
}</code></pre>

Mutable URL query string parameter collection.

Supports `application/x-www-form-urlencoded` parsing/serialization,
iteration, and live synchronization when accessed via `URL.searchParams`.

<div class="vael-api-sublabel">Example</div>

```ts
import { URLSearchParams } from "node:url";

const params = new URLSearchParams({ tag: "alpha", count: "2" });
params.append("tag", "beta");
console.log(params.getAll("tag")); // ["alpha", "beta"]
console.log(params.toString());
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(init?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#urlsearchparams">URLSearchParams</a> | <span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>][] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt; | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;);</code></pre>

Construct a `URLSearchParams` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>init</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#urlsearchparams">URLSearchParams</a> | <span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>][] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt; | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td>Query string, existing <code>URLSearchParams</code>, array/iterable of <code>[name, value]</code> tuples, or key/value record.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when a sequence or iterable element is not a <code>[name, value]</code> pair of length 2.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { URLSearchParams } from "node:url";

const p1 = new URLSearchParams("a=1&b=2");
console.log(p1.get("b")); // "2"
```

```ts
import { URLSearchParams } from "node:url";

const p2 = new URLSearchParams([["tag", "js"], ["tag", "ts"]]);
console.log(p2.getAll("tag")); // ["js", "ts"]
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total number of search parameter entries.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### URLSearchParams.append

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>append(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Append a specified key/value pair as a new search parameter.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Parameter name.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Parameter value.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URLSearchParams } from "node:url";

const params = new URLSearchParams("tag=a");
params.append("tag", "b");
console.log(params.toString()); // "tag=a&tag=b"
```

#### URLSearchParams.delete

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>delete(name: <span class="vael-tok-kw">string</span>, value?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove search parameters matching `name` (and optional `value`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Parameter name to remove.</td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional value; when provided, only entries matching both <code>name</code> and <code>value</code> are removed.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URLSearchParams } from "node:url";

const params = new URLSearchParams("tag=a&tag=b");
params.delete("tag", "a");
console.log(params.toString()); // "tag=b"
```

#### URLSearchParams.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>get(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the first value associated with `name`, or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Parameter name to look up.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — First matching value, or <code>null</code> if not present.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URLSearchParams } from "node:url";

const params = new URLSearchParams("mode=fast");
console.log(params.get("mode")); // "fast"
```

#### URLSearchParams.getAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>getAll(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];</code></pre>

Return all values associated with `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Parameter name to look up.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of all matching values in insertion order.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URLSearchParams } from "node:url";

const params = new URLSearchParams("k=1&k=2");
console.log(params.getAll("k")); // ["1", "2"]
```

#### URLSearchParams.has

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>has(name: <span class="vael-tok-kw">string</span>, value?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if a parameter matching `name` (and optional `value`) exists.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Parameter name to test.</td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional value to match alongside <code>name</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if a matching parameter exists, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URLSearchParams } from "node:url";

const params = new URLSearchParams("debug=1");
console.log(params.has("debug")); // true
```

#### URLSearchParams.set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>set(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Set the value associated with `name` to `value`, removing duplicates.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Parameter name.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>New parameter value.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URLSearchParams } from "node:url";

const params = new URLSearchParams("page=1&page=2");
params.set("page", "3");
console.log(params.toString()); // "page=3"
```

#### URLSearchParams.sort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>sort(): <span class="vael-tok-kw">void</span>;</code></pre>

Sort all key/value pairs in place by key code units.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URLSearchParams } from "node:url";

const params = new URLSearchParams("b=2&a=1");
params.sort();
console.log(params.toString()); // "a=1&b=2"
```

#### URLSearchParams.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toString(): <span class="vael-tok-kw">string</span>;</code></pre>

Serialize parameters as a URL query string without leading `?`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Form-urlencoded query string.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URLSearchParams } from "node:url";

const params = new URLSearchParams({ q: "hello world" });
console.log(params.toString()); // "q=hello+world"
```

#### URLSearchParams.forEach

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>forEach(callback: (value: <span class="vael-tok-kw">string</span>, name: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#urlsearchparams">URLSearchParams</a>) =&gt; <span class="vael-tok-kw">void</span>, thisArg?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Invoke `callback` for each key/value pair in insertion order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(value: <span class="vael-tok-kw">string</span>, name: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#urlsearchparams">URLSearchParams</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Function called with <code>(value, name, parent)</code> for each entry.</td></tr><tr><td><code>thisArg</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional <code>this</code> binding passed to <code>callback</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>callback</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URLSearchParams } from "node:url";

new URLSearchParams("a=1&b=2").forEach((value, name) => {
  console.log(name, value);
});
```

#### URLSearchParams.keys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>keys(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Iterate over all parameter names.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Iterator yielding each parameter name in order.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URLSearchParams } from "node:url";

const params = new URLSearchParams("a=1&b=2");
console.log([...params.keys()]); // ["a", "b"]
```

#### URLSearchParams.values

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>values(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Iterate over all parameter values.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Iterator yielding each parameter value in order.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URLSearchParams } from "node:url";

const params = new URLSearchParams("a=1&b=2");
console.log([...params.values()]); // ["1", "2"]
```

#### URLSearchParams.entries

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>entries(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;</code></pre>

Iterate over all `[name, value]` pairs.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;</code> — Iterator yielding <code>[name, value]</code> pairs in order.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URLSearchParams } from "node:url";

const params = new URLSearchParams("a=1&b=2");
console.log([...params.entries()]); // [["a", "1"], ["b", "2"]]
```

#### URLSearchParams.[Symbol.iterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>[Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;</code></pre>

Default `[Symbol.iterator]` yielding `[name, value]` pairs.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;</code> — Iterator yielding <code>[name, value]</code> pairs in order.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URLSearchParams } from "node:url";

for (const [k, v] of new URLSearchParams("x=1&y=2")) {
  console.log(k, v);
}
```

### URL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> URL {
  <span class="vael-tok-kw">constructor</span>(url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a>, base?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a>);
  href: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> origin: <span class="vael-tok-kw">string</span>;
  protocol: <span class="vael-tok-kw">string</span>;
  username: <span class="vael-tok-kw">string</span>;
  password: <span class="vael-tok-kw">string</span>;
  host: <span class="vael-tok-kw">string</span>;
  hostname: <span class="vael-tok-kw">string</span>;
  port: <span class="vael-tok-kw">string</span>;
  pathname: <span class="vael-tok-kw">string</span>;
  search: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> searchParams: <a class="vael-type-link" href="#urlsearchparams">URLSearchParams</a>;
  hash: <span class="vael-tok-kw">string</span>;
  toString(): <span class="vael-tok-kw">string</span>;
  toJSON(): <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">static</span> canParse(url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a>, base?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a>): <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">static</span> parse(url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a>, base?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a>): <a class="vael-type-link" href="#url">URL</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">static</span> createObjectURL(obj: Blob): <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">static</span> revokeObjectURL(url: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

WHATWG URL parser and serializer.

Supports inputs up to 64 KiB without embedded NUL bytes.

<div class="vael-api-sublabel">Example</div>

```ts
import { URL } from "node:url";

const url = new URL("/docs/intro", "https://vaeljs.dev");
console.log(url.origin, url.pathname); // "https://vaeljs.dev" "/docs/intro"
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a>, base?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a>);</code></pre>

Construct a `URL` from `url` and optional `base`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a></code></td><td>Absolute or relative URL string or <code>URL</code> instance.</td></tr><tr><td><code>base</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a></code></td><td>Optional base URL used when <code>url</code> is relative.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_URL&quot;</code> when <code>url</code> or <code>base</code> is invalid, contains NUL, exceeds 64 KiB, or when called with no arguments.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { URL } from "node:url";

const u = new URL("https://example.com:8080/api?v=1");
console.log(u.hostname, u.port, u.pathname);
```

```ts
import { URL } from "node:url";

const resolved = new URL("../v2/items", "https://api.example.com/v1/users");
console.log(resolved.href); // "https://api.example.com/v2/items"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>href</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Full serialized URL string; assigning a new URL re-parses the entire URL.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>origin</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Read-only ASCII serialization of the URL's origin (<code>scheme://host[:port]</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>protocol</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>URL scheme including trailing colon (for example <code>&quot;https:&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>username</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Percent-encoded username portion of the URL.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>password</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Percent-encoded password portion of the URL.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>host</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hostname and optional port (for example <code>&quot;example.com:8080&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>hostname</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hostname without port (for example <code>&quot;example.com&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>port</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Decimal port string, or <code>&quot;&quot;</code> when using the default port or none.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>pathname</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path component starting with <code>&quot;/&quot;</code> when hierarchical (for example <code>&quot;/a/b&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>search</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Query component including leading <code>&quot;?&quot;</code>, or <code>&quot;&quot;</code> when empty.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>searchParams</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#urlsearchparams">URLSearchParams</a></code></td><td>Live <code>URLSearchParams</code> view synchronized with <code>search</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>hash</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Fragment identifier including leading <code>&quot;#&quot;</code>, or <code>&quot;&quot;</code> when empty.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### URL.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toString(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the serialized URL string (`href`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Serialized URL string.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URL } from "node:url";

const u = new URL("https://example.com/docs");
console.log(u.toString()); // "https://example.com/docs"
```

#### URL.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toJSON(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the serialized URL string for JSON serialization.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Serialized URL string (<code>href</code>).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URL } from "node:url";

const u = new URL("https://example.com/docs");
console.log(JSON.stringify({ endpoint: u }));
```

#### URL.canParse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> canParse(url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a>, base?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `url` (with optional `base`) parses as a valid URL.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a></code></td><td>Candidate URL string or <code>URL</code> instance.</td></tr><tr><td><code>base</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a></code></td><td>Optional base URL string or <code>URL</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if parsing succeeds, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URL } from "node:url";

console.log(URL.canParse("https://vaeljs.dev")); // true
console.log(URL.canParse("not a url")); // false
```

#### URL.parse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> parse(url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a>, base?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a>): <a class="vael-type-link" href="#url">URL</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Parse `url` (with optional `base`), returning `null` instead of throwing if invalid.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a></code></td><td>Candidate URL string or <code>URL</code> instance.</td></tr><tr><td><code>base</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url">URL</a></code></td><td>Optional base URL string or <code>URL</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#url">URL</a> | <span class="vael-tok-kw">null</span></code> — Parsed <code>URL</code> instance, or <code>null</code> if invalid.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URL } from "node:url";

const maybeUrl = URL.parse("/path", "https://vaeljs.dev");
console.log(maybeUrl?.href);
```

#### URL.createObjectURL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> createObjectURL(obj: Blob): <span class="vael-tok-kw">string</span>;</code></pre>

Create an opaque `blob:nodedata:` object URL for `obj`, registered
until revokeObjectURL is called.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>obj</code></td><td><code class="vael-type-inline">Blob</code></td><td><code>Blob</code> (or <code>File</code>) instance to register.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Opaque object URL string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>obj</code> is not a <code>Blob</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URL } from "node:url";

const objectUrl = URL.createObjectURL(new Blob(["hello"]));
console.log(objectUrl.startsWith("blob:"));
```

#### URL.revokeObjectURL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> revokeObjectURL(url: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Revoke a URL previously returned by createObjectURL. Unknown
strings are ignored.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Object URL string to revoke.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when called with no arguments.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { URL } from "node:url";

URL.revokeObjectURL(URL.createObjectURL(new Blob(["hello"])));
```

### Url

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Url <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#urlobject">UrlObject</a> {
  <span class="vael-tok-kw">constructor</span>();
  protocol: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  slashes: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span>;
  auth: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  host: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  port: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  hostname: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  hash: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  search: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  query: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]&gt;;
  pathname: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  path: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  href: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  parse(urlString: <span class="vael-tok-kw">string</span>, parseQueryString?: <span class="vael-tok-kw">boolean</span>, slashesDenoteHost?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
  format(): <span class="vael-tok-kw">string</span>;
  resolve(relative: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  resolveObject(relative: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">Url</a>): <a class="vael-type-link" href="#url-1">Url</a>;
}</code></pre>

Legacy Node.js `Url` constructor.

Available in both `vjs` and `vjs-lite`, including `wasm32`. Calling
`Url()` without `new` is not supported; use parse.

<div class="vael-api-sublabel">Example</div>

```ts
import { Url, parse } from "node:url";

const parsed = parse("https://example.com/a");
console.log(parsed instanceof Url);
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

Create an empty legacy URL object. The constructor does not throw.

<div class="vael-api-sublabel">Example</div>

```ts
import { Url } from "node:url";

const empty = new Url();
console.log(empty.protocol, empty.href);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>protocol</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>slashes</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>auth</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>host</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>port</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>hostname</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>hash</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>search</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>query</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>pathname</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>path</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>href</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Url.parse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>parse(urlString: <span class="vael-tok-kw">string</span>, parseQueryString?: <span class="vael-tok-kw">boolean</span>, slashesDenoteHost?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Parse `urlString` into this object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>urlString</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>URL string to parse.</td></tr><tr><td><code>parseQueryString</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>When true, <code>query</code> is a null-prototype object.</td></tr><tr><td><code>slashesDenoteHost</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Treat <code>//host/path</code> as an authority when true.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This <code>Url</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>urlString</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Url } from "node:url";

const parsed = new Url().parse("/a/b?x=1#h");
console.log(parsed.pathname, parsed.query, parsed.hash);
```

#### Url.format

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>format(): <span class="vael-tok-kw">string</span>;</code></pre>

Serialize this legacy URL.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Serialized URL string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when this object cannot be serialized.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "node:url";

console.log(parse("http://example.com/a").format());
```

#### Url.resolve

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>resolve(relative: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Resolve `relative` against this URL.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>relative</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Relative or absolute URL string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Resolved URL string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>relative</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "node:url";

console.log(parse("http://example.com/a/b").resolve("c"));
```

#### Url.resolveObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>resolveObject(relative: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">Url</a>): <a class="vael-type-link" href="#url-1">Url</a>;</code></pre>

Resolve `relative` against this URL into a new legacy `Url` object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>relative</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">Url</a></code></td><td>Relative or absolute URL string or <code>Url</code> object.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#url-1">Url</a></code> — Resolved legacy <code>Url</code> object.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "node:url";

console.log(parse("http://example.com/a/b").resolveObject("../c").href);
```

## Interfaces

### UrlObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> UrlObject {
  protocol: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  slashes: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span>;
  auth: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  host: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  port: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  hostname: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  hash: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  search: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  query: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]&gt;;
  pathname: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  path: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  href: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Legacy `url.Url` object produced by parse.

Available in both `vjs` and `vjs-lite`, including `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>protocol</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Scheme including the trailing colon, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>slashes</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span></code></td><td><code>true</code> when the URL has a <code>//</code> authority, otherwise <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>auth</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><code>user:password</code> authority, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>host</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Hostname and optional port, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>port</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Port string, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>hostname</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Hostname without port, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>hash</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Fragment including <code>#</code>, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>search</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Query including <code>?</code>, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>query</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]&gt;</code></td><td>Query string or null-prototype object when <code>parseQueryString</code> is set.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>pathname</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Pathname, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>path</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><code>pathname</code> plus <code>search</code>, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>href</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Serialized URL.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr></tbody></table></div>

### HttpRequestOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> HttpRequestOptions {
  protocol?: <span class="vael-tok-kw">string</span>;
  hostname?: <span class="vael-tok-kw">string</span>;
  hash?: <span class="vael-tok-kw">string</span>;
  search?: <span class="vael-tok-kw">string</span>;
  pathname?: <span class="vael-tok-kw">string</span>;
  path?: <span class="vael-tok-kw">string</span>;
  href?: <span class="vael-tok-kw">string</span>;
  port?: <span class="vael-tok-kw">number</span>;
  auth?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Plain options object returned by urlToHttpOptions.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>protocol</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>URL protocol including trailing colon.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>hostname</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>URL hostname with IPv6 brackets stripped.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>hash</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Fragment identifier including leading <code>#</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>search</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Query string including leading <code>?</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>pathname</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path component of the URL.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Concatenated <code>pathname</code> and <code>search</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>href</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Full serialized URL string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Numeric port when <code>url.port</code> is non-empty.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>auth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Decoded <code>username:password</code> credentials when present.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Convert a `file://` URL to a platform filesystem path. @since 0.0.0-alpha.0 */</span>
  fileURLToPath: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#fileurltopath">fileURLToPath</a>;
  <span class="vael-tok-cmt">/** Convert a `file://` URL to a Buffer of path bytes. @since 0.0.0-alpha.19 */</span>
  fileURLToPathBuffer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#fileurltopathbuffer">fileURLToPathBuffer</a>;
  <span class="vael-tok-cmt">/** Convert a filesystem path to a `file://` `URL`. @since 0.0.0-alpha.0 */</span>
  pathToFileURL: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#pathtofileurl">pathToFileURL</a>;
  <span class="vael-tok-cmt">/** WHATWG `URL` parser and serializer class. @since 0.0.0-alpha.0 */</span>
  URL: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#url">URL</a>;
  <span class="vael-tok-cmt">/** Mutable URL query string parameter collection class. @since 0.0.0-alpha.0 */</span>
  URLSearchParams: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#urlsearchparams">URLSearchParams</a>;
  <span class="vael-tok-cmt">/** Legacy URL parser. @since 0.0.0-alpha.12 */</span>
  parse: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#parse">parse</a>;
  <span class="vael-tok-cmt">/** Legacy and WHATWG URL serializer. @since 0.0.0-alpha.12 */</span>
  format: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#format">format</a>;
  <span class="vael-tok-cmt">/** Legacy URL resolver. @since 0.0.0-alpha.12 */</span>
  resolve: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolve">resolve</a>;
  <span class="vael-tok-cmt">/** Legacy URL resolver returning a `Url` object. @since 0.0.0-alpha.19 */</span>
  resolveObject: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolveobject">resolveObject</a>;
  <span class="vael-tok-cmt">/** Legacy `Url` constructor. @since 0.0.0-alpha.12 */</span>
  Url: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#url-1">Url</a>;
  <span class="vael-tok-cmt">/** Convert an internationalized domain name to ASCII. @since 0.0.0-alpha.14 */</span>
  domainToASCII: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#domaintoascii">domainToASCII</a>;
  <span class="vael-tok-cmt">/** Convert an ASCII or Punycode domain name to Unicode. @since 0.0.0-alpha.14 */</span>
  domainToUnicode: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#domaintounicode">domainToUnicode</a>;
  <span class="vael-tok-cmt">/** Convert a WHATWG `URL` into `http.request` options. @since 0.0.0-alpha.14 */</span>
  urlToHttpOptions: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#urltohttpoptions">urlToHttpOptions</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing `{ fileURLToPath, pathToFileURL, URL, URLSearchParams, parse, format, resolve, Url }`.
