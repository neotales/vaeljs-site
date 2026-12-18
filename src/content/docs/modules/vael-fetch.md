---
title: "vael:fetch"
description: "SSRF-hardened HTTP/HTTPS client and streaming atomic file downloader."
---

SSRF-hardened HTTP/HTTPS client and streaming atomic file downloader.

Available in both the `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`)
runtimes. Never installed on `globalThis` — import explicitly
from `"vael:fetch"`.

Enforces `http:`/`https:`-only URLs without embedded credentials, blocks
private, loopback, link-local, and cloud-metadata IP ranges unless
`allowPrivateIps: true` is specified, validates every redirect hop and strips
sensitive credentials across origins, and bounds response/download memory.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:fetch"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-fetch</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Both async (<code>fetch</code>, <code>download</code> with <code>AbortSignal</code> and progress) and synchronous (<code>fetchSync</code>, <code>downloadSync</code>) APIs run on <code>vjs</code> and native <code>vjs-lite</code> (<code>HostReactor</code> + <code>ureq 3.6.0</code> + <code>rustls</code>); not available on <code>wasm32</code>. Unlike default global WHATWG <code>fetch</code>, <code>vael:fetch</code> retains SSRF-hardened defaults and extended atomic download/progress methods.</div>
</div>

## Example

```ts
import { download, fetch, fetchSync } from "vael:fetch";

const res = await fetch("https://example.com/data.json", {
  timeoutMs: 10_000,
});
if (res.ok) {
  console.log(res.status, res.json());
}

const syncRes = fetchSync("https://example.com/health");
console.log(syncRes.status, syncRes.text());

const dl = await download("https://example.com/archive.tar.gz", "./archive.tar.gz", {
  overwrite: true,
});
console.log(dl.bytesWritten, dl.sha256);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#fetch"><div class="vael-api-toc-name"><code>fetch</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Perform an asynchronous SSRF-hardened HTTP/HTTPS request on a worker thread and buffer the bounded response.</div></a>
<a class="vael-api-toc-item" href="#fetchsync"><div class="vael-api-toc-name"><code>fetchSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Perform a synchronous SSRF-hardened HTTP/HTTPS request and buffer the bounded response.</div></a>
<a class="vael-api-toc-item" href="#download"><div class="vael-api-toc-name"><code>download</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Stream an HTTP/HTTPS <code>GET</code> response directly to a sibling temporary file, verify optional SHA-256 integrity, and atomically commit to...</div></a>
<a class="vael-api-toc-item" href="#downloadsync"><div class="vael-api-toc-name"><code>downloadSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously stream an HTTP/HTTPS <code>GET</code> response directly to a sibling temporary file, verify optional SHA-256 integrity, and atomically...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#fetcherror"><div class="vael-api-toc-name"><code>FetchError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Redacted HTTP client or download error carrying a stable <code>VAEL_FETCH_*</code> error code.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#fetchoptions"><div class="vael-api-toc-name"><code>FetchOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Request options accepted by <code>fetch</code> and <code>fetchSync</code>.</div></a>
<a class="vael-api-toc-item" href="#fetchresponse"><div class="vael-api-toc-name"><code>FetchResponse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Buffered HTTP response returned by <code>fetch</code> and <code>fetchSync</code>.</div></a>
<a class="vael-api-toc-item" href="#downloadprogress"><div class="vael-api-toc-name"><code>DownloadProgress</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Incremental streaming download progress snapshot passed to <code>DownloadOptions.onProgress</code>.</div></a>
<a class="vael-api-toc-item" href="#downloadoptions"><div class="vael-api-toc-name"><code>DownloadOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>download</code> and <code>downloadSync</code>.</div></a>
<a class="vael-api-toc-item" href="#downloadresult"><div class="vael-api-toc-name"><code>DownloadResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Completion metadata returned by <code>download</code> and <code>downloadSync</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#fetcherrorcode"><div class="vael-api-toc-name"><code>FetchErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Stable machine-readable <code>VAEL_FETCH_*</code> error codes exposed on <code>FetchError.code</code>.</div></a>
<a class="vael-api-toc-item" href="#httpmethod"><div class="vael-api-toc-name"><code>HttpMethod</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Supported HTTP request methods accepted by <code>FetchOptions.method</code>.</div></a>
</div></div>
</div>

## Functions

### fetch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fetch(url: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#fetchoptions">FetchOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#fetchresponse">FetchResponse</a>&gt;;</code></pre>

Perform an asynchronous SSRF-hardened HTTP/HTTPS request on a worker thread
and buffer the bounded response.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target <code>http:</code> or <code>https:</code> URL without embedded userinfo.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fetchoptions">FetchOptions</a></code></td><td>Optional request method, headers, query, body, and limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#fetchresponse">FetchResponse</a>&gt;</code> — Promise resolving to the buffered <code>FetchResponse</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>FetchError</code> — (<code>&quot;VAEL_FETCH_INVALID_URL&quot;</code>, <code>&quot;VAEL_FETCH_INVALID_OPTION&quot;</code>, <code>&quot;VAEL_FETCH_SSRF_BLOCKED&quot;</code>, <code>&quot;VAEL_FETCH_DNS_TIMEOUT&quot;</code>, <code>&quot;VAEL_FETCH_TIMEOUT&quot;</code>, <code>&quot;VAEL_FETCH_TOO_MANY_REDIRECTS&quot;</code>, <code>&quot;VAEL_FETCH_BODY_TOO_LARGE&quot;</code>, <code>&quot;VAEL_FETCH_BUSY&quot;</code>, <code>&quot;VAEL_FETCH_LIMIT&quot;</code>, <code>&quot;VAEL_FETCH_CANCELLED&quot;</code>, <code>&quot;VAEL_FETCH_NETWORK&quot;</code>, <code>&quot;VAEL_FETCH_IO&quot;</code>) on invalid URL/options, SSRF block, timeout, redirect limit, body limit, admission overflow, isolate byte budget, abort/<code>signal.reason</code>, or network error.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { fetch } from "vael:fetch";

const res = await fetch("https://example.com/search", {
  query: { q: "vael", page: "1" },
  headers: { accept: "application/json" },
  timeoutMs: 10_000,
});
console.log(res.status, res.json());
```

```ts
import { fetch } from "vael:fetch";

const res = await fetch("https://example.com/api", {
  method: "POST",
  bearerToken: "tok_live_example",
  json: { ping: true },
});
console.log(res.status, res.text());
```

### fetchSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fetchSync(url: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#fetchoptions">FetchOptions</a>): <a class="vael-type-link" href="#fetchresponse">FetchResponse</a>;</code></pre>

Perform a synchronous SSRF-hardened HTTP/HTTPS request and buffer the
bounded response.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target <code>http:</code> or <code>https:</code> URL without embedded userinfo.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fetchoptions">FetchOptions</a></code></td><td>Optional request method, headers, query, body, and limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#fetchresponse">FetchResponse</a></code> — Buffered <code>FetchResponse</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>FetchError</code> — (<code>&quot;VAEL_FETCH_INVALID_URL&quot;</code>, <code>&quot;VAEL_FETCH_INVALID_OPTION&quot;</code>, <code>&quot;VAEL_FETCH_SSRF_BLOCKED&quot;</code>, <code>&quot;VAEL_FETCH_DNS_TIMEOUT&quot;</code>, <code>&quot;VAEL_FETCH_TIMEOUT&quot;</code>, <code>&quot;VAEL_FETCH_TOO_MANY_REDIRECTS&quot;</code>, <code>&quot;VAEL_FETCH_BODY_TOO_LARGE&quot;</code>, <code>&quot;VAEL_FETCH_BUSY&quot;</code>, <code>&quot;VAEL_FETCH_LIMIT&quot;</code>, <code>&quot;VAEL_FETCH_CANCELLED&quot;</code>, <code>&quot;VAEL_FETCH_NETWORK&quot;</code>, <code>&quot;VAEL_FETCH_IO&quot;</code>) on invalid URL/options, SSRF block, timeout, redirect limit, body limit, admission overflow, isolate byte budget, abort/<code>signal.reason</code>, or network error.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { fetchSync } from "vael:fetch";

const res = fetchSync("https://example.com/health");
console.log(res.ok, res.status);
```

```ts
import { fetchSync } from "vael:fetch";

const res = fetchSync("https://example.com/events", {
  method: "POST",
  bearerToken: "tok_live_example",
  json: { event: "deploy" },
});
console.log(res.status, res.text());
```

### download

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> download(
  url: <span class="vael-tok-kw">string</span>,
  destPath: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#downloadoptions">DownloadOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#downloadresult">DownloadResult</a>&gt;;</code></pre>

Stream an HTTP/HTTPS `GET` response directly to a sibling temporary file,
verify optional SHA-256 integrity, and atomically commit to `destPath` on a
worker thread.

Non-2xx status codes reject with `FetchError` (`"VAEL_FETCH_HTTP_STATUS"`)
without creating or modifying `destPath`. Available in both `vjs` (`vaeljs`)
and native `vjs-lite` (`vaeljs-lite`); not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target <code>http:</code> or <code>https:</code> URL without embedded userinfo.</td></tr><tr><td><code>destPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination regular file path (parent must be a non-symlink directory).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#downloadoptions">DownloadOptions</a></code></td><td>Optional headers, timeout, size limit, SHA-256 digest, overwrite, and progress callback.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#downloadresult">DownloadResult</a>&gt;</code> — Promise resolving to <code>DownloadResult</code> metadata.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>FetchError</code> — (<code>&quot;VAEL_FETCH_INVALID_URL&quot;</code>, <code>&quot;VAEL_FETCH_INVALID_OPTION&quot;</code>, <code>&quot;VAEL_FETCH_SSRF_BLOCKED&quot;</code>, <code>&quot;VAEL_FETCH_DNS_TIMEOUT&quot;</code>, <code>&quot;VAEL_FETCH_TIMEOUT&quot;</code>, <code>&quot;VAEL_FETCH_TOO_MANY_REDIRECTS&quot;</code>, <code>&quot;VAEL_FETCH_BODY_TOO_LARGE&quot;</code>, <code>&quot;VAEL_FETCH_HTTP_STATUS&quot;</code>, <code>&quot;VAEL_FETCH_CHECKSUM_MISMATCH&quot;</code>, <code>&quot;VAEL_FETCH_ALREADY_EXISTS&quot;</code>, <code>&quot;VAEL_FETCH_BUSY&quot;</code>, <code>&quot;VAEL_FETCH_LIMIT&quot;</code>, <code>&quot;VAEL_FETCH_CANCELLED&quot;</code>, <code>&quot;VAEL_FETCH_NETWORK&quot;</code>, <code>&quot;VAEL_FETCH_IO&quot;</code>) on invalid URL/options, SSRF block, non-2xx status, checksum mismatch, existing target, admission overflow, isolate byte budget, abort/<code>signal.reason</code>, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { download } from "vael:fetch";

const res = await download("https://example.com/release.bin", "./release.bin", {
  expectedSha256: "0".repeat(64),
  overwrite: true,
});
console.log(res.bytesWritten, res.sha256);
```

```ts
import { download } from "vael:fetch";

const res = await download("https://example.com/bundle.tar.gz", "./bundle.tar.gz", {
  maxBytes: 64 * 1024 * 1024,
  onProgress: ({ bytesWritten, totalBytes }) => {
    console.log(bytesWritten, totalBytes);
  },
});
console.log(res.path, res.etag);
```

### downloadSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> downloadSync(
  url: <span class="vael-tok-kw">string</span>,
  destPath: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#downloadoptions">DownloadOptions</a>,
): <a class="vael-type-link" href="#downloadresult">DownloadResult</a>;</code></pre>

Synchronously stream an HTTP/HTTPS `GET` response directly to a sibling
temporary file, verify optional SHA-256 integrity, and atomically commit
to `destPath`.

Non-2xx status codes throw `FetchError` (`"VAEL_FETCH_HTTP_STATUS"`)
without creating or modifying `destPath`. Available in both `vjs`
(`vaeljs`) and `vjs-lite` (`vaeljs-lite`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target <code>http:</code> or <code>https:</code> URL without embedded userinfo.</td></tr><tr><td><code>destPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination regular file path (parent must be a non-symlink directory).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#downloadoptions">DownloadOptions</a></code></td><td>Optional headers, timeout, size limit, SHA-256 digest, overwrite, and progress callback.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#downloadresult">DownloadResult</a></code> — <code>DownloadResult</code> metadata.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>FetchError</code> — (<code>&quot;VAEL_FETCH_INVALID_URL&quot;</code>, <code>&quot;VAEL_FETCH_INVALID_OPTION&quot;</code>, <code>&quot;VAEL_FETCH_SSRF_BLOCKED&quot;</code>, <code>&quot;VAEL_FETCH_DNS_TIMEOUT&quot;</code>, <code>&quot;VAEL_FETCH_TIMEOUT&quot;</code>, <code>&quot;VAEL_FETCH_TOO_MANY_REDIRECTS&quot;</code>, <code>&quot;VAEL_FETCH_BODY_TOO_LARGE&quot;</code>, <code>&quot;VAEL_FETCH_HTTP_STATUS&quot;</code>, <code>&quot;VAEL_FETCH_CHECKSUM_MISMATCH&quot;</code>, <code>&quot;VAEL_FETCH_ALREADY_EXISTS&quot;</code>, <code>&quot;VAEL_FETCH_BUSY&quot;</code>, <code>&quot;VAEL_FETCH_LIMIT&quot;</code>, <code>&quot;VAEL_FETCH_CANCELLED&quot;</code>, <code>&quot;VAEL_FETCH_NETWORK&quot;</code>, <code>&quot;VAEL_FETCH_IO&quot;</code>) on invalid URL/options, SSRF block, non-2xx status, checksum mismatch, existing target, admission overflow, isolate byte budget, abort/<code>signal.reason</code>, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { downloadSync } from "vael:fetch";

const res = downloadSync("https://example.com/release.bin", "./release.bin", {
  overwrite: true,
});
console.log(res.bytesWritten, res.sha256);
```

```ts
import { downloadSync } from "vael:fetch";

const res = downloadSync("https://example.com/checksums.txt", "./checksums.txt", {
  expectedSha256: "0".repeat(64),
  timeoutMs: 15_000,
});
console.log(res.status, res.sha256);
```

## Classes

### FetchError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> FetchError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;FetchError&quot;</span>;
  code: <a class="vael-type-link" href="#fetcherrorcode">FetchErrorCode</a>;
  <span class="vael-tok-kw">readonly</span> status?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> url?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#fetcherrorcode">FetchErrorCode</a>, message: <span class="vael-tok-kw">string</span>);
}</code></pre>

Redacted HTTP client or download error carrying a stable `VAEL_FETCH_*`
error code.

Error messages redact URL query strings, embedded credentials, bearer
tokens, and sensitive header values.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#fetcherrorcode">FetchErrorCode</a>, message: <span class="vael-tok-kw">string</span>);</code></pre>

Construct a `FetchError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fetcherrorcode">FetchErrorCode</a></code></td><td>Machine-readable <code>FetchErrorCode</code>.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable redacted error message.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { FetchError } from "vael:fetch";

const err = new FetchError("VAEL_FETCH_TIMEOUT", "request timed out");
console.log(err.name, err.code); // "FetchError" "VAEL_FETCH_TIMEOUT"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;FetchError&quot;</span></code></td><td>Error name (<code>&quot;FetchError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>code</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fetcherrorcode">FetchErrorCode</a></code></td><td>Machine-readable <code>VAEL_FETCH_*</code> error classification.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP status code when the error resulted from a non-2xx download status (<code>VAEL_FETCH_HTTP_STATUS</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>url</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Redacted target URL (<code>scheme://host[:port]/path</code>) associated with the failure, when applicable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Interfaces

### FetchOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FetchOptions {
  method?: <a class="vael-type-link" href="#httpmethod">HttpMethod</a>;
  headers?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;
  query?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;
  bearerToken?: <span class="vael-tok-kw">string</span>;
  body?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  json?: <span class="vael-tok-kw">unknown</span>;
  timeoutMs?: <span class="vael-tok-kw">number</span>;
  maxResponseBytes?: <span class="vael-tok-kw">number</span>;
  maxRedirects?: <span class="vael-tok-kw">number</span>;
  allowPrivateIps?: <span class="vael-tok-kw">boolean</span>;
  allowInsecureRedirects?: <span class="vael-tok-kw">boolean</span>;
  keepAlive?: <span class="vael-tok-kw">boolean</span>;
  redirect?: <span class="vael-tok-str">&quot;follow&quot;</span> | <span class="vael-tok-str">&quot;manual&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span>;
  tlsCaPemPath?: <span class="vael-tok-kw">string</span>;
  tlsClientCertPemPath?: <span class="vael-tok-kw">string</span>;
  tlsClientKeyPemPath?: <span class="vael-tok-kw">string</span>;
  proxy?: <span class="vael-tok-kw">string</span>;
  signal?: AbortSignal;
  userAgent?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Request options accepted by `fetch` and `fetchSync`.

`body` and `json` are mutually exclusive; specifying both throws
`FetchError` with code `"VAEL_FETCH_INVALID_OPTION"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>method</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#httpmethod">HttpMethod</a></code></td><td>HTTP request method (case-insensitive, default <code>&quot;GET&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;</code></td><td>Additional HTTP request headers as a plain object or <code>[name, value]</code> pairs. Header names must be valid RFC 7230 tokens and values must not contain CR, LF, NUL, or ASCII control characters.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>query</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;</code></td><td>Query parameters safely URL-encoded and appended to the request URL.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>bearerToken</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bearer token sent as <code>Authorization: Bearer &lt;token&gt;</code> when no explicit <code>Authorization</code> header is present. Stripped on cross-origin redirects.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>body</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Raw UTF-8 text or binary request body. Mutually exclusive with <code>json</code>, and rejected on <code>GET</code> and <code>HEAD</code> requests.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>json</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>JSON-serializable request payload. Mutually exclusive with <code>body</code>, rejected on <code>GET</code> and <code>HEAD</code> requests, and sets <code>Content-Type: application/json; charset=utf-8</code> when absent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Overall request deadline in milliseconds across redirects and body read (default <code>30_000</code>, must be <code>&gt; 0</code> and <code>&lt;= 600_000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxResponseBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum buffered response body size in bytes (default <code>16_777_216</code> / 16 MiB, must be <code>&gt; 0</code> and <code>&lt;= 268_435_456</code> / 256 MiB).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxRedirects</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of HTTP redirects (<code>301</code>, <code>302</code>, <code>303</code>, <code>307</code>, <code>308</code>) to follow (default <code>10</code>, maximum <code>20</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>allowPrivateIps</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Allow connections to private, loopback, link-local, or cloud-metadata IP addresses (default <code>false</code>, SSRF protection active).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>allowInsecureRedirects</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Follow <code>https:</code> to <code>http:</code> redirects. Default <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>keepAlive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Bounded idle pool and a 30s SSRF-filtered DNS cache. Default <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>redirect</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;follow&quot;</span> | <span class="vael-tok-str">&quot;manual&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span></code></td><td><code>&quot;follow&quot;</code> (default), <code>&quot;manual&quot;</code>, or <code>&quot;error&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>tlsCaPemPath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>PEM trust anchors. Verification stays mandatory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>tlsClientCertPemPath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>PEM client certificate chain. Requires <code>tlsClientKeyPemPath</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>tlsClientKeyPemPath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>PEM client private key. Requires <code>tlsClientCertPemPath</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>proxy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP(S) proxy URL. HTTPS uses CONNECT (TLS end-to-end). The proxy host is SSRF-checked unless <code>allowPrivateIps</code> is set.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td>Cancels the in-flight request. Already-aborted signals reject immediately.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>userAgent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Custom <code>User-Agent</code> header value, or <code>null</code> to omit the default <code>vaeljs/&lt;version&gt;</code> header.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### FetchResponse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FetchResponse {
  <span class="vael-tok-kw">readonly</span> status: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> statusText: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> url: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> redirected: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> headers: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> body: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  header(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
  headerValues(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];
  bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  text(): <span class="vael-tok-kw">string</span>;
  json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): T;
}</code></pre>

Buffered HTTP response returned by `fetch` and `fetchSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP status code (for example <code>200</code> or <code>404</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>statusText</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP status reason phrase (for example <code>&quot;OK&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ok</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when <code>status</code> is in the <code>200..=299</code> range.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>url</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Final resolved URL after following any redirects (without fragment).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>redirected</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> if at least one HTTP redirect hop was followed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Lowercased response header map.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>body</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Buffered response body bytes (bounded by <code>maxResponseBytes</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### FetchResponse.header

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>header(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Look up the first header value matching `name` case-insensitively.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP header field name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code> — Header value, or <code>undefined</code> if absent.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { fetch } from "vael:fetch";

const res = await fetch("https://example.com");
console.log(res.header("Content-Type"));
```

#### FetchResponse.headerValues

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>headerValues(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];</code></pre>

Return all response header values matching `name` case-insensitively in
emission order (useful for multi-value headers like `set-cookie`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP header field name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of matching header values.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { fetch } from "vael:fetch";

const res = await fetch("https://example.com");
console.log(res.headerValues("set-cookie"));
```

#### FetchResponse.bytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Return a defensive copy of the buffered response body bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Freshly copied <code>Uint8Array</code> of the response body.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { fetchSync } from "vael:fetch";

const res = fetchSync("https://example.com/logo.png");
console.log(res.bytes().byteLength);
```

#### FetchResponse.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>text(): <span class="vael-tok-kw">string</span>;</code></pre>

Decode `body` as text, honouring a supported `Content-Type`
`charset` parameter when one is present: `iso-8859-1`/`latin1`
bodies decode byte-to-code-point, `windows-1252`/`cp1252` bodies
use the WHATWG windows-1252 table, and absent, `utf-8`, or
unrecognized/unsupported charsets (for example `utf-16le`)
fall back to strict UTF-8, per the stdlib charset decoder.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Decoded response body string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>FetchError</code> — with code <code>&quot;VAEL_FETCH_INVALID_UTF8&quot;</code> if the body is not valid under the applicable charset (strict UTF-8 for the fallback cases above).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { fetch } from "vael:fetch";

const res = await fetch("https://example.com");
console.log(res.text());
```

#### FetchResponse.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): T;</code></pre>

Parse `body` as JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code> — Parsed JSON value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>FetchError</code> — with code <code>&quot;VAEL_FETCH_INVALID_JSON&quot;</code> if <code>body</code> is not valid JSON.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { fetch } from "vael:fetch";

const res = await fetch("https://example.com/status.json");
const data = res.json<{ ok: boolean }>();
console.log(data.ok);
```

### DownloadProgress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DownloadProgress {
  <span class="vael-tok-kw">readonly</span> bytesWritten: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> totalBytes: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Incremental streaming download progress snapshot passed to
`DownloadOptions.onProgress`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bytesWritten</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total bytes written to the staging temporary file so far.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>totalBytes</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Declared <code>Content-Length</code> byte count from the server, or <code>null</code> if absent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### DownloadOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DownloadOptions {
  headers?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;
  query?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;
  bearerToken?: <span class="vael-tok-kw">string</span>;
  timeoutMs?: <span class="vael-tok-kw">number</span>;
  maxRedirects?: <span class="vael-tok-kw">number</span>;
  allowPrivateIps?: <span class="vael-tok-kw">boolean</span>;
  allowInsecureRedirects?: <span class="vael-tok-kw">boolean</span>;
  keepAlive?: <span class="vael-tok-kw">boolean</span>;
  redirect?: <span class="vael-tok-str">&quot;follow&quot;</span> | <span class="vael-tok-str">&quot;manual&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span>;
  tlsCaPemPath?: <span class="vael-tok-kw">string</span>;
  tlsClientCertPemPath?: <span class="vael-tok-kw">string</span>;
  tlsClientKeyPemPath?: <span class="vael-tok-kw">string</span>;
  proxy?: <span class="vael-tok-kw">string</span>;
  signal?: AbortSignal;
  userAgent?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  maxBytes?: <span class="vael-tok-kw">number</span>;
  expectedSha256?: <span class="vael-tok-kw">string</span>;
  overwrite?: <span class="vael-tok-kw">boolean</span>;
  onProgress?: (progress: <a class="vael-type-link" href="#downloadprogress">DownloadProgress</a>) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

Options accepted by `download` and `downloadSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;</code></td><td>Additional HTTP request headers as a plain object or <code>[name, value]</code> pairs.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>query</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;</code></td><td>Query parameters safely URL-encoded and appended to the request URL.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>bearerToken</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bearer token sent as <code>Authorization: Bearer &lt;token&gt;</code> when no explicit <code>Authorization</code> header is present. Stripped on cross-origin redirects.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Overall download deadline in milliseconds across redirects and disk streaming (default <code>30_000</code>, must be <code>&gt; 0</code> and <code>&lt;= 600_000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxRedirects</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of HTTP redirects to follow (default <code>10</code>, maximum <code>20</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>allowPrivateIps</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Allow connections to private, loopback, link-local, or cloud-metadata IP addresses (default <code>false</code>, SSRF protection active).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>allowInsecureRedirects</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Follow <code>https:</code> to <code>http:</code> redirects. Default <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>keepAlive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Bounded idle pool and a 30s SSRF-filtered DNS cache. Default <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>redirect</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;follow&quot;</span> | <span class="vael-tok-str">&quot;manual&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span></code></td><td><code>&quot;follow&quot;</code> (default), <code>&quot;manual&quot;</code>, or <code>&quot;error&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>tlsCaPemPath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>PEM trust anchors. Verification stays mandatory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>tlsClientCertPemPath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>PEM client certificate chain. Requires <code>tlsClientKeyPemPath</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>tlsClientKeyPemPath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>PEM client private key. Requires <code>tlsClientCertPemPath</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>proxy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP(S) proxy URL. HTTPS uses CONNECT (TLS end-to-end). The proxy host is SSRF-checked unless <code>allowPrivateIps</code> is set.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td>Cancels the in-flight download. Already-aborted signals reject immediately.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>userAgent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Custom <code>User-Agent</code> header value, or <code>null</code> to omit the default <code>vaeljs/&lt;version&gt;</code> header.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum bytes allowed to be written to disk (default <code>268_435_456</code> / 256 MiB, must be <code>&gt; 0</code> and <code>&lt;= 4_294_967_296</code> / 4 GiB).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>expectedSha256</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional 64-character ASCII hexadecimal SHA-256 digest verified in constant time before committing the downloaded file.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>overwrite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Atomically replace <code>destPath</code> if it already exists (default <code>false</code>, which fails with <code>&quot;VAEL_FETCH_ALREADY_EXISTS&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>onProgress</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(progress: <a class="vael-type-link" href="#downloadprogress">DownloadProgress</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional callback invoked after each streamed chunk is written to the staging file.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### DownloadResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DownloadResult {
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> status: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> url: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> bytesWritten: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> sha256: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> contentType: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> etag: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Completion metadata returned by `download` and `downloadSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination filesystem path written atomically.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP status code (<code>200..=299</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>url</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Final resolved URL after following any redirects (without fragment).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>bytesWritten</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total number of bytes written to <code>path</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>sha256</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Lowercase 64-character hexadecimal SHA-256 digest of the downloaded file.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>contentType</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Response <code>Content-Type</code> header value, or <code>null</code> if absent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>etag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Response <code>ETag</code> header value, or <code>null</code> if absent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### FetchErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> FetchErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_FETCH_INVALID_URL&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_INVALID_OPTION&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_SSRF_BLOCKED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_DNS_TIMEOUT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_TIMEOUT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_TOO_MANY_REDIRECTS&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_BODY_TOO_LARGE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_HTTP_STATUS&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_CHECKSUM_MISMATCH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_ALREADY_EXISTS&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_NETWORK&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_IO&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_INVALID_UTF8&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_INVALID_JSON&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_CANCELLED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_BUSY&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FETCH_ABORTED&quot;</span>;</code></pre>

Stable machine-readable `VAEL_FETCH_*` error codes exposed on
`FetchError.code`.

### HttpMethod

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> HttpMethod = <span class="vael-tok-str">&quot;GET&quot;</span> | <span class="vael-tok-str">&quot;HEAD&quot;</span> | <span class="vael-tok-str">&quot;POST&quot;</span> | <span class="vael-tok-str">&quot;PUT&quot;</span> | <span class="vael-tok-str">&quot;PATCH&quot;</span> | <span class="vael-tok-str">&quot;DELETE&quot;</span> | <span class="vael-tok-str">&quot;OPTIONS&quot;</span>;</code></pre>

Supported HTTP request methods accepted by `FetchOptions.method`.
