---
title: "node:http"
description: "Node-compatible HTTP/1.1 client and server APIs (`node:http`)."
---

Node-compatible HTTP/1.1 client and server APIs (`node:http`).

Available in `vjs` only (not available in `vjs-lite`). Enabled by default
unless `--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:http"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default in <code>vjs</code> and native <code>vjs-lite</code>; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">HTTP/1.1 client and server (including <code>upgrade</code> events and socket ownership transfer) across <code>vjs</code> and zero-Tokio native <code>vjs-lite</code> (<code>HostReactor</code>); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/plain" });
  res.end("ok");
});
server.listen(0, "127.0.0.1");
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#createserver"><div class="vael-api-toc-name"><code>createServer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a new HTTP <code>Server</code>.</div></a>
<a class="vael-api-toc-item" href="#request"><div class="vael-api-toc-name"><code>request</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Initiate an HTTP request using <code>options</code>.</div></a>
<a class="vael-api-toc-item" href="#get"><div class="vael-api-toc-name"><code>get</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Convenience wrapper around <code>request()</code> that forces method <code>&quot;GET&quot;</code> and automatically calls <code>.end()</code>.</div></a>
<a class="vael-api-toc-item" href="#validateheadername"><div class="vael-api-toc-name"><code>validateHeaderName</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Validate an HTTP header name against RFC 7230 token syntax.</div></a>
<a class="vael-api-toc-item" href="#validateheadervalue"><div class="vael-api-toc-name"><code>validateHeaderValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Validate an HTTP header value for prohibited control or CRLF characters.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#agent"><div class="vael-api-toc-name"><code>Agent</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Connection-pooling agent managing client HTTP sockets.</div></a>
<a class="vael-api-toc-item" href="#incomingmessage"><div class="vael-api-toc-name"><code>IncomingMessage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Readable stream representing an inbound HTTP server request or client response.</div></a>
<a class="vael-api-toc-item" href="#outgoingmessage"><div class="vael-api-toc-name"><code>OutgoingMessage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Base class shared conceptually by <code>ClientRequest</code> and <code>ServerResponse</code> for managing outgoing HTTP headers and body streams.</div></a>
<a class="vael-api-toc-item" href="#serverresponse"><div class="vael-api-toc-name"><code>ServerResponse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Writable server response object passed as the second argument to <code>RequestListener</code>.</div></a>
<a class="vael-api-toc-item" href="#clientrequest"><div class="vael-api-toc-name"><code>ClientRequest</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Outgoing client HTTP request returned by <code>request()</code> and <code>get()</code>.</div></a>
<a class="vael-api-toc-item" href="#server"><div class="vael-api-toc-name"><code>Server</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">HTTP/1.1 server instance returned by <code>createServer()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#abortsignallike"><div class="vael-api-toc-name"><code>AbortSignalLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Minimal abort-signal contract accepted by HTTP request and server options.</div></a>
<a class="vael-api-toc-item" href="#agentoptions"><div class="vael-api-toc-name"><code>AgentOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new Agent(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#requestoptions"><div class="vael-api-toc-name"><code>RequestOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>request()</code>, <code>get()</code>, and <code>new ClientRequest()</code>.</div></a>
<a class="vael-api-toc-item" href="#serveroptions"><div class="vael-api-toc-name"><code>ServerOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>createServer()</code> and <code>new Server()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#incominghttpheaders"><div class="vael-api-toc-name"><code>IncomingHttpHeaders</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Parsed HTTP header map for incoming requests and responses.</div></a>
<a class="vael-api-toc-item" href="#outgoinghttpheader"><div class="vael-api-toc-name"><code>OutgoingHttpHeader</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Value accepted for an outgoing HTTP header.</div></a>
<a class="vael-api-toc-item" href="#outgoinghttpheaders"><div class="vael-api-toc-name"><code>OutgoingHttpHeaders</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Outgoing HTTP header dictionary keyed by header name.</div></a>
<a class="vael-api-toc-item" href="#requestlistener"><div class="vael-api-toc-name"><code>RequestListener</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Callback invoked for each incoming HTTP request on a <code>Server</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#methods"><div class="vael-api-toc-name"><code>METHODS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">List of HTTP methods supported by the HTTP parser, sorted alphabetically.</div></a>
<a class="vael-api-toc-item" href="#status_codes"><div class="vael-api-toc-name"><code>STATUS_CODES</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Mapping from HTTP status codes (for example <code>200</code>, <code>404</code>) to standard reason phrases (for example <code>&quot;OK&quot;</code>, <code>&quot;Not Found&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#globalagent"><div class="vael-api-toc-name"><code>globalAgent</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default global HTTP <code>Agent</code> used when no custom <code>agent</code> is supplied.</div></a>
<a class="vael-api-toc-item" href="#maxheadersize"><div class="vael-api-toc-name"><code>maxHeaderSize</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Maximum HTTP header block size in bytes (default <code>16384</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:http</code> API.</div></a>
</div></div>
</div>

## Functions

### createServer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createServer(requestListener?: <a class="vael-type-link" href="#requestlistener">RequestListener</a>): <a class="vael-type-link" href="#server">Server</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createServer(
  options: <a class="vael-type-link" href="#serveroptions">ServerOptions</a>,
  requestListener?: <a class="vael-type-link" href="#requestlistener">RequestListener</a>,
): <a class="vael-type-link" href="#server">Server</a>;</code></pre>

Create a new HTTP `Server`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>createServer(requestListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>requestListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestlistener">RequestListener</a></code></td><td>Optional <code>&quot;request&quot;</code> event listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#server">Server</a></code> — New HTTP <code>Server</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>createServer(options, requestListener?)</code></div><p>Create a new HTTP <code>Server</code> with explicit <code>options</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#serveroptions">ServerOptions</a></code></td><td>Server configuration.</td></tr><tr><td><code>requestListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestlistener">RequestListener</a></code></td><td>Optional <code>&quot;request&quot;</code> event listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#server">Server</a></code> — New HTTP <code>Server</code>.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/plain" });
  res.end(`Hello from ${req.url}\n`);
});
server.listen(0, "127.0.0.1");
```

```ts
import { createServer } from "node:http";

const server = createServer({ keepAliveTimeout: 5000 }, (_req, res) => {
  res.end("ok");
});
server.listen(0, "127.0.0.1");
```

### request

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> request(
  options: <a class="vael-type-link" href="#requestoptions">RequestOptions</a> | <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL,
  callback?: (res: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#clientrequest">ClientRequest</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> request(
  url: <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL,
  options: <a class="vael-type-link" href="#requestoptions">RequestOptions</a>,
  callback?: (res: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#clientrequest">ClientRequest</a>;</code></pre>

Initiate an HTTP request using `options`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>request(options, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestoptions">RequestOptions</a> | <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL</code></td><td>Request options or URL string.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(res: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional <code>&quot;response&quot;</code> listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#clientrequest">ClientRequest</a></code> — Outgoing <code>ClientRequest</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>request(url, options, callback?)</code></div><p>Initiate an HTTP request to <code>url</code> with explicit <code>options</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL</code></td><td>Target URL string or <code>URL</code>.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestoptions">RequestOptions</a></code></td><td>Request options merged over <code>url</code>.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(res: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional <code>&quot;response&quot;</code> listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#clientrequest">ClientRequest</a></code> — Outgoing <code>ClientRequest</code>.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { request } from "node:http";

const req = request({ hostname: "127.0.0.1", port: 8080, path: "/items", method: "POST" }, (res) => {
  console.log(res.statusCode);
  res.resume();
});
req.end('{"name":"vael"}');
```

```ts
import { request } from "node:http";

const req = request("http://127.0.0.1:8080/items", { method: "DELETE" }, (res) => {
  console.log(res.statusCode);
});
req.end();
```

### get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> get(
  options: <a class="vael-type-link" href="#requestoptions">RequestOptions</a> | <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL,
  callback?: (res: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#clientrequest">ClientRequest</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> get(
  url: <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL,
  options: <a class="vael-type-link" href="#requestoptions">RequestOptions</a>,
  callback?: (res: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#clientrequest">ClientRequest</a>;</code></pre>

Convenience wrapper around `request()` that forces method `"GET"` and
automatically calls `.end()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>get(options, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestoptions">RequestOptions</a> | <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL</code></td><td>Request options or URL string.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(res: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional <code>&quot;response&quot;</code> listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#clientrequest">ClientRequest</a></code> — Outgoing <code>ClientRequest</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>get(url, options, callback?)</code></div><p>Convenience <code>&quot;GET&quot;</code> request to <code>url</code> with explicit <code>options</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL</code></td><td>Target URL string or <code>URL</code>.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestoptions">RequestOptions</a></code></td><td>Request options merged over <code>url</code>.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(res: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional <code>&quot;response&quot;</code> listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#clientrequest">ClientRequest</a></code> — Outgoing <code>ClientRequest</code>.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { get } from "node:http";

get("http://127.0.0.1:8080/health", (res) => {
  console.log(res.statusCode);
  res.resume();
});
```

```ts
import { get } from "node:http";

get("http://127.0.0.1:8080/data", { headers: { accept: "application/json" } }, (res) => {
  res.setEncoding("utf8");
  res.on("data", (chunk) => console.log(chunk));
});
```

### validateHeaderName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> validateHeaderName(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Validate an HTTP header name against RFC 7230 token syntax.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Header name to validate.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_HTTP_TOKEN&quot;</code> when invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { validateHeaderName } from "node:http";

validateHeaderName("x-request-id"); // OK
```

### validateHeaderValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> validateHeaderValue(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Validate an HTTP header value for prohibited control or CRLF characters.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Header name (used in error diagnostics).</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Header value to validate.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_CHAR&quot;</code> or <code>&quot;ERR_HTTP_INVALID_HEADER_VALUE&quot;</code> when invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { validateHeaderValue } from "node:http";

validateHeaderValue("content-type", "application/json"); // OK
```

## Classes

### Agent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Agent {
  maxSockets: <span class="vael-tok-kw">number</span>;
  maxTotalSockets: <span class="vael-tok-kw">number</span>;
  maxFreeSockets: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> sockets: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>[]&gt;;
  <span class="vael-tok-kw">readonly</span> freeSockets: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>[]&gt;;
  <span class="vael-tok-kw">readonly</span> requests: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#clientrequest">ClientRequest</a>[]&gt;;
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#agentoptions">AgentOptions</a>);
  destroy(): <span class="vael-tok-kw">void</span>;
  getName(options?: <a class="vael-type-link" href="#requestoptions">RequestOptions</a>): <span class="vael-tok-kw">string</span>;
}</code></pre>

Connection-pooling agent managing client HTTP sockets.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#agentoptions">AgentOptions</a>);</code></pre>

Construct a new HTTP `Agent`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#agentoptions">AgentOptions</a></code></td><td>Optional connection pooling and keep-alive settings.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Agent, request } from "node:http";

const agent = new Agent({ keepAlive: true, maxSockets: 10 });
const req = request("http://127.0.0.1:8080/health", { agent }, (res) => {
  res.resume();
});
req.end();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxSockets</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum concurrent sockets per host key.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxTotalSockets</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum total concurrent sockets across all hosts.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxFreeSockets</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum idle keep-alive sockets retained per host key.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>sockets</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>[]&gt;</code></td><td>Active sockets keyed by <code>getName()</code> destination string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>freeSockets</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>[]&gt;</code></td><td>Idle keep-alive sockets keyed by <code>getName()</code> destination string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>requests</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#clientrequest">ClientRequest</a>[]&gt;</code></td><td>Queued pending requests keyed by <code>getName()</code> destination string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Agent.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>destroy(): <span class="vael-tok-kw">void</span>;</code></pre>

Destroy all sockets currently managed by this agent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Agent } from "node:http";

const agent = new Agent({ keepAlive: true });
agent.destroy();
```

#### Agent.getName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getName(options?: <a class="vael-type-link" href="#requestoptions">RequestOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Return the canonical pool key string for `options`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestoptions">RequestOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Agent } from "node:http";

const agent = new Agent();
console.log(agent.getName({ host: "localhost", port: 8080 }));
```

### IncomingMessage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> IncomingMessage {
  <span class="vael-tok-kw">readonly</span> aborted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> complete: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> headers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a>;
  <span class="vael-tok-kw">readonly</span> headersDistinct: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>[]&gt;;
  <span class="vael-tok-kw">readonly</span> httpVersion: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> httpVersionMajor: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> httpVersionMinor: <span class="vael-tok-kw">number</span>;
  method?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> rawHeaders: <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> rawTrailers: <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> socket: <span class="vael-tok-kw">unknown</span>;
  statusCode?: <span class="vael-tok-kw">number</span>;
  statusMessage?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> trailers: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;;
  <span class="vael-tok-kw">readonly</span> trailersDistinct: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>[]&gt;;
  <span class="vael-tok-kw">readonly</span> upgrade?: <span class="vael-tok-kw">boolean</span>;
  url?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> readable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> readableEnded: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> destroyed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">constructor</span>(socket: <span class="vael-tok-kw">unknown</span>);
  setTimeout(msecs: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  setEncoding(encoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  read(size?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">any</span>;
  pause(): <span class="vael-tok-kw">this</span>;
  resume(): <span class="vael-tok-kw">this</span>;
  destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;
  pipe&lt;T <span class="vael-tok-kw">extends</span> { write(chunk: <span class="vael-tok-kw">any</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span>; end(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span> }&gt;(
      destination: T,
      options?: { end?: <span class="vael-tok-kw">boolean</span> },
    ): T;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
  [Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;;
}</code></pre>

Readable stream representing an inbound HTTP server request or client response.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(socket: <span class="vael-tok-kw">unknown</span>);</code></pre>

Construct an `IncomingMessage`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>socket</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Underlying socket object.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { IncomingMessage } from "node:http";
import { Socket } from "node:net";

const msg = new IncomingMessage(new Socket());
console.log(msg.httpVersion);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>aborted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> if the message was aborted before completion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>complete</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> once the complete HTTP message has been received.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a></code></td><td>Parsed lowercased request/response headers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>headersDistinct</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>[]&gt;</code></td><td>Parsed headers with every key mapped to an array of values.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>httpVersion</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP protocol version string (for example <code>&quot;1.1&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>httpVersionMajor</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP major version number.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>httpVersionMinor</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP minor version number.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>method</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP request method (<code>&quot;GET&quot;</code>, <code>&quot;POST&quot;</code>, etc.) on server requests.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>rawHeaders</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Raw alternating <code>[name, value, ...]</code> header array in wire order.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>rawTrailers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Raw alternating <code>[name, value, ...]</code> trailer array.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>socket</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Underlying connection socket.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>statusCode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP response status code (for client responses).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>statusMessage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP response status reason phrase (for client responses).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>trailers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td>Parsed HTTP trailers received after the body.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>trailersDistinct</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>[]&gt;</code></td><td>Parsed HTTP trailers with array values.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>upgrade</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> on an HTTP/1 request passed to a server's <code>&quot;upgrade&quot;</code> listener.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>url</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Request URL path and query string on server requests.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>readable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream is currently readable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>readableEnded</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>&quot;end&quot;</code> has been emitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>destroyed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>destroy()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### IncomingMessage.setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setTimeout(msecs: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set inactivity timeout on the underlying socket.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msecs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((req, res) => {
  req.setTimeout(5000, () => res.destroy());
  res.end("ok");
});
```

#### IncomingMessage.setEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setEncoding(encoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set character encoding for emitted `"data"` chunks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "node:http";

get("http://127.0.0.1:8080/", (res) => {
  res.setEncoding("utf8");
  res.on("data", (chunk) => console.log(chunk));
});
```

#### IncomingMessage.read

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>read(size?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">any</span>;</code></pre>

Pull buffered body chunks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "node:http";

get("http://127.0.0.1:8080/", (res) => {
  res.on("readable", () => {
    console.log(res.read());
  });
});
```

#### IncomingMessage.pause

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pause(): <span class="vael-tok-kw">this</span>;</code></pre>

Pause `"data"` event emission.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "node:http";

get("http://127.0.0.1:8080/", (res) => {
  res.pause();
});
```

#### IncomingMessage.resume

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resume(): <span class="vael-tok-kw">this</span>;</code></pre>

Resume `"data"` event emission.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "node:http";

get("http://127.0.0.1:8080/", (res) => {
  res.resume(); // Drain response body
});
```

#### IncomingMessage.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Destroy the message stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "node:http";

get("http://127.0.0.1:8080/", (res) => {
  res.destroy();
});
```

#### IncomingMessage.pipe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pipe&lt;T <span class="vael-tok-kw">extends</span> { write(chunk: <span class="vael-tok-kw">any</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span>; end(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span> }&gt;(
  destination: T,
  options?: { end?: <span class="vael-tok-kw">boolean</span> },
): T;</code></pre>

Pipe body chunks into `destination`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>destination</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ end?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((req, res) => {
  req.pipe(res);
});
```

#### IncomingMessage.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "node:http";

get("http://127.0.0.1:8080/", (res) => {
  res.on("data", (chunk) => console.log(chunk));
});
```

#### IncomingMessage.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "node:http";

get("http://127.0.0.1:8080/", (res) => {
  res.once("end", () => console.log("complete"));
});
```

#### IncomingMessage.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "node:http";

get("http://127.0.0.1:8080/", (res) => {
  const onData = (chunk: unknown) => console.log(chunk);
  res.on("data", onData).off("data", onData);
});
```

#### IncomingMessage.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously emit an event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { IncomingMessage } from "node:http";
import { Socket } from "node:net";

const msg = new IncomingMessage(new Socket());
msg.on("close", () => console.log("closed"));
msg.emit("close");
```

#### IncomingMessage.[Symbol.asyncIterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;;</code></pre>

Iterate asynchronously over body chunks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  res.end(body);
});
```

### OutgoingMessage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> OutgoingMessage {
  <span class="vael-tok-kw">readonly</span> headersSent: <span class="vael-tok-kw">boolean</span>;
  sendDate: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> req?: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>;
  <span class="vael-tok-kw">readonly</span> writable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableEnded: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableFinished: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> destroyed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> errored: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">constructor</span>();
  appendHeader(name: <span class="vael-tok-kw">string</span>, value: <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a>): <span class="vael-tok-kw">this</span>;
  flushHeaders(): <span class="vael-tok-kw">void</span>;
  getHeader(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a> | <span class="vael-tok-kw">undefined</span>;
  getHeaderNames(): <span class="vael-tok-kw">string</span>[];
  getHeaders(): <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>;
  hasHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  removeHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  setHeader(name: <span class="vael-tok-kw">string</span>, value: <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a>): <span class="vael-tok-kw">this</span>;
  setTimeout(msecs: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  addTrailers(headers: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;): <span class="vael-tok-kw">void</span>;
  write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  write(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  end(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  end(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  cork(): <span class="vael-tok-kw">void</span>;
  uncork(): <span class="vael-tok-kw">void</span>;
  destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Base class shared conceptually by `ClientRequest` and `ServerResponse` for
managing outgoing HTTP headers and body streams.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

Construct an `OutgoingMessage`.

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.setHeader("x-powered-by", "vaeljs");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>headersSent</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> once HTTP headers have been flushed to the wire.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>sendDate</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Automatically emit a <code>Date</code> response header (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>req</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#incomingmessage">IncomingMessage</a></code></td><td>Associated <code>IncomingMessage</code>, when applicable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream is currently writable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableEnded</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>end()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableFinished</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>&quot;finish&quot;</code> has been emitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>destroyed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>destroy()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>&quot;close&quot;</code> has been emitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>errored</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span></code></td><td>Error passed to <code>destroy(err)</code>, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### OutgoingMessage.appendHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>appendHeader(name: <span class="vael-tok-kw">string</span>, value: <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Append `value` to an existing outgoing header `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.appendHeader("set-cookie", "a=1");
msg.appendHeader("set-cookie", "b=2");
```

#### OutgoingMessage.flushHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>flushHeaders(): <span class="vael-tok-kw">void</span>;</code></pre>

Flush queued outgoing HTTP headers immediately.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.setHeader("content-type", "text/plain");
msg.flushHeaders();
```

#### OutgoingMessage.getHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getHeader(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Retrieve the current value of outgoing header `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.setHeader("content-type", "application/json");
console.log(msg.getHeader("content-type"));
```

#### OutgoingMessage.getHeaderNames

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getHeaderNames(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return lowercased names of all queued outgoing headers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.setHeader("X-Request-Id", "1");
console.log(msg.getHeaderNames()); // ["x-request-id"]
```

#### OutgoingMessage.getHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getHeaders(): <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>;</code></pre>

Return a shallow copy of all queued outgoing headers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.setHeader("x-env", "prod");
console.log(msg.getHeaders());
```

#### OutgoingMessage.hasHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>hasHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if outgoing header `name` has been set.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.setHeader("accept", "application/json");
console.log(msg.hasHeader("accept")); // true
```

#### OutgoingMessage.removeHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>removeHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Delete outgoing header `name` before headers are sent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.setHeader("x-temp", "1");
msg.removeHeader("x-temp");
```

#### OutgoingMessage.setHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setHeader(name: <span class="vael-tok-kw">string</span>, value: <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Set or overwrite outgoing header `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.setHeader("cache-control", "no-store");
```

#### OutgoingMessage.setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setTimeout(msecs: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set socket inactivity timeout in milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msecs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.setTimeout(5000, () => msg.destroy());
```

#### OutgoingMessage.addTrailers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>addTrailers(headers: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Add trailing HTTP headers sent after the chunked body.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headers</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.write("chunk");
msg.addTrailers({ "Content-MD5": "abc123==" });
msg.end();
```

#### OutgoingMessage.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
write(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Write a body chunk.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>write(chunk, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>write(chunk, encoding, callback?)</code></div><p>Write a string body chunk with explicit encoding.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.write("hello ");
```

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.write("world", "utf8", () => console.log("written"));
```

#### OutgoingMessage.end

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
end(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
end(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Finish writing the HTTP message.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>end(callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>end(chunk, callback?)</code></div><p>Write a final chunk and finish the HTTP message.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>end(chunk, encoding, callback?)</code></div><p>Write a final string chunk with encoding and finish the HTTP message.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.end();
```

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.end("done\n", "utf8", () => console.log("finished"));
```

#### OutgoingMessage.cork

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>cork(): <span class="vael-tok-kw">void</span>;</code></pre>

Buffer subsequent writes in memory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.cork();
msg.write("part-1");
msg.write("part-2");
msg.uncork();
```

#### OutgoingMessage.uncork

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>uncork(): <span class="vael-tok-kw">void</span>;</code></pre>

Flush buffered writes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.cork();
msg.write("buffered");
msg.uncork();
```

#### OutgoingMessage.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Destroy the outgoing message stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.destroy();
```

#### OutgoingMessage.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.on("finish", () => console.log("sent"));
```

#### OutgoingMessage.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.once("close", () => console.log("closed"));
```

#### OutgoingMessage.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
const onDrain = () => {};
msg.on("drain", onDrain).off("drain", onDrain);
```

#### OutgoingMessage.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously emit an event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OutgoingMessage } from "node:http";

const msg = new OutgoingMessage();
msg.on("drain", () => console.log("drained"));
msg.emit("drain");
```

### ServerResponse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ServerResponse {
  statusCode: <span class="vael-tok-kw">number</span>;
  statusMessage: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> req: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>;
  <span class="vael-tok-kw">readonly</span> headersSent: <span class="vael-tok-kw">boolean</span>;
  sendDate: <span class="vael-tok-kw">boolean</span>;
  strictContentLength: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableEnded: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableFinished: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> destroyed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">constructor</span>(req: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>);
  writeHead(
      statusCode: <span class="vael-tok-kw">number</span>,
      statusMessage?: <span class="vael-tok-kw">string</span>,
      headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span>&gt;,
    ): <span class="vael-tok-kw">this</span>;
  writeHead(
      statusCode: <span class="vael-tok-kw">number</span>,
      headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span>&gt;,
    ): <span class="vael-tok-kw">this</span>;
  writeContinue(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  writeEarlyHints(hints: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]&gt;, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  writeProcessing(): <span class="vael-tok-kw">void</span>;
  appendHeader(name: <span class="vael-tok-kw">string</span>, value: <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a>): <span class="vael-tok-kw">this</span>;
  flushHeaders(): <span class="vael-tok-kw">void</span>;
  getHeader(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a> | <span class="vael-tok-kw">undefined</span>;
  getHeaderNames(): <span class="vael-tok-kw">string</span>[];
  getHeaders(): <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>;
  hasHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  removeHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  setHeader(name: <span class="vael-tok-kw">string</span>, value: <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a>): <span class="vael-tok-kw">this</span>;
  addTrailers(headers: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;): <span class="vael-tok-kw">void</span>;
  setTimeout(msecs: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  write(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  end(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  end(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  cork(): <span class="vael-tok-kw">void</span>;
  uncork(): <span class="vael-tok-kw">void</span>;
  destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Writable server response object passed as the second argument to `RequestListener`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(req: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>);</code></pre>

Construct a `ServerResponse` bound to `req`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>req</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#incomingmessage">IncomingMessage</a></code></td><td>Associated <code>IncomingMessage</code>.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { IncomingMessage, ServerResponse } from "node:http";
import { Socket } from "node:net";

const req = new IncomingMessage(new Socket());
const res = new ServerResponse(req);
console.log(res.statusCode); // 200
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>statusCode</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP status code (default <code>200</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>statusMessage</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP status reason phrase.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>req</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#incomingmessage">IncomingMessage</a></code></td><td>Associated incoming request.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>headersSent</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> once response headers have been sent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>sendDate</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Automatically include a <code>Date</code> header (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>strictContentLength</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enforce strict <code>Content-Length</code> byte counting.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the response stream is writable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableEnded</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>end()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableFinished</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>&quot;finish&quot;</code> has been emitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>destroyed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>destroy()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ServerResponse.writeHead

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeHead(
  statusCode: <span class="vael-tok-kw">number</span>,
  statusMessage?: <span class="vael-tok-kw">string</span>,
  headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span>&gt;,
): <span class="vael-tok-kw">this</span>;
writeHead(
  statusCode: <span class="vael-tok-kw">number</span>,
  headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span>&gt;,
): <span class="vael-tok-kw">this</span>;</code></pre>

Write status code, optional reason message, and response headers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>writeHead(statusCode, statusMessage?, headers?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>statusCode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>statusMessage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>writeHead(statusCode, headers?)</code></div><p>Write status code and response headers.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>statusCode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.writeHead(201, "Created", { "content-type": "application/json" });
  res.end('{"created":true}');
});
```

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.writeHead(200, { "content-type": "text/plain" });
  res.end("ok");
});
```

#### ServerResponse.writeContinue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeContinue(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Send an HTTP `100 Continue` interim response.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

const server = createServer();
server.on("checkContinue", (_req, res) => {
  res.writeContinue(() => res.end("accepted"));
});
```

#### ServerResponse.writeEarlyHints

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeEarlyHints(hints: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]&gt;, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Send an HTTP `103 Early Hints` interim response.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hints</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.writeEarlyHints({ link: "</style.css>; rel=preload; as=style" });
  res.end("<html></html>");
});
```

#### ServerResponse.writeProcessing

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeProcessing(): <span class="vael-tok-kw">void</span>;</code></pre>

Send an HTTP `102 Processing` interim response.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.writeProcessing();
  res.end("done");
});
```

#### ServerResponse.appendHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>appendHeader(name: <span class="vael-tok-kw">string</span>, value: <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Append `value` to an existing response header `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.appendHeader("vary", "Origin");
  res.appendHeader("vary", "Accept-Encoding");
  res.end("ok");
});
```

#### ServerResponse.flushHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>flushHeaders(): <span class="vael-tok-kw">void</span>;</code></pre>

Flush queued response headers immediately.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.setHeader("content-type", "text/event-stream");
  res.flushHeaders();
  res.end("data: hi\n\n");
});
```

#### ServerResponse.getHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getHeader(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Retrieve response header `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.setHeader("x-id", "42");
  console.log(res.getHeader("x-id"));
  res.end();
});
```

#### ServerResponse.getHeaderNames

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getHeaderNames(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return lowercased names of all queued response headers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.setHeader("Content-Type", "text/plain");
  console.log(res.getHeaderNames());
  res.end();
});
```

#### ServerResponse.getHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getHeaders(): <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>;</code></pre>

Return a shallow copy of all queued response headers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.setHeader("x-ok", "1");
  console.log(res.getHeaders());
  res.end();
});
```

#### ServerResponse.hasHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>hasHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if response header `name` has been set.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  if (!res.hasHeader("content-type")) res.setHeader("content-type", "text/plain");
  res.end("ok");
});
```

#### ServerResponse.removeHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>removeHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Delete response header `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.setHeader("x-debug", "1");
  res.removeHeader("x-debug");
  res.end("ok");
});
```

#### ServerResponse.setHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setHeader(name: <span class="vael-tok-kw">string</span>, value: <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Set or overwrite response header `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.setHeader("content-type", "application/json");
  res.end('{"ok":true}');
});
```

#### ServerResponse.addTrailers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>addTrailers(headers: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Add trailing response headers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headers</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.writeHead(200, { Trailer: "X-Checksum" });
  res.write("payload");
  res.addTrailers({ "X-Checksum": "deadbeef" });
  res.end();
});
```

#### ServerResponse.setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setTimeout(msecs: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set socket inactivity timeout in milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msecs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.setTimeout(5000, () => res.destroy());
  res.end("ok");
});
```

#### ServerResponse.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
write(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Write a response body chunk.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>write(chunk, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>write(chunk, encoding, callback?)</code></div><p>Write a response string chunk with explicit encoding.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.write("line 1\n");
  res.end("line 2\n");
});
```

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.write("chunk", "utf8", () => res.end());
});
```

#### ServerResponse.end

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
end(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
end(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Finish sending the HTTP response.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>end(callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>end(chunk, callback?)</code></div><p>Write a final chunk and finish the HTTP response.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>end(chunk, encoding, callback?)</code></div><p>Write a final string chunk with encoding and finish the HTTP response.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.statusCode = 204;
  res.end();
});
```

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.end("hello\n", "utf8", () => console.log("response sent"));
});
```

#### ServerResponse.cork

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>cork(): <span class="vael-tok-kw">void</span>;</code></pre>

Buffer subsequent response writes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.cork();
  res.write("a");
  res.write("b");
  res.uncork();
  res.end();
});
```

#### ServerResponse.uncork

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>uncork(): <span class="vael-tok-kw">void</span>;</code></pre>

Flush buffered response writes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.cork();
  res.write("hello");
  res.uncork();
  res.end();
});
```

#### ServerResponse.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Destroy the response stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.destroy();
});
```

#### ServerResponse.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.on("finish", () => console.log("flushed"));
  res.end("ok");
});
```

#### ServerResponse.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  res.once("close", () => console.log("connection closed"));
  res.end("ok");
});
```

#### ServerResponse.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

createServer((_req, res) => {
  const onFinish = () => {};
  res.on("finish", onFinish).off("finish", onFinish);
  res.end("ok");
});
```

#### ServerResponse.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously emit an event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { IncomingMessage, ServerResponse } from "node:http";
import { Socket } from "node:net";

const res = new ServerResponse(new IncomingMessage(new Socket()));
res.on("drain", () => console.log("drained"));
res.emit("drain");
```

### ClientRequest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ClientRequest {
  <span class="vael-tok-kw">readonly</span> aborted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> destroyed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> method: <span class="vael-tok-kw">string</span>;
  path: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> host: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> protocol: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> reusedSocket: <span class="vael-tok-kw">boolean</span>;
  maxHeadersCount: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> headersSent: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableEnded: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableFinished: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">constructor</span>(
      options: <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL | <a class="vael-type-link" href="#requestoptions">RequestOptions</a>,
      cb?: (res: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>) =&gt; <span class="vael-tok-kw">void</span>,
    );
  abort(): <span class="vael-tok-kw">void</span>;
  flushHeaders(): <span class="vael-tok-kw">void</span>;
  getHeader(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a> | <span class="vael-tok-kw">undefined</span>;
  getHeaderNames(): <span class="vael-tok-kw">string</span>[];
  getHeaders(): <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>;
  getRawHeaderNames(): <span class="vael-tok-kw">string</span>[];
  hasHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  removeHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  setHeader(name: <span class="vael-tok-kw">string</span>, value: <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a>): <span class="vael-tok-kw">this</span>;
  setNoDelay(noDelay?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;
  setSocketKeepAlive(enable?: <span class="vael-tok-kw">boolean</span>, initialDelay?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  setTimeout(timeout: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  write(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  end(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  end(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Outgoing client HTTP request returned by `request()` and `get()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(
  options: <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL | <a class="vael-type-link" href="#requestoptions">RequestOptions</a>,
  cb?: (res: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>) =&gt; <span class="vael-tok-kw">void</span>,
);</code></pre>

Construct a `ClientRequest`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL | <a class="vael-type-link" href="#requestoptions">RequestOptions</a></code></td><td>Request URL or options object.</td></tr><tr><td><code>cb</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(res: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional <code>&quot;response&quot;</code> event listener.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ClientRequest } from "node:http";

const req = new ClientRequest("http://127.0.0.1:8080/ping", (res) => {
  console.log(res.statusCode);
});
req.end();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>aborted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> if the request has been aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>destroyed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> if <code>destroy()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>method</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP method string (<code>&quot;GET&quot;</code>, <code>&quot;POST&quot;</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>path</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Request path and query string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>host</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target host name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>protocol</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Request protocol scheme (<code>&quot;http:&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>reusedSocket</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when sent over a reused keep-alive socket.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxHeadersCount</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum response header count accepted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>headersSent</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> once request headers have been sent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the request stream is writable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableEnded</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>end()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writableFinished</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>&quot;finish&quot;</code> has been emitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ClientRequest.abort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>abort(): <span class="vael-tok-kw">void</span>;</code></pre>

Abort the in-flight request.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "node:http";

const req = get("http://127.0.0.1:8080/slow");
req.abort();
```

#### ClientRequest.flushHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>flushHeaders(): <span class="vael-tok-kw">void</span>;</code></pre>

Flush queued request headers immediately.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { request } from "node:http";

const req = request({ host: "127.0.0.1", port: 8080, method: "POST" });
req.flushHeaders();
req.end("body");
```

#### ClientRequest.getHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getHeader(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Retrieve request header `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { request } from "node:http";

const req = request("http://127.0.0.1:8080/");
req.setHeader("x-trace", "abc");
console.log(req.getHeader("x-trace"));
req.end();
```

#### ClientRequest.getHeaderNames

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getHeaderNames(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return lowercased names of all queued request headers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { request } from "node:http";

const req = request("http://127.0.0.1:8080/", { headers: { Authorization: "Bearer x" } });
console.log(req.getHeaderNames());
req.end();
```

#### ClientRequest.getHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getHeaders(): <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>;</code></pre>

Return a shallow copy of all queued request headers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { request } from "node:http";

const req = request("http://127.0.0.1:8080/");
req.setHeader("x-client", "vael");
console.log(req.getHeaders());
req.end();
```

#### ClientRequest.getRawHeaderNames

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getRawHeaderNames(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return header names in their original casing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { request } from "node:http";

const req = request("http://127.0.0.1:8080/");
req.setHeader("X-Custom-Id", "123");
console.log(req.getRawHeaderNames());
req.end();
```

#### ClientRequest.hasHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>hasHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if request header `name` is set.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { request } from "node:http";

const req = request("http://127.0.0.1:8080/");
req.setHeader("accept", "application/json");
console.log(req.hasHeader("accept")); // true
req.end();
```

#### ClientRequest.removeHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>removeHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Delete request header `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { request } from "node:http";

const req = request("http://127.0.0.1:8080/");
req.setHeader("x-temp", "1");
req.removeHeader("x-temp");
req.end();
```

#### ClientRequest.setHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setHeader(name: <span class="vael-tok-kw">string</span>, value: <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Set or overwrite request header `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { request } from "node:http";

const req = request({ host: "127.0.0.1", port: 8080, method: "POST" });
req.setHeader("content-type", "application/json");
req.end('{"hello":"world"}');
```

#### ClientRequest.setNoDelay

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setNoDelay(noDelay?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Configure `TCP_NODELAY` on the underlying socket.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>noDelay</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { request } from "node:http";

const req = request("http://127.0.0.1:8080/");
req.setNoDelay(true);
req.end();
```

#### ClientRequest.setSocketKeepAlive

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setSocketKeepAlive(enable?: <span class="vael-tok-kw">boolean</span>, initialDelay?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Configure TCP keep-alive on the underlying socket.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>enable</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>initialDelay</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { request } from "node:http";

const req = request("http://127.0.0.1:8080/");
req.setSocketKeepAlive(true, 10_000);
req.end();
```

#### ClientRequest.setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setTimeout(timeout: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set inactivity timeout in milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeout</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { request } from "node:http";

const req = request("http://127.0.0.1:8080/");
req.setTimeout(3000, () => req.destroy(new Error("timeout")));
req.end();
```

#### ClientRequest.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
write(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Write a request body chunk.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>write(chunk, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>write(chunk, encoding, callback?)</code></div><p>Write a request string chunk with explicit encoding.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { request } from "node:http";

const req = request({ host: "127.0.0.1", port: 8080, method: "POST" });
req.write("part=1&");
req.end("part=2");
```

```ts
import { request } from "node:http";

const req = request({ host: "127.0.0.1", port: 8080, method: "POST" });
req.write("payload", "utf8", () => req.end());
```

#### ClientRequest.end

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
end(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
end(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Finish sending the HTTP request.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>end(callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>end(chunk, callback?)</code></div><p>Write a final chunk and finish sending the HTTP request.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>end(chunk, encoding, callback?)</code></div><p>Write a final string chunk with encoding and finish the HTTP request.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { request } from "node:http";

const req = request("http://127.0.0.1:8080/");
req.end();
```

```ts
import { request } from "node:http";

const req = request({ host: "127.0.0.1", port: 8080, method: "POST" });
req.end('{"ok":true}', "utf8", () => console.log("request sent"));
```

#### ClientRequest.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Destroy the request stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "node:http";

const req = get("http://127.0.0.1:8080/");
req.destroy();
```

#### ClientRequest.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "node:http";

const req = get("http://127.0.0.1:8080/");
req.on("response", (res) => console.log(res.statusCode));
```

#### ClientRequest.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "node:http";

const req = get("http://127.0.0.1:8080/");
req.once("error", (err) => console.error(err));
```

#### ClientRequest.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "node:http";

const req = get("http://127.0.0.1:8080/");
const onError = (err: Error) => console.error(err);
req.on("error", onError).off("error", onError);
```

#### ClientRequest.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously emit an event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ClientRequest } from "node:http";

const req = new ClientRequest("http://127.0.0.1:8080/");
req.on("abort", () => console.log("aborted"));
req.emit("abort");
```

### Server

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Server {
  <span class="vael-tok-kw">readonly</span> listening: <span class="vael-tok-kw">boolean</span>;
  headersTimeout: <span class="vael-tok-kw">number</span>;
  keepAliveTimeout: <span class="vael-tok-kw">number</span>;
  maxHeadersCount: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  maxRequestsPerSocket: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  requestTimeout: <span class="vael-tok-kw">number</span>;
  timeout: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">constructor</span>(requestListener?: <a class="vael-type-link" href="#requestlistener">RequestListener</a>);
  <span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#serveroptions">ServerOptions</a>, requestListener?: <a class="vael-type-link" href="#requestlistener">RequestListener</a>);
  listen(port?: <span class="vael-tok-kw">number</span>, hostname?: <span class="vael-tok-kw">string</span>, listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  listen(port?: <span class="vael-tok-kw">number</span>, listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  listen(
      options: { port?: <span class="vael-tok-kw">number</span>; host?: <span class="vael-tok-kw">string</span>; backlog?: <span class="vael-tok-kw">number</span>; path?: <span class="vael-tok-kw">string</span> },
      listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">this</span>;
  close(callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  closeAllConnections(): <span class="vael-tok-kw">void</span>;
  closeIdleConnections(): <span class="vael-tok-kw">void</span>;
  setTimeout(msecs?: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  address(): { address: <span class="vael-tok-kw">string</span>; family: <span class="vael-tok-kw">string</span>; port: <span class="vael-tok-kw">number</span> } | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
  on(eventName: <span class="vael-tok-str">&quot;upgrade&quot;</span>, listener: (
      req: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>,
      socket: import(<span class="vael-tok-str">&quot;node:net&quot;</span>).Socket,
      head: import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).Buffer,
    ) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-str">&quot;upgrade&quot;</span>, listener: (
      req: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>,
      socket: import(<span class="vael-tok-str">&quot;node:net&quot;</span>).Socket,
      head: import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).Buffer,
    ) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

HTTP/1.1 server instance returned by `createServer()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(requestListener?: <a class="vael-type-link" href="#requestlistener">RequestListener</a>);
<span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#serveroptions">ServerOptions</a>, requestListener?: <a class="vael-type-link" href="#requestlistener">RequestListener</a>);</code></pre>

Construct an HTTP `Server` with an optional `"request"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>new Server(requestListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>requestListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestlistener">RequestListener</a></code></td><td>Callback invoked for each HTTP request.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>new Server(options, requestListener?)</code></div><p>Construct an HTTP <code>Server</code> with explicit <code>options</code> and optional listener.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#serveroptions">ServerOptions</a></code></td><td>Server configuration.</td></tr><tr><td><code>requestListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestlistener">RequestListener</a></code></td><td>Callback invoked for each HTTP request.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Server } from "node:http";

const server = new Server((_req, res) => res.end("ok"));
server.listen(0, "127.0.0.1");
```

```ts
import { Server } from "node:http";

const server = new Server({ keepAliveTimeout: 10_000 }, (_req, res) => res.end("ok"));
server.listen(0, "127.0.0.1");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>listening</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> while the server is listening for connections.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>headersTimeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum milliseconds to wait for incoming headers (default <code>60000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>keepAliveTimeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Keep-alive timeout in milliseconds (default <code>5000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxHeadersCount</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Maximum number of headers parsed per request.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxRequestsPerSocket</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Maximum requests handled per keep-alive socket.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>requestTimeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Request timeout in milliseconds (default <code>300000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inactivity socket timeout in milliseconds (<code>0</code> disables).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Server.listen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>listen(port?: <span class="vael-tok-kw">number</span>, hostname?: <span class="vael-tok-kw">string</span>, listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
listen(port?: <span class="vael-tok-kw">number</span>, listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
listen(
  options: { port?: <span class="vael-tok-kw">number</span>; host?: <span class="vael-tok-kw">string</span>; backlog?: <span class="vael-tok-kw">number</span>; path?: <span class="vael-tok-kw">string</span> },
  listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">this</span>;</code></pre>

Start listening for HTTP connections on `port`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>listen(port?, hostname?, listeningListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>hostname</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listeningListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>listen(port?, listeningListener?)</code></div><p>Start listening on <code>port</code> with optional listener.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listeningListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>listen(options, listeningListener?)</code></div><p>Start listening using explicit options.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline">{ port?: <span class="vael-tok-kw">number</span>; host?: <span class="vael-tok-kw">string</span>; backlog?: <span class="vael-tok-kw">number</span>; path?: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listeningListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createServer } from "node:http";

const server = createServer((_req, res) => res.end("ok"));
server.listen(8080, "127.0.0.1", () => console.log("listening"));
```

```ts
import { createServer } from "node:http";

const server = createServer((_req, res) => res.end("ok"));
server.listen({ port: 0, host: "127.0.0.1" }, () => console.log(server.address()));
```

#### Server.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Stop accepting new connections and close once active requests finish.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

const server = createServer().listen(0);
server.close(() => console.log("stopped"));
```

#### Server.closeAllConnections

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>closeAllConnections(): <span class="vael-tok-kw">void</span>;</code></pre>

Immediately close all HTTP connections, leaving upgraded sockets open.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

const server = createServer().listen(0);
server.closeAllConnections();
```

#### Server.closeIdleConnections

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>closeIdleConnections(): <span class="vael-tok-kw">void</span>;</code></pre>

Close all idle keep-alive sockets not currently handling a request.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

const server = createServer().listen(0);
server.closeIdleConnections();
```

#### Server.setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setTimeout(msecs?: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set default socket inactivity timeout and optional `"timeout"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msecs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

const server = createServer();
server.setTimeout(30_000, (socket) => console.log("socket timed out", socket));
```

#### Server.address

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>address(): { address: <span class="vael-tok-kw">string</span>; family: <span class="vael-tok-kw">string</span>; port: <span class="vael-tok-kw">number</span> } | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return bound local address metadata or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ address: <span class="vael-tok-kw">string</span>; family: <span class="vael-tok-kw">string</span>; port: <span class="vael-tok-kw">number</span> } | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

const server = createServer().listen(0, "127.0.0.1", () => {
  console.log(server.address());
  server.close();
});
```

#### Server.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Keep the event loop active while listening.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

const server = createServer().listen(0);
server.unref().ref();
```

#### Server.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Allow the event loop to exit if the server is the only active handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

const server = createServer().listen(0);
server.unref();
```

#### Server.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-str">&quot;upgrade&quot;</span>, listener: (
  req: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>,
  socket: import(<span class="vael-tok-str">&quot;node:net&quot;</span>).Socket,
  head: import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).Buffer,
) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Take ownership of a socket after a bodyless HTTP/1.1 protocol upgrade request.
`head` contains bytes already read beyond the headers and can be empty.
With no upgrade listener, the server closes the connection.

Register an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;upgrade&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(
      req: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>,
      socket: import(<span class="vael-tok-str">&quot;node:net&quot;</span>).Socket,
      head: import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).Buffer,
    ) =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createServer } from "node:http";

const server = createServer();
server.on("upgrade", (_req, socket) => {
  socket.end("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
});
```

```ts
import { createServer } from "node:http";

const server = createServer();
server.on("request", (_req, res) => res.end("hello"));
```

#### Server.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-str">&quot;upgrade&quot;</span>, listener: (
  req: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>,
  socket: import(<span class="vael-tok-str">&quot;node:net&quot;</span>).Socket,
  head: import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).Buffer,
) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time HTTP/1.1 protocol upgrade listener.

Register a one-time event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;upgrade&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(
      req: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>,
      socket: import(<span class="vael-tok-str">&quot;node:net&quot;</span>).Socket,
      head: import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).Buffer,
    ) =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createServer } from "node:http";

const server = createServer();
server.once("upgrade", (_req, socket, head) => {
  console.log("Buffered bytes:", head.length);
  socket.destroy();
});
```

```ts
import { createServer } from "node:http";

const server = createServer().listen(0);
server.once("listening", () => console.log("listening"));
```

#### Server.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

const server = createServer();
const onError = (err: Error) => console.error(err);
server.on("error", onError).off("error", onError);
```

#### Server.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously emit an event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

const server = createServer();
server.on("close", () => console.log("closed"));
server.emit("close");
```

#### Server.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the server asynchronously when disposed via `await using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:http";

{
  await using server = createServer((_req, res) => res.end("ok")).listen(0, "127.0.0.1");
  console.log(server.address());
}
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

Minimal abort-signal contract accepted by HTTP request and server options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>aborted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the signal has already been aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional abort reason value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### AbortSignalLike.addEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>, options?: { once?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;</code></pre>

Register an `"abort"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ once?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { AbortSignalLike } from "node:http";

const ac = new AbortController();
const signal: AbortSignalLike = ac.signal;
signal.addEventListener("abort", () => console.log("aborted"), { once: true });
```

#### AbortSignalLike.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>removeEventListener?(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Unregister an `"abort"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { AbortSignalLike } from "node:http";

const ac = new AbortController();
const signal: AbortSignalLike = ac.signal;
const onAbort = () => console.log("aborted");
signal.addEventListener("abort", onAbort);
signal.removeEventListener?.("abort", onAbort);
```

### AgentOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AgentOptions {
  keepAlive?: <span class="vael-tok-kw">boolean</span>;
  keepAliveMsecs?: <span class="vael-tok-kw">number</span>;
  maxSockets?: <span class="vael-tok-kw">number</span>;
  maxTotalSockets?: <span class="vael-tok-kw">number</span>;
  maxFreeSockets?: <span class="vael-tok-kw">number</span>;
  timeout?: <span class="vael-tok-kw">number</span>;
  scheduling?: <span class="vael-tok-str">&quot;fifo&quot;</span> | <span class="vael-tok-str">&quot;lifo&quot;</span>;
}</code></pre>

Options accepted by `new Agent(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>keepAlive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Reuse idle TCP connections across requests (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>keepAliveMsecs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Keep-alive probe initial delay in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxSockets</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum concurrent sockets per host (default <code>Infinity</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxTotalSockets</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum total concurrent sockets across all hosts.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxFreeSockets</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum idle sockets kept open per host when <code>keepAlive</code> is enabled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default socket timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>scheduling</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;fifo&quot;</span> | <span class="vael-tok-str">&quot;lifo&quot;</span></code></td><td>Scheduling strategy for idle socket reuse (<code>&quot;fifo&quot;</code> or <code>&quot;lifo&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### RequestOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RequestOptions {
  protocol?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  host?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  hostname?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  family?: <span class="vael-tok-kw">number</span>;
  port?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  localAddress?: <span class="vael-tok-kw">string</span>;
  socketPath?: <span class="vael-tok-kw">string</span>;
  method?: <span class="vael-tok-kw">string</span>;
  path?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>;
  auth?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  agent?: <a class="vael-type-link" href="#agent">Agent</a> | <span class="vael-tok-kw">boolean</span>;
  timeout?: <span class="vael-tok-kw">number</span>;
  signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
  setHost?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `request()`, `get()`, and `new ClientRequest()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>protocol</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>URL protocol scheme (<code>&quot;http:&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>host</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Target host or IP address.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>hostname</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Target hostname (preferred over <code>host</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>family</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>IP address family (<code>4</code> or <code>6</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Target TCP port.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>localAddress</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local interface IP to bind for outgoing sockets.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>socketPath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Unix domain socket path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>method</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP method (<code>&quot;GET&quot;</code>, <code>&quot;POST&quot;</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Request path and query string (default <code>&quot;/&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></td><td>Outgoing HTTP headers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>auth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Basic authentication <code>&quot;user:password&quot;</code> string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>agent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#agent">Agent</a> | <span class="vael-tok-kw">boolean</span></code></td><td>Connection-pooling <code>Agent</code>, or <code>false</code> to bypass pooling.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Socket inactivity timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Optional abort signal cancelling the in-flight request.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>setHost</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Set the <code>Host</code> header automatically (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ServerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ServerOptions {
  IncomingMessage?: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>;
  ServerResponse?: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#serverresponse">ServerResponse</a>;
  keepAliveTimeout?: <span class="vael-tok-kw">number</span>;
  headersTimeout?: <span class="vael-tok-kw">number</span>;
  requestTimeout?: <span class="vael-tok-kw">number</span>;
  maxHeaderSize?: <span class="vael-tok-kw">number</span>;
  requireHostHeader?: <span class="vael-tok-kw">boolean</span>;
  noDelay?: <span class="vael-tok-kw">boolean</span>;
  keepAlive?: <span class="vael-tok-kw">boolean</span>;
  keepAliveInitialDelay?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `createServer()` and `new Server()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>IncomingMessage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a></code></td><td>Custom <code>IncomingMessage</code> subclass constructor.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ServerResponse</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#serverresponse">ServerResponse</a></code></td><td>Custom <code>ServerResponse</code> subclass constructor.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>keepAliveTimeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Keep-alive idle socket timeout in milliseconds (default <code>5000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>headersTimeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum milliseconds to receive complete request headers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>requestTimeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum milliseconds for an entire incoming request.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxHeaderSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum HTTP header block size in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>requireHostHeader</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Reject requests missing a <code>Host</code> header on HTTP/1.1.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>noDelay</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Disable Nagle's algorithm (<code>TCP_NODELAY</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>keepAlive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable TCP keep-alive probes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>keepAliveInitialDelay</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Initial TCP keep-alive delay in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### IncomingHttpHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> IncomingHttpHeaders = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">undefined</span>&gt;;</code></pre>

Parsed HTTP header map for incoming requests and responses.

### OutgoingHttpHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> OutgoingHttpHeader = <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Value accepted for an outgoing HTTP header.

### OutgoingHttpHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> OutgoingHttpHeaders = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a> | <span class="vael-tok-kw">undefined</span>&gt;;</code></pre>

Outgoing HTTP header dictionary keyed by header name.

### RequestListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RequestListener = (req: <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>, res: <a class="vael-type-link" href="#serverresponse">ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Callback invoked for each incoming HTTP request on a `Server`.

## Constants

### METHODS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> METHODS: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

List of HTTP methods supported by the HTTP parser, sorted alphabetically.

### STATUS_CODES

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> STATUS_CODES: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;;</code></pre>

Mapping from HTTP status codes (for example `200`, `404`) to standard
reason phrases (for example `"OK"`, `"Not Found"`).

### globalAgent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> globalAgent: <a class="vael-type-link" href="#agent">Agent</a>;</code></pre>

Default global HTTP `Agent` used when no custom `agent` is supplied.

### maxHeaderSize

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> maxHeaderSize: <span class="vael-tok-kw">number</span>;</code></pre>

Maximum HTTP header block size in bytes (default `16384`).

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** `Agent` constructor. @since 0.0.0-alpha.2 */</span>
  Agent: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#agent">Agent</a>;
  <span class="vael-tok-cmt">/** `ClientRequest` constructor. @since 0.0.0-alpha.2 */</span>
  ClientRequest: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#clientrequest">ClientRequest</a>;
  <span class="vael-tok-cmt">/** `IncomingMessage` constructor. @since 0.0.0-alpha.2 */</span>
  IncomingMessage: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#incomingmessage">IncomingMessage</a>;
  <span class="vael-tok-cmt">/** Supported HTTP methods list. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> METHODS: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-cmt">/** `OutgoingMessage` constructor. @since 0.0.0-alpha.2 */</span>
  OutgoingMessage: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#outgoingmessage">OutgoingMessage</a>;
  <span class="vael-tok-cmt">/** HTTP status code reason phrases map. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> STATUS_CODES: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;;
  <span class="vael-tok-cmt">/** `Server` constructor. @since 0.0.0-alpha.2 */</span>
  Server: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#server">Server</a>;
  <span class="vael-tok-cmt">/** `ServerResponse` constructor. @since 0.0.0-alpha.2 */</span>
  ServerResponse: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#serverresponse">ServerResponse</a>;
  <span class="vael-tok-cmt">/** Create an HTTP server. @since 0.0.0-alpha.2 */</span>
  createServer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createserver">createServer</a>;
  <span class="vael-tok-cmt">/** Issue a GET request. @since 0.0.0-alpha.2 */</span>
  get: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#get">get</a>;
  <span class="vael-tok-cmt">/** Default global HTTP `Agent`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> globalAgent: <a class="vael-type-link" href="#agent">Agent</a>;
  <span class="vael-tok-cmt">/** Default max HTTP header size in bytes. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> maxHeaderSize: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-cmt">/** Issue an HTTP request. @since 0.0.0-alpha.2 */</span>
  request: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#request">request</a>;
  <span class="vael-tok-cmt">/** Validate an HTTP header name. @since 0.0.0-alpha.2 */</span>
  validateHeaderName: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#validateheadername">validateHeaderName</a>;
  <span class="vael-tok-cmt">/** Validate an HTTP header value. @since 0.0.0-alpha.2 */</span>
  validateHeaderValue: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#validateheadervalue">validateHeaderValue</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing the `node:http` API.
