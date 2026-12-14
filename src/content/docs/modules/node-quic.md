---
title: "node:quic"
description: "Transport-only Phase 1 `node:quic` surface."
---

Transport-only Phase 1 `node:quic` surface.

Implemented on both VaelJS engines over the shared sans-I/O `quinn-proto`
0.11 engine (RFC 9000 QUIC, RFC 9001 TLS 1.3, RFC 9221 datagrams). HTTP/3,
QPACK, qlog, certificate compression, and 0-RTT are intentionally absent and
throw `ERR_NOT_IMPLEMENTED`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:quic"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-quic</code> (implies <code>node-compat</code>, enabled by default on native targets; absent on <code>wasm32</code>)</div>
  <div class="vael-api-note">Transport-only Phase 1 <code>node:quic</code> on both <code>vjs</code> and native zero-Tokio <code>vjs-lite</code> over the shared sans-I/O <code>quinn-proto 0.11.19</code> engine (RFC 9000 QUIC, RFC 9001 TLS 1.3, RFC 9221 datagrams, ALPN, fail-closed <code>rejectUnauthorized</code>, <code>reno</code>/<code>cubic</code>/<code>bbr</code>). HTTP/3, QPACK, qlog, and 0-RTT are excluded and throw <code>ERR_NOT_IMPLEMENTED</code>. Not available on <code>wasm32</code>.</div>
</div>

## Example

Loopback server and client
```js
import { listen, connect } from "node:quic";
import { readTextFileSync } from "vael:fs";

const endpoint = await listen((session) => {
session.on("stream", async (stream) => {
for await (const chunk of stream) await stream.write(chunk);
await stream.end();
});
}, {
address: "127.0.0.1:0",
alpn: "example",
certs: [readTextFileSync("server.pem")],
keys: [readTextFileSync("server.key")],
});

const session = await connect(endpoint.address, {
alpn: "example",
ca: [readTextFileSync("ca.pem")],
servername: "localhost",
});
const stream = await session.createBidirectionalStream();
await stream.write(new TextEncoder().encode("hello"));
await stream.end();
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#connect"><div class="vael-api-toc-name"><code>connect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Creates a client endpoint and starts a session.</div></a>
<a class="vael-api-toc-item" href="#listen"><div class="vael-api-toc-name"><code>listen</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Creates a listening endpoint.</div></a>
<a class="vael-api-toc-item" href="#listendpoints"><div class="vael-api-toc-name"><code>listEndpoints</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Returns live endpoints created by <code>connect()</code> or <code>listen()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#quicerror"><div class="vael-api-toc-name"><code>QuicError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Error carrying a stable Node-style <code>code</code>.</div></a>
<a class="vael-api-toc-item" href="#quicendpoint"><div class="vael-api-toc-name"><code>QuicEndpoint</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">A local UDP binding carrying zero or more QUIC sessions.</div></a>
<a class="vael-api-toc-item" href="#quicsession"><div class="vael-api-toc-name"><code>QuicSession</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">A QUIC connection between a client and a server.</div></a>
<a class="vael-api-toc-item" href="#quicstream"><div class="vael-api-toc-name"><code>QuicStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">One QUIC stream.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#quicerroroptions"><div class="vael-api-toc-name"><code>QuicErrorOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Optional fields accepted by the <code>QuicError</code> constructor.</div></a>
<a class="vael-api-toc-item" href="#endpointoptions"><div class="vael-api-toc-name"><code>EndpointOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Local UDP binding options for an endpoint.</div></a>
<a class="vael-api-toc-item" href="#sessionoptions"><div class="vael-api-toc-name"><code>SessionOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">TLS, ALPN, transport, and application options for a session.</div></a>
<a class="vael-api-toc-item" href="#endpointstats"><div class="vael-api-toc-name"><code>EndpointStats</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Endpoint statistics snapshot.</div></a>
<a class="vael-api-toc-item" href="#sessionstats"><div class="vael-api-toc-name"><code>SessionStats</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Session statistics snapshot.</div></a>
<a class="vael-api-toc-item" href="#streamstats"><div class="vael-api-toc-name"><code>StreamStats</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Stream statistics snapshot.</div></a>
<a class="vael-api-toc-item" href="#createstreamoptions"><div class="vael-api-toc-name"><code>CreateStreamOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Options accepted by QuicSession.openStream.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#congestioncontrol"><div class="vael-api-toc-name"><code>CongestionControl</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Congestion control algorithm name accepted by SessionOptions.cc.</div></a>
<a class="vael-api-toc-item" href="#streamdirection"><div class="vael-api-toc-name"><code>StreamDirection</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Stream directionality.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#constants-1"><div class="vael-api-toc-name"><code>constants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Frozen QUIC constants.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Default export of <code>node:quic</code>.</div></a>
</div></div>
</div>

## Functions

### connect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connect(address: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sessionoptions">SessionOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicsession">QuicSession</a>&gt;;</code></pre>

Creates a client endpoint and starts a session.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>address</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sessionoptions">SessionOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicsession">QuicSession</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

### listen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listen(
  onsession: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicendpoint">QuicEndpoint</a>, session: <a class="vael-type-link" href="#quicsession">QuicSession</a>) =&gt; <span class="vael-tok-kw">void</span>,
  options?: <a class="vael-type-link" href="#sessionoptions">SessionOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicendpoint">QuicEndpoint</a>&gt;;</code></pre>

Creates a listening endpoint.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>onsession</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicendpoint">QuicEndpoint</a>, session: <a class="vael-type-link" href="#quicsession">QuicSession</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sessionoptions">SessionOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicendpoint">QuicEndpoint</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

### listEndpoints

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listEndpoints(): <a class="vael-type-link" href="#quicendpoint">QuicEndpoint</a>[];</code></pre>

Returns live endpoints created by `connect()` or `listen()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#quicendpoint">QuicEndpoint</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

## Classes

### QuicError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> QuicError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">constructor</span>(message?: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#quicerroroptions">QuicErrorOptions</a>);
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> errno: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> errorCode: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> remote: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Error carrying a stable Node-style `code`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(message?: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#quicerroroptions">QuicErrorOptions</a>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#quicerroroptions">QuicErrorOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

Constructing a QUIC error
```ts
const error = new QuicError("stream reset", {
code: "ERR_QUIC_STREAM_RESET",
errorCode: 7,
remote: true,
});
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Stable <code>ERR_QUIC_*</code> code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>errno</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Alias of code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>errorCode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>QUIC transport or TLS alert code, when known.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>remote</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the close originated with the peer.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

### QuicEndpoint

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> QuicEndpoint <span class="vael-tok-kw">extends</span> EventEmitter {
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#endpointoptions">EndpointOptions</a>);
  <span class="vael-tok-kw">readonly</span> address: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> closing: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> destroyed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> busy: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> stats: <a class="vael-type-link" href="#endpointstats">EndpointStats</a>;
  listen(onsession: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicendpoint">QuicEndpoint</a>, session: <a class="vael-type-link" href="#quicsession">QuicSession</a>) =&gt; <span class="vael-tok-kw">void</span>, options?: <a class="vael-type-link" href="#sessionoptions">SessionOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">this</span>&gt;;
  connect(address: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sessionoptions">SessionOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicsession">QuicSession</a>&gt;;
  refreshStats(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#endpointstats">EndpointStats</a>&gt;;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  destroy(): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

A local UDP binding carrying zero or more QUIC sessions.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#endpointoptions">EndpointOptions</a>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#endpointoptions">EndpointOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>address</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Bound <code>host:port</code> once listening/connecting, else <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>closing</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>destroyed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>busy</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>stats</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#endpointstats">EndpointStats</a></code></td><td>Last cached endpoint statistics (call refreshStats).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### QuicEndpoint.listen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>listen(onsession: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicendpoint">QuicEndpoint</a>, session: <a class="vael-type-link" href="#quicsession">QuicSession</a>) =&gt; <span class="vael-tok-kw">void</span>, options?: <a class="vael-type-link" href="#sessionoptions">SessionOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">this</span>&gt;;</code></pre>

Binds the endpoint and starts accepting sessions.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>onsession</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicendpoint">QuicEndpoint</a>, session: <a class="vael-type-link" href="#quicsession">QuicSession</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sessionoptions">SessionOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">this</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicEndpoint.connect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>connect(address: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#sessionoptions">SessionOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicsession">QuicSession</a>&gt;;</code></pre>

Starts a client session on this endpoint.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>address</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sessionoptions">SessionOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicsession">QuicSession</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicEndpoint.refreshStats

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>refreshStats(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#endpointstats">EndpointStats</a>&gt;;</code></pre>

Refreshes and returns endpoint statistics.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#endpointstats">EndpointStats</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicEndpoint.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Keeps the process alive while operations are pending.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicEndpoint.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Allows the process to exit while operations are pending.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicEndpoint.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Stops accepting sessions and destroys remaining state.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicEndpoint.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>destroy(): <span class="vael-tok-kw">void</span>;</code></pre>

Destroys the endpoint immediately.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicEndpoint.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

### QuicSession

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> QuicSession <span class="vael-tok-kw">extends</span> EventEmitter {
  <span class="vael-tok-kw">readonly</span> id: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> opened: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">this</span>&gt;;
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> closing: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> destroyed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> protocol: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> hostname: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> servername: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> remote: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> path: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;{ local: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>; remote: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> }&gt;;
  <span class="vael-tok-kw">readonly</span> stats: <a class="vael-type-link" href="#sessionstats">SessionStats</a>;
  openStream(options?: <a class="vael-type-link" href="#createstreamoptions">CreateStreamOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicstream">QuicStream</a>&gt;;
  createBidirectionalStream(options?: <a class="vael-type-link" href="#createstreamoptions">CreateStreamOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicstream">QuicStream</a>&gt;;
  createUnidirectionalStream(options?: <a class="vael-type-link" href="#createstreamoptions">CreateStreamOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicstream">QuicStream</a>&gt;;
  sendDatagram(data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  refreshStats(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sessionstats">SessionStats</a>&gt;;
  close(code?: <span class="vael-tok-kw">number</span>, reason?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  destroy(error?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;
  sendHeaders(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">never</span>;
  sendInformationalHeaders(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">never</span>;
  sendTrailers(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">never</span>;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  on(event: <span class="vael-tok-str">&quot;connect&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicsession">QuicSession</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;stream&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicsession">QuicSession</a>, stream: <a class="vael-type-link" href="#quicstream">QuicStream</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;datagram&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicsession">QuicSession</a>, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;close&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicsession">QuicSession</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicsession">QuicSession</a>, error: <a class="vael-type-link" href="#quicerror">QuicError</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
}</code></pre>

A QUIC connection between a client and a server.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>id</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Numeric session identifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>opened</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">this</span>&gt;</code></td><td>Resolves when the TLS handshake completes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>closing</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>destroyed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>protocol</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Negotiated ALPN, once known.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>hostname</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>SNI hostname.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>servername</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Alias of hostname.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>remote</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Peer address string, when known.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;{ local: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>; remote: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> }&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>stats</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sessionstats">SessionStats</a></code></td><td>Last cached session statistics (call refreshStats).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### QuicSession.openStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>openStream(options?: <a class="vael-type-link" href="#createstreamoptions">CreateStreamOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicstream">QuicStream</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#createstreamoptions">CreateStreamOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicstream">QuicStream</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicSession.createBidirectionalStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>createBidirectionalStream(options?: <a class="vael-type-link" href="#createstreamoptions">CreateStreamOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicstream">QuicStream</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#createstreamoptions">CreateStreamOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicstream">QuicStream</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicSession.createUnidirectionalStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>createUnidirectionalStream(options?: <a class="vael-type-link" href="#createstreamoptions">CreateStreamOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicstream">QuicStream</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#createstreamoptions">CreateStreamOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#quicstream">QuicStream</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicSession.sendDatagram

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>sendDatagram(data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Sends an unreliable RFC 9221 datagram.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicSession.refreshStats

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>refreshStats(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sessionstats">SessionStats</a>&gt;;</code></pre>

Refreshes and returns session statistics.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#sessionstats">SessionStats</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicSession.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>close(code?: <span class="vael-tok-kw">number</span>, reason?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Closes the session gracefully. Resolves once the close frame is queued.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicSession.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>destroy(error?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Destroys the session immediately.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicSession.sendHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>sendHeaders(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">never</span>;</code></pre>

Phase 2: HTTP/3 request headers (throws `ERR_NOT_IMPLEMENTED`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicSession.sendInformationalHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>sendInformationalHeaders(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">never</span>;</code></pre>

Phase 2: HTTP/3 informational headers (throws `ERR_NOT_IMPLEMENTED`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicSession.sendTrailers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>sendTrailers(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">never</span>;</code></pre>

Phase 2: HTTP/3 trailers (throws `ERR_NOT_IMPLEMENTED`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicSession.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicSession.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicSession.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicSession.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>on(event: <span class="vael-tok-str">&quot;connect&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicsession">QuicSession</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;stream&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicsession">QuicSession</a>, stream: <a class="vael-type-link" href="#quicstream">QuicStream</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;datagram&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicsession">QuicSession</a>, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;close&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicsession">QuicSession</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicsession">QuicSession</a>, error: <a class="vael-type-link" href="#quicerror">QuicError</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;connect&quot;</span> | <span class="vael-tok-str">&quot;stream&quot;</span> | <span class="vael-tok-str">&quot;datagram&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicsession">QuicSession</a>) =&gt; <span class="vael-tok-kw">void</span> | (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicsession">QuicSession</a>, stream: <a class="vael-type-link" href="#quicstream">QuicStream</a>) =&gt; <span class="vael-tok-kw">void</span> | (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicsession">QuicSession</a>, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span> | (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicsession">QuicSession</a>, error: <a class="vael-type-link" href="#quicerror">QuicError</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
const quic = await import("node:quic");
```

```ts
const quic = await import("node:quic");
```

```ts
const quic = await import("node:quic");
```

```ts
const quic = await import("node:quic");
```

```ts
const quic = await import("node:quic");
```

### QuicStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> QuicStream <span class="vael-tok-kw">extends</span> EventEmitter {
  <span class="vael-tok-kw">readonly</span> id: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> direction: <a class="vael-type-link" href="#streamdirection">StreamDirection</a>;
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> destroyed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> readable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> stats: <a class="vael-type-link" href="#streamstats">StreamStats</a>;
  write(data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  end(data?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  read(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;
  reset(code?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  stopSending(code?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  close(): <span class="vael-tok-kw">void</span>;
  destroy(): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncIterator](): AsyncIterator&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  [Symbol.asyncDispose](): <span class="vael-tok-kw">void</span>;
  on(event: <span class="vael-tok-str">&quot;data&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>, chunk: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;readable&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;end&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;drain&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;finish&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;close&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>, error: <a class="vael-type-link" href="#quicerror">QuicError</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
}</code></pre>

One QUIC stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>id</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>direction</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streamdirection">StreamDirection</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>destroyed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>readable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>writable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>stats</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streamstats">StreamStats</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### QuicStream.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>write(data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Writes bytes. Resolves `false` when the send backlog is above the high-water mark.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicStream.end

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>end(data?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Finishes the local send side, optionally writing a final chunk first.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicStream.read

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>read(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Reads one chunk, or `null` at end of stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicStream.reset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>reset(code?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Aborts the local send side with an application error code.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicStream.stopSending

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>stopSending(code?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Asks the peer to stop sending with an application error code.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicStream.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicStream.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>destroy(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicStream.[Symbol.asyncIterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>[Symbol.asyncIterator](): AsyncIterator&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">AsyncIterator&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicStream.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const quic = await import("node:quic");
```

#### QuicStream.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>on(event: <span class="vael-tok-str">&quot;data&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>, chunk: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;readable&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;end&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;drain&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;finish&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;close&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>, error: <a class="vael-type-link" href="#quicerror">QuicError</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;data&quot;</span> | <span class="vael-tok-str">&quot;readable&quot;</span> | <span class="vael-tok-str">&quot;end&quot;</span> | <span class="vael-tok-str">&quot;drain&quot;</span> | <span class="vael-tok-str">&quot;finish&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>, chunk: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span> | (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>) =&gt; <span class="vael-tok-kw">void</span> | (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#quicstream">QuicStream</a>, error: <a class="vael-type-link" href="#quicerror">QuicError</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
const quic = await import("node:quic");
```

```ts
const quic = await import("node:quic");
```

```ts
const quic = await import("node:quic");
```

```ts
const quic = await import("node:quic");
```

```ts
const quic = await import("node:quic");
```

```ts
const quic = await import("node:quic");
```

```ts
const quic = await import("node:quic");
```

## Interfaces

### QuicErrorOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> QuicErrorOptions {
  code?: <span class="vael-tok-kw">string</span>;
  errorCode?: <span class="vael-tok-kw">number</span>;
  remote?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Optional fields accepted by the `QuicError` constructor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Stable <code>ERR_QUIC_*</code> code; defaults to <code>&quot;ERR_QUIC&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>errorCode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>QUIC transport or TLS alert code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>remote</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the close originated with the peer.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

### EndpointOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> EndpointOptions {
  address?: <span class="vael-tok-kw">string</span>;
  endpoint?: <a class="vael-type-link" href="#quicendpoint">QuicEndpoint</a> | <a class="vael-type-link" href="#endpointoptions">EndpointOptions</a>;
}</code></pre>

Local UDP binding options for an endpoint.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>address</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local bind address, for example <code>&quot;127.0.0.1:0&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>endpoint</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#quicendpoint">QuicEndpoint</a> | <a class="vael-type-link" href="#endpointoptions">EndpointOptions</a></code></td><td>Reuse an existing endpoint (accepted by <code>connect()</code>/<code>listen()</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

### SessionOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SessionOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#endpointoptions">EndpointOptions</a> {
  alpn?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  certs?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>)[];
  keys?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>)[];
  ca?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>)[];
  servername?: <span class="vael-tok-kw">string</span>;
  rejectUnauthorized?: <span class="vael-tok-kw">boolean</span>;
  cc?: <a class="vael-type-link" href="#congestioncontrol">CongestionControl</a>;
  maxIdleTimeout?: <span class="vael-tok-kw">number</span>;
  maxStreamsBidi?: <span class="vael-tok-kw">number</span>;
  maxStreamsUni?: <span class="vael-tok-kw">number</span>;
  handshakeTimeout?: <span class="vael-tok-kw">number</span>;
  qlog?: <span class="vael-tok-kw">boolean</span>;
  enableEarlyData?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

TLS, ALPN, transport, and application options for a session.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>alpn</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>ALPN identifier or ordered preference list.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>certs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>)[]</code></td><td>Server certificate chain (PEM text or bytes).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>keys</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>)[]</code></td><td>Server private key (PEM text or bytes).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>ca</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>)[]</code></td><td>Client trust anchors (PEM text or bytes).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>servername</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SNI / expected certificate hostname.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>rejectUnauthorized</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Verify the peer certificate. Default <code>true</code> (fail closed).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>cc</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#congestioncontrol">CongestionControl</a></code></td><td>Congestion control algorithm. Default <code>&quot;cubic&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>maxIdleTimeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Idle timeout in milliseconds. Default <code>30000</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>maxStreamsBidi</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum concurrent peer-initiated bidirectional streams.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>maxStreamsUni</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum concurrent peer-initiated unidirectional streams.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>handshakeTimeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Handshake timeout in milliseconds. Default <code>10000</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>qlog</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Phase 2: HTTP/3 qlog output (throws <code>ERR_NOT_IMPLEMENTED</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>enableEarlyData</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Phase 2: 0-RTT early data (throws <code>ERR_NOT_IMPLEMENTED</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

### EndpointStats

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> EndpointStats {
  <span class="vael-tok-kw">readonly</span> bytesSent: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> bytesReceived: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> packetsSent: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> packetsReceived: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> clientSessions: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> serverSessions: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> activeSessions: <span class="vael-tok-kw">bigint</span>;
}</code></pre>

Endpoint statistics snapshot.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bytesSent</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>bytesReceived</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>packetsSent</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>packetsReceived</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>clientSessions</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>serverSessions</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>activeSessions</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

### SessionStats

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SessionStats {
  <span class="vael-tok-kw">readonly</span> bytesSent: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> bytesReceived: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> packetsSent: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> packetsReceived: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> lostPackets: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> rtt: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> minRtt: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> cwnd: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> bidiInStreamCount: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> bidiOutStreamCount: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> uniInStreamCount: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> uniOutStreamCount: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> openStreams: <span class="vael-tok-kw">bigint</span>;
}</code></pre>

Session statistics snapshot.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bytesSent</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>bytesReceived</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>packetsSent</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>packetsReceived</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>lostPackets</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>rtt</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>minRtt</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>cwnd</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>bidiInStreamCount</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>bidiOutStreamCount</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>uniInStreamCount</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>uniOutStreamCount</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>openStreams</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

### StreamStats

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StreamStats {
  <span class="vael-tok-kw">readonly</span> bytesRead: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> bytesWritten: <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> buffered: <span class="vael-tok-kw">bigint</span>;
}</code></pre>

Stream statistics snapshot.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bytesRead</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>bytesWritten</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>buffered</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

### CreateStreamOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CreateStreamOptions {
  direction?: <a class="vael-type-link" href="#streamdirection">StreamDirection</a>;
  body?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>;
}</code></pre>

Options accepted by QuicSession.openStream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>direction</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streamdirection">StreamDirection</a></code></td><td>Directionality. Default <code>&quot;bidi&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>body</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>Initial body to write and finish.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

## Type Aliases

### CongestionControl

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CongestionControl = <span class="vael-tok-str">&quot;reno&quot;</span> | <span class="vael-tok-str">&quot;cubic&quot;</span> | <span class="vael-tok-str">&quot;bbr&quot;</span>;</code></pre>

Congestion control algorithm name accepted by SessionOptions.cc.

### StreamDirection

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> StreamDirection = <span class="vael-tok-str">&quot;bidi&quot;</span> | <span class="vael-tok-str">&quot;uni&quot;</span>;</code></pre>

Stream directionality.

## Constants

### constants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> constants: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;{
  cc: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;{
    RENO: <span class="vael-tok-str">&quot;reno&quot;</span>;
    CUBIC: <span class="vael-tok-str">&quot;cubic&quot;</span>;
    BBR: <span class="vael-tok-str">&quot;bbr&quot;</span>;
  }&gt;;
  DEFAULT_CIPHERS: <span class="vael-tok-kw">string</span>;
  DEFAULT_GROUPS: <span class="vael-tok-kw">string</span>;
}&gt;;</code></pre>

Frozen QUIC constants.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> quic: {
  connect: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#connect">connect</a>;
  listen: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#listen">listen</a>;
  listEndpoints: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#listendpoints">listEndpoints</a>;
  QuicEndpoint: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#quicendpoint">QuicEndpoint</a>;
  QuicSession: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#quicsession">QuicSession</a>;
  QuicStream: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#quicstream">QuicStream</a>;
  QuicError: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#quicerror">QuicError</a>;
  constants: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#constants-1">constants</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> quic;</code></pre>

Default export of `node:quic`.
