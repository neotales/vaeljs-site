---
title: "node:https"
description: "Node-compatible HTTPS (HTTP/1.1 over TLS) client and server APIs (`node:https`)."
---

Node-compatible HTTPS (HTTP/1.1 over TLS) client and server APIs (`node:https`).

Available in `vjs` only (not available in `vjs-lite`). Enabled by default
unless `--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:https"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default in <code>vjs</code>; absent in <code>vjs-lite</code>; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." }, (_req, res) => {
  res.end("secure ok");
});
server.listen(0, "127.0.0.1");
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#createserver"><div class="vael-api-toc-name"><code>createServer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a new HTTPS <code>Server</code>.</div></a>
<a class="vael-api-toc-item" href="#request"><div class="vael-api-toc-name"><code>request</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Initiate an HTTPS request using <code>options</code>.</div></a>
<a class="vael-api-toc-item" href="#get"><div class="vael-api-toc-name"><code>get</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Convenience wrapper around <code>request()</code> that forces method <code>&quot;GET&quot;</code> and automatically calls <code>.end()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#agent"><div class="vael-api-toc-name"><code>Agent</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">HTTPS connection-pooling agent managing TLS sockets.</div></a>
<a class="vael-api-toc-item" href="#server"><div class="vael-api-toc-name"><code>Server</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">HTTPS server accepting TLS connections and dispatching HTTP/1.1 requests.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#abortsignallike"><div class="vael-api-toc-name"><code>AbortSignalLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Minimal abort-signal contract accepted by HTTPS request options.</div></a>
<a class="vael-api-toc-item" href="#requestoptions"><div class="vael-api-toc-name"><code>RequestOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>https.request()</code>, <code>https.get()</code>, and <code>https.createServer()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#requestlistener"><div class="vael-api-toc-name"><code>RequestListener</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">HTTPS request listener callback signature.</div></a>
<a class="vael-api-toc-item" href="#agentoptions"><div class="vael-api-toc-name"><code>AgentOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new https.Agent(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#serveroptions"><div class="vael-api-toc-name"><code>ServerOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>https.createServer()</code> and <code>new https.Server()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#globalagent"><div class="vael-api-toc-name"><code>globalAgent</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default global HTTPS <code>Agent</code> used when no custom <code>agent</code> is supplied.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:https</code> API.</div></a>
</div></div>
</div>

## Functions

### createServer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createServer(
  options: <a class="vael-type-link" href="#serveroptions">ServerOptions</a>,
  requestListener?: <a class="vael-type-link" href="#requestlistener">RequestListener</a>,
): <a class="vael-type-link" href="#server">Server</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createServer(requestListener?: <a class="vael-type-link" href="#requestlistener">RequestListener</a>): <a class="vael-type-link" href="#server">Server</a>;</code></pre>

Create a new HTTPS `Server`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>createServer(options, requestListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#serveroptions">ServerOptions</a></code></td><td>TLS certificates and HTTP server configuration.</td></tr><tr><td><code>requestListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestlistener">RequestListener</a></code></td><td>Optional <code>&quot;request&quot;</code> event listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#server">Server</a></code> — New HTTPS <code>Server</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>createServer(requestListener?)</code></div><p>Create a new HTTPS <code>Server</code> with an optional <code>&quot;request&quot;</code> listener.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>requestListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestlistener">RequestListener</a></code></td><td>Optional <code>&quot;request&quot;</code> event listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#server">Server</a></code> — New HTTPS <code>Server</code>.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." }, (_req, res) => {
  res.writeHead(200);
  res.end("secure ok\n");
});
server.listen(0, "127.0.0.1");
```

```ts
import { createServer } from "node:https";

const server = createServer((_req, res) => res.end("ok"));
```

### request

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> request(
  options: <a class="vael-type-link" href="#requestoptions">RequestOptions</a> | <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL,
  callback?: (res: import(<span class="vael-tok-str">&quot;node:http&quot;</span>).IncomingMessage) =&gt; <span class="vael-tok-kw">void</span>,
): import(<span class="vael-tok-str">&quot;node:http&quot;</span>).ClientRequest;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> request(
  url: <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL,
  options: <a class="vael-type-link" href="#requestoptions">RequestOptions</a>,
  callback?: (res: import(<span class="vael-tok-str">&quot;node:http&quot;</span>).IncomingMessage) =&gt; <span class="vael-tok-kw">void</span>,
): import(<span class="vael-tok-str">&quot;node:http&quot;</span>).ClientRequest;</code></pre>

Initiate an HTTPS request using `options`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>request(options, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestoptions">RequestOptions</a> | <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL</code></td><td>Request options or URL string.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(res: import(<span class="vael-tok-str">&quot;node:http&quot;</span>).IncomingMessage) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional <code>&quot;response&quot;</code> listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:http&quot;</span>).ClientRequest</code> — Outgoing <code>ClientRequest</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>request(url, options, callback?)</code></div><p>Initiate an HTTPS request to <code>url</code> with explicit <code>options</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL</code></td><td>Target URL string or <code>URL</code>.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestoptions">RequestOptions</a></code></td><td>Request options merged over <code>url</code>.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(res: import(<span class="vael-tok-str">&quot;node:http&quot;</span>).IncomingMessage) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional <code>&quot;response&quot;</code> listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:http&quot;</span>).ClientRequest</code> — Outgoing <code>ClientRequest</code>.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { request } from "node:https";

const req = request({ hostname: "example.com", port: 443, path: "/api", method: "POST" }, (res) => {
  console.log(res.statusCode);
  res.resume();
});
req.end('{"hello":"world"}');
```

```ts
import { request } from "node:https";

const req = request("https://example.com/status", { method: "HEAD" }, (res) => {
  console.log(res.headers);
});
req.end();
```

### get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> get(
  options: <a class="vael-type-link" href="#requestoptions">RequestOptions</a> | <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL,
  callback?: (res: import(<span class="vael-tok-str">&quot;node:http&quot;</span>).IncomingMessage) =&gt; <span class="vael-tok-kw">void</span>,
): import(<span class="vael-tok-str">&quot;node:http&quot;</span>).ClientRequest;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> get(
  url: <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL,
  options: <a class="vael-type-link" href="#requestoptions">RequestOptions</a>,
  callback?: (res: import(<span class="vael-tok-str">&quot;node:http&quot;</span>).IncomingMessage) =&gt; <span class="vael-tok-kw">void</span>,
): import(<span class="vael-tok-str">&quot;node:http&quot;</span>).ClientRequest;</code></pre>

Convenience wrapper around `request()` that forces method `"GET"` and
automatically calls `.end()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>get(options, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestoptions">RequestOptions</a> | <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL</code></td><td>Request options or URL string.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(res: import(<span class="vael-tok-str">&quot;node:http&quot;</span>).IncomingMessage) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional <code>&quot;response&quot;</code> listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:http&quot;</span>).ClientRequest</code> — Outgoing <code>ClientRequest</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>get(url, options, callback?)</code></div><p>Convenience <code>&quot;GET&quot;</code> request to <code>url</code> with explicit <code>options</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL</code></td><td>Target URL string or <code>URL</code>.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestoptions">RequestOptions</a></code></td><td>Request options merged over <code>url</code>.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(res: import(<span class="vael-tok-str">&quot;node:http&quot;</span>).IncomingMessage) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional <code>&quot;response&quot;</code> listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:http&quot;</span>).ClientRequest</code> — Outgoing <code>ClientRequest</code>.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { get } from "node:https";

get("https://example.com/", (res) => {
  console.log(res.statusCode);
  res.resume();
});
```

```ts
import { get } from "node:https";

get("https://example.com/json", { rejectUnauthorized: true }, (res) => {
  res.setEncoding("utf8");
  res.on("data", (chunk) => console.log(chunk));
});
```

## Classes

### Agent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Agent {
  maxSockets: <span class="vael-tok-kw">number</span>;
  maxTotalSockets: <span class="vael-tok-kw">number</span>;
  maxFreeSockets: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> sockets: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>[]&gt;;
  <span class="vael-tok-kw">readonly</span> freeSockets: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>[]&gt;;
  <span class="vael-tok-kw">readonly</span> requests: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, import(<span class="vael-tok-str">&quot;node:http&quot;</span>).ClientRequest[]&gt;;
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#agentoptions">AgentOptions</a>);
  destroy(): <span class="vael-tok-kw">void</span>;
  getName(options?: <a class="vael-type-link" href="#requestoptions">RequestOptions</a>): <span class="vael-tok-kw">string</span>;
}</code></pre>

HTTPS connection-pooling agent managing TLS sockets.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#agentoptions">AgentOptions</a>);</code></pre>

Construct a new HTTPS `Agent`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#agentoptions">AgentOptions</a></code></td><td>Optional pooling and TLS configuration.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Agent, get } from "node:https";

const agent = new Agent({ keepAlive: true, rejectUnauthorized: true });
get("https://example.com/", { agent }, (res) => {
  console.log(res.statusCode);
  res.resume();
});
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxSockets</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum concurrent sockets per host key.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxTotalSockets</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum total concurrent sockets across all hosts.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxFreeSockets</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum idle keep-alive sockets retained per host key.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>sockets</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>[]&gt;</code></td><td>Active sockets keyed by destination string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>freeSockets</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>[]&gt;</code></td><td>Idle keep-alive sockets keyed by destination string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>requests</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, import(<span class="vael-tok-str">&quot;node:http&quot;</span>).ClientRequest[]&gt;</code></td><td>Queued pending requests keyed by destination string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Agent.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>destroy(): <span class="vael-tok-kw">void</span>;</code></pre>

Destroy all sockets currently managed by this agent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Agent } from "node:https";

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
import { Agent } from "node:https";

const agent = new Agent();
console.log(agent.getName({ host: "example.com", port: 443 }));
```

### Server

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Server {
  <span class="vael-tok-kw">readonly</span> listening: <span class="vael-tok-kw">boolean</span>;
  headersTimeout: <span class="vael-tok-kw">number</span>;
  keepAliveTimeout: <span class="vael-tok-kw">number</span>;
  maxHeadersCount: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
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
  setSecureContext(options: import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).SecureContextOptions): <span class="vael-tok-kw">void</span>;
  addContext(hostname: <span class="vael-tok-kw">string</span>, context: import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).SecureContextOptions): <span class="vael-tok-kw">void</span>;
  address(): { address: <span class="vael-tok-kw">string</span>; family: <span class="vael-tok-kw">string</span>; port: <span class="vael-tok-kw">number</span> } | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

HTTPS server accepting TLS connections and dispatching HTTP/1.1 requests.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(requestListener?: <a class="vael-type-link" href="#requestlistener">RequestListener</a>);
<span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#serveroptions">ServerOptions</a>, requestListener?: <a class="vael-type-link" href="#requestlistener">RequestListener</a>);</code></pre>

Construct an HTTPS `Server` with an optional `"request"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>new Server(requestListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>requestListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestlistener">RequestListener</a></code></td><td>Callback invoked for each HTTPS request.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>new Server(options, requestListener?)</code></div><p>Construct an HTTPS <code>Server</code> with TLS <code>options</code> and optional listener.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#serveroptions">ServerOptions</a></code></td><td>TLS certificates and HTTP server configuration.</td></tr><tr><td><code>requestListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestlistener">RequestListener</a></code></td><td>Callback invoked for each HTTPS request.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Server } from "node:https";

const server = new Server((_req, res) => res.end("ok"));
```

```ts
import { Server } from "node:https";

const server = new Server({ key: "...", cert: "..." }, (_req, res) => {
  res.end("secure ok");
});
server.listen(0, "127.0.0.1");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>listening</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> while the server is listening for connections.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>headersTimeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum milliseconds to wait for incoming headers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>keepAliveTimeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Keep-alive timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxHeadersCount</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Maximum number of headers parsed per request.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>requestTimeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Request timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inactivity socket timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Server.listen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>listen(port?: <span class="vael-tok-kw">number</span>, hostname?: <span class="vael-tok-kw">string</span>, listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
listen(port?: <span class="vael-tok-kw">number</span>, listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
listen(
  options: { port?: <span class="vael-tok-kw">number</span>; host?: <span class="vael-tok-kw">string</span>; backlog?: <span class="vael-tok-kw">number</span>; path?: <span class="vael-tok-kw">string</span> },
  listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">this</span>;</code></pre>

Start listening for HTTPS connections on `port`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>listen(port?, hostname?, listeningListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>hostname</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listeningListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>listen(port?, listeningListener?)</code></div><p>Start listening on <code>port</code> with optional listener.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listeningListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>listen(options, listeningListener?)</code></div><p>Start listening using explicit options.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline">{ port?: <span class="vael-tok-kw">number</span>; host?: <span class="vael-tok-kw">string</span>; backlog?: <span class="vael-tok-kw">number</span>; path?: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listeningListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." }, (_req, res) => res.end("ok"));
server.listen(8443, "127.0.0.1", () => console.log("listening"));
```

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." });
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
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." }).listen(0);
server.close(() => console.log("stopped"));
```

#### Server.closeAllConnections

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>closeAllConnections(): <span class="vael-tok-kw">void</span>;</code></pre>

Immediately close all connected sockets.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." }).listen(0);
server.closeAllConnections();
```

#### Server.closeIdleConnections

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>closeIdleConnections(): <span class="vael-tok-kw">void</span>;</code></pre>

Close all idle keep-alive sockets.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." }).listen(0);
server.closeIdleConnections();
```

#### Server.setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setTimeout(msecs?: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set default socket inactivity timeout.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msecs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." });
server.setTimeout(30_000, () => console.log("timeout"));
```

#### Server.setSecureContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setSecureContext(options: import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).SecureContextOptions): <span class="vael-tok-kw">void</span>;</code></pre>

Replace the server's default TLS credentials and options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).SecureContextOptions</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." });
server.setSecureContext({ key: "...", cert: "..." });
```

#### Server.addContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>addContext(hostname: <span class="vael-tok-kw">string</span>, context: import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).SecureContextOptions): <span class="vael-tok-kw">void</span>;</code></pre>

Register an SNI hostname-specific `SecureContextOptions`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>context</code></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).SecureContextOptions</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." });
server.addContext("api.example.com", { key: "...", cert: "..." });
```

#### Server.address

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>address(): { address: <span class="vael-tok-kw">string</span>; family: <span class="vael-tok-kw">string</span>; port: <span class="vael-tok-kw">number</span> } | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return bound local address metadata or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ address: <span class="vael-tok-kw">string</span>; family: <span class="vael-tok-kw">string</span>; port: <span class="vael-tok-kw">number</span> } | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." }).listen(0, "127.0.0.1", () => {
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
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." }).listen(0);
server.unref().ref();
```

#### Server.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Allow the event loop to exit if the server is the only active handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." }).listen(0);
server.unref();
```

#### Server.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." });
server.on("request", (_req, res) => res.end("ok"));
```

#### Server.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." }).listen(0);
server.once("listening", () => console.log("HTTPS ready"));
```

#### Server.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." });
const onErr = (err: Error) => console.error(err);
server.on("error", onErr).off("error", onErr);
```

#### Server.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously emit an event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:https";

const server = createServer({ key: "...", cert: "..." });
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
import { createServer } from "node:https";

{
  await using server = createServer({ key: "...", cert: "..." }).listen(0, "127.0.0.1");
  console.log(server.address());
}
```

## Interfaces

### AbortSignalLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AbortSignalLike {
  <span class="vael-tok-kw">readonly</span> aborted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> reason?: <span class="vael-tok-kw">unknown</span>;
  addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>, options?: { once?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;
  removeEventListener?(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Minimal abort-signal contract accepted by HTTPS request options.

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
import type { AbortSignalLike } from "node:https";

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
import type { AbortSignalLike } from "node:https";

const ac = new AbortController();
const signal: AbortSignalLike = ac.signal;
const onAbort = () => console.log("aborted");
signal.addEventListener("abort", onAbort);
signal.removeEventListener?.("abort", onAbort);
```

### RequestOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RequestOptions {
  protocol?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  host?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  hostname?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  family?: <span class="vael-tok-kw">number</span>;
  port?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  localAddress?: <span class="vael-tok-kw">string</span>;
  method?: <span class="vael-tok-kw">string</span>;
  path?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  headers?: import(<span class="vael-tok-str">&quot;node:http&quot;</span>).OutgoingHttpHeaders;
  auth?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  agent?: <a class="vael-type-link" href="#agent">Agent</a> | <span class="vael-tok-kw">boolean</span>;
  timeout?: <span class="vael-tok-kw">number</span>;
  signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
  ca?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  cert?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  key?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  passphrase?: <span class="vael-tok-kw">string</span>;
  pfx?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  ciphers?: <span class="vael-tok-kw">string</span>;
  rejectUnauthorized?: <span class="vael-tok-kw">boolean</span>;
  servername?: <span class="vael-tok-kw">string</span>;
  minVersion?: import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).SecureVersion;
  maxVersion?: import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).SecureVersion;
  checkServerIdentity?: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).checkServerIdentity;
}</code></pre>

Options accepted by `https.request()`, `https.get()`, and `https.createServer()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>protocol</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>URL protocol scheme (<code>&quot;https:&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>host</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Target host or IP address.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>hostname</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Target hostname (preferred over <code>host</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>family</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>IP address family (<code>4</code> or <code>6</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Target TCP port (default <code>443</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>localAddress</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local interface IP address to bind.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>method</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP method (<code>&quot;GET&quot;</code>, <code>&quot;POST&quot;</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Request path and query string (default <code>&quot;/&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:http&quot;</span>).OutgoingHttpHeaders</code></td><td>Outgoing HTTP headers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>auth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Basic authentication <code>&quot;user:password&quot;</code> string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>agent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#agent">Agent</a> | <span class="vael-tok-kw">boolean</span></code></td><td>Connection-pooling <code>Agent</code>, or <code>false</code> to bypass pooling.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Socket inactivity timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Optional abort signal cancelling the in-flight request.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ca</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Trusted CA certificates (PEM string or bytes).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cert</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Client certificate chain in PEM format.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Client private key in PEM format.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>passphrase</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Passphrase protecting private keys.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>pfx</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>PKCS#12 certificate/key bundle.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ciphers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Cipher suite specification string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>rejectUnauthorized</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Reject invalid server certificates (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>servername</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SNI server name for TLS handshake and verification.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>minVersion</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).SecureVersion</code></td><td>Minimum allowed TLS protocol version.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxVersion</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).SecureVersion</code></td><td>Maximum allowed TLS protocol version.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>checkServerIdentity</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).checkServerIdentity</code></td><td>Custom hostname/certificate verification callback.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### RequestListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RequestListener = (
  req: import(<span class="vael-tok-str">&quot;node:http&quot;</span>).IncomingMessage,
  res: import(<span class="vael-tok-str">&quot;node:http&quot;</span>).ServerResponse,
) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

HTTPS request listener callback signature.

### AgentOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AgentOptions = import(<span class="vael-tok-str">&quot;node:http&quot;</span>).AgentOptions &amp; {
  <span class="vael-tok-cmt">/** Trusted CA certificates (PEM string or bytes). @since 0.0.0-alpha.2 */</span>
  ca?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  <span class="vael-tok-cmt">/** Client certificate chain in PEM format. @since 0.0.0-alpha.2 */</span>
  cert?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  <span class="vael-tok-cmt">/** Client private key in PEM format. @since 0.0.0-alpha.2 */</span>
  key?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  <span class="vael-tok-cmt">/** Passphrase for encrypted private keys or PKCS#12 bundles. @since 0.0.0-alpha.2 */</span>
  passphrase?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** PKCS#12 certificate/key bundle. @since 0.0.0-alpha.2 */</span>
  pfx?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  <span class="vael-tok-cmt">/** Cipher suite specification string. @since 0.0.0-alpha.2 */</span>
  ciphers?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Reject peers whose certificate fails trust verification (default `true`). @since 0.0.0-alpha.2 */</span>
  rejectUnauthorized?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-cmt">/** SNI server name override. @since 0.0.0-alpha.2 */</span>
  servername?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Maximum number of TLS sessions cached by this agent. @since 0.0.0-alpha.2 */</span>
  maxCachedSessions?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-cmt">/** Minimum allowed TLS protocol version. @since 0.0.0-alpha.2 */</span>
  minVersion?: import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).SecureVersion;
  <span class="vael-tok-cmt">/** Maximum allowed TLS protocol version. @since 0.0.0-alpha.2 */</span>
  maxVersion?: import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).SecureVersion;
};</code></pre>

Options accepted by `new https.Agent(options)`.

### ServerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ServerOptions = import(<span class="vael-tok-str">&quot;node:http&quot;</span>).ServerOptions &amp;
  import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).TlsOptions;</code></pre>

Options accepted by `https.createServer()` and `new https.Server()`.

## Constants

### globalAgent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> globalAgent: <a class="vael-type-link" href="#agent">Agent</a>;</code></pre>

Default global HTTPS `Agent` used when no custom `agent` is supplied.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** `Agent` constructor. @since 0.0.0-alpha.2 */</span>
  Agent: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#agent">Agent</a>;
  <span class="vael-tok-cmt">/** `Server` constructor. @since 0.0.0-alpha.2 */</span>
  Server: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#server">Server</a>;
  <span class="vael-tok-cmt">/** Create an HTTPS server. @since 0.0.0-alpha.2 */</span>
  createServer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createserver">createServer</a>;
  <span class="vael-tok-cmt">/** Issue an HTTPS GET request. @since 0.0.0-alpha.2 */</span>
  get: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#get">get</a>;
  <span class="vael-tok-cmt">/** Default global HTTPS `Agent`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> globalAgent: <a class="vael-type-link" href="#agent">Agent</a>;
  <span class="vael-tok-cmt">/** Issue an HTTPS request. @since 0.0.0-alpha.2 */</span>
  request: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#request">request</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing the `node:https` API.
