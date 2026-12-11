---
title: "node:http2"
description: "Node-compatible HTTP/2 client APIs (`node:http2`)."
---

Node-compatible HTTP/2 client APIs (`node:http2`).

Available in `vjs` only (not available in `vjs-lite`). Requires the
`node-http2` Cargo feature, which implies `node-compat` and is enabled by
default; a `--no-default-features --features node-compat` build omits
`node:http2`, so select `node-http2` explicitly to include it. The Phase 1
surface is a pure-Rust `h2` client over h2c or TLS. TLS sessions advertise
only `h2` and reject a peer that negotiates no ALPN. Server constructors are
present but fail closed with `ERR_NOT_IMPLEMENTED`.

Several Node capabilities are deliberately absent or narrower in Phase 1:
`session.settings()` only queries the settings supplied to `connect()`,
`session.goaway()` and extended CONNECT are unsupported, server request
handling is not implemented, successful PING callbacks receive no echoed
payload, and received GOAWAY events expose no last-stream ID or debug data.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:http2"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-http2</code> (enabled by default in <code>vjs</code>; absent in <code>vjs-lite</code>; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">HTTP/2 client only on <code>vjs</code>; <code>createServer</code> / <code>createSecureServer</code> are not implemented. Not available on <code>vjs-lite</code> or <code>wasm32</code>.</div>
</div>

## Example

```ts
import { connect } from "node:http2";

const session = connect("https://example.test");
session.on("error", (error) => console.error(error));
session.on("goaway", (code) => {
  console.error("HTTP/2 GOAWAY", code);
  session.destroy();
});

const stream = session.request(
  { ":method": "GET", ":path": "/" },
  { endStream: true },
);
stream.on("response", (headers) => console.log(headers[":status"]));
stream.on("data", (chunk) => console.log(chunk.byteLength));
stream.on("end", () => session.close());
stream.on("error", (error) => {
  console.error(error);
  session.destroy();
});
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#getdefaultsettings"><div class="vael-api-toc-name"><code>getDefaultSettings</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Default HTTP/2 settings.</div></a>
<a class="vael-api-toc-item" href="#getpackedsettings"><div class="vael-api-toc-name"><code>getPackedSettings</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Pack settings into the 6-byte-per-setting wire format.</div></a>
<a class="vael-api-toc-item" href="#getunpackedsettings"><div class="vael-api-toc-name"><code>getUnpackedSettings</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Decode the 6-byte-per-setting wire format. Rejects shared-memory input and more than 4096 bytes.</div></a>
<a class="vael-api-toc-item" href="#createserver"><div class="vael-api-toc-name"><code>createServer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Create an h2c server shell. <code>listen()</code> fails closed in Phase 1.</div></a>
<a class="vael-api-toc-item" href="#createsecureserver"><div class="vael-api-toc-name"><code>createSecureServer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Create an h2 TLS server shell. <code>listen()</code> fails closed in Phase 1.</div></a>
<a class="vael-api-toc-item" href="#performserverhandshake"><div class="vael-api-toc-name"><code>performServerHandshake</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Server-side handshake helper.</div></a>
<a class="vael-api-toc-item" href="#connect"><div class="vael-api-toc-name"><code>connect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Create an HTTP/2 client session.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#http2session"><div class="vael-api-toc-name"><code>Http2Session</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Base HTTP/2 session.</div></a>
<a class="vael-api-toc-item" href="#clienthttp2session"><div class="vael-api-toc-name"><code>ClientHttp2Session</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Client-side HTTP/2 session returned by <code>connect()</code>.</div></a>
<a class="vael-api-toc-item" href="#serverhttp2session"><div class="vael-api-toc-name"><code>ServerHttp2Session</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Server-side HTTP/2 session. At runtime this is the same constructor as Http2Session; the distinct declaration exists for Node API parity.</div></a>
<a class="vael-api-toc-item" href="#http2stream"><div class="vael-api-toc-name"><code>Http2Stream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">HTTP/2 stream. Extends the <code>node:stream</code> <code>Duplex</code> surface at runtime.</div></a>
<a class="vael-api-toc-item" href="#clienthttp2stream"><div class="vael-api-toc-name"><code>ClientHttp2Stream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Client-side HTTP/2 request/response stream.</div></a>
<a class="vael-api-toc-item" href="#serverhttp2stream"><div class="vael-api-toc-name"><code>ServerHttp2Stream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Server-side HTTP/2 stream. Runtime alias of Http2Stream.</div></a>
<a class="vael-api-toc-item" href="#http2server"><div class="vael-api-toc-name"><code>Http2Server</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc"><code>createServer()</code> result. <code>listen()</code> fails closed in Phase 1.</div></a>
<a class="vael-api-toc-item" href="#http2secureserver"><div class="vael-api-toc-name"><code>Http2SecureServer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc"><code>createSecureServer()</code> result. <code>listen()</code> fails closed in Phase 1.</div></a>
<a class="vael-api-toc-item" href="#http2serverrequest"><div class="vael-api-toc-name"><code>Http2ServerRequest</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Incoming HTTP/2 server request shell. Phase 1 cannot produce instances because server listening is not implemented.</div></a>
<a class="vael-api-toc-item" href="#http2serverresponse"><div class="vael-api-toc-name"><code>Http2ServerResponse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Outgoing HTTP/2 server response shell. Only the inherited <code>Writable</code> surface exists in Phase 1: <code>statusCode</code>, <code>writeHead</code>, and other help...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#settings"><div class="vael-api-toc-name"><code>Settings</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Settings accepted by <code>connect()</code> and the pack/unpack helpers. Phase 1 applies settings at connection time only. For <code>connect()</code>, local in...</div></a>
<a class="vael-api-toc-item" href="#defaultsettings"><div class="vael-api-toc-name"><code>DefaultSettings</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Default settings returned by <code>getDefaultSettings()</code>.</div></a>
<a class="vael-api-toc-item" href="#clientsessionoptions"><div class="vael-api-toc-name"><code>ClientSessionOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>connect()</code>. TLS options accept PEM strings or byte buffers; buffers are normalized to PEM before the native client i...</div></a>
<a class="vael-api-toc-item" href="#clientsessionrequestoptions"><div class="vael-api-toc-name"><code>ClientSessionRequestOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>session.request()</code>.</div></a>
<a class="vael-api-toc-item" href="#http2sessionsocket"><div class="vael-api-toc-name"><code>Http2SessionSocket</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Subset of the TCP/TLS socket exposed by an HTTP/2 session. <code>null</code> until the connection completes.</div></a>
<a class="vael-api-toc-item" href="#http2stream-1"><div class="vael-api-toc-name"><code>Http2Stream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">The <code>node:stream</code> <code>Duplex</code> surface exposed by an HTTP/2 stream.</div></a>
<a class="vael-api-toc-item" href="#http2server-1"><div class="vael-api-toc-name"><code>Http2Server</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">The <code>node:net</code> <code>Server</code> surface exposed by the h2c server shell.</div></a>
<a class="vael-api-toc-item" href="#http2secureserver-1"><div class="vael-api-toc-name"><code>Http2SecureServer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">The <code>node:tls</code> <code>Server</code> surface exposed by the TLS server shell.</div></a>
<a class="vael-api-toc-item" href="#http2serverrequest-1"><div class="vael-api-toc-name"><code>Http2ServerRequest</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">The <code>node:stream</code> <code>Readable</code> surface of a server request shell.</div></a>
<a class="vael-api-toc-item" href="#http2serverresponse-1"><div class="vael-api-toc-name"><code>Http2ServerResponse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">The <code>node:stream</code> <code>Writable</code> surface of the server response shell.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#outgoinghttpheader"><div class="vael-api-toc-name"><code>OutgoingHttpHeader</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Header values accepted by <code>session.request()</code>.</div></a>
<a class="vael-api-toc-item" href="#outgoinghttpheaders"><div class="vael-api-toc-name"><code>OutgoingHttpHeaders</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Outgoing HTTP/2 request header dictionary, including pseudo-headers. Assign ordinary header names to sensitiveHeaders to prevent dynamic...</div></a>
<a class="vael-api-toc-item" href="#incominghttpheaders"><div class="vael-api-toc-name"><code>IncomingHttpHeaders</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Parsed incoming HTTP/2 header map. <code>:status</code> is numeric.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sensitiveheaders"><div class="vael-api-toc-name"><code>sensitiveHeaders</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Symbol used to mark outgoing request headers as sensitive. Values marked with it are encoded as never-indexed by HPACK.</div></a>
<a class="vael-api-toc-item" href="#constants-1"><div class="vael-api-toc-name"><code>constants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">The 240 <code>http2.constants</code> values provided by this runtime (<code>HTTP2_HEADER_*</code>, <code>HTTP2_METHOD_*</code>, <code>HTTP_STATUS_*</code>, <code>NGHTTP2_*</code>, and numeric...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:http2</code> API.</div></a>
</div></div>
</div>

## Functions

### getDefaultSettings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getDefaultSettings(): <a class="vael-type-link" href="#defaultsettings">DefaultSettings</a>;</code></pre>

Default HTTP/2 settings.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#defaultsettings">DefaultSettings</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.log(getDefaultSettings().initialWindowSize);
```

### getPackedSettings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getPackedSettings(settings?: <a class="vael-type-link" href="#settings">Settings</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Pack settings into the 6-byte-per-setting wire format.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>settings</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#settings">Settings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — <code>ERR_HTTP2_INVALID_SETTING_VALUE</code> for out-of-range input.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
const packed = getPackedSettings({ maxConcurrentStreams: 100 });
```

### getUnpackedSettings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getUnpackedSettings(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#settings">Settings</a>;</code></pre>

Decode the 6-byte-per-setting wire format. Rejects shared-memory input and
more than 4096 bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#settings">Settings</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — <code>ERR_HTTP2_INVALID_PACKED_SETTINGS_LENGTH</code> for a bad length.<br><br><code>ERR_HTTP2_INVALID_SETTING_VALUE</code> for a bad known value.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.log(getUnpackedSettings(getPackedSettings({ enablePush: false })));
```

### createServer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createServer(requestListener?: (request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#http2server">Http2Server</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createServer(options?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;, requestListener?: (request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#http2server">Http2Server</a>;</code></pre>

Create an h2c server shell. `listen()` fails closed in Phase 1.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>createServer(requestListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>requestListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#http2server">Http2Server</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>createServer(options?, requestListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>requestListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#http2server">Http2Server</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const server = createServer((request, response) => response.end("ok"));
```

### createSecureServer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createSecureServer(options?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;, requestListener?: (request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#http2secureserver">Http2SecureServer</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createSecureServer(requestListener: (request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#http2secureserver">Http2SecureServer</a>;</code></pre>

Create an h2 TLS server shell. `listen()` fails closed in Phase 1.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>createSecureServer(options?, requestListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>requestListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#http2secureserver">Http2SecureServer</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>createSecureServer(requestListener)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>requestListener</code></td><td><code class="vael-type-inline">(request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#http2secureserver">Http2SecureServer</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const server = createSecureServer({ cert, key });
```

### performServerHandshake

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> performServerHandshake(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">never</span>;</code></pre>

Server-side handshake helper.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — <code>ERR_NOT_IMPLEMENTED</code> in Phase 1.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
// Throws in the Phase 1 client-only build.
performServerHandshake();
```

### connect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connect(authority: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#clientsessionoptions">ClientSessionOptions</a>, listener?: (session: <a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a>, socket: <a class="vael-type-link" href="#http2sessionsocket">Http2SessionSocket</a>) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connect(authority: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, listener: (session: <a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a>, socket: <a class="vael-type-link" href="#http2sessionsocket">Http2SessionSocket</a>) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a>;</code></pre>

Create an HTTP/2 client session.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>connect(authority, options?, listener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>authority</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#clientsessionoptions">ClientSessionOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(session: <a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a>, socket: <a class="vael-type-link" href="#http2sessionsocket">Http2SessionSocket</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>connect(authority, listener)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>authority</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(session: <a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a>, socket: <a class="vael-type-link" href="#http2sessionsocket">Http2SessionSocket</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const session = connect("https://example.test");
```
Argument errors can throw synchronously; connection and protocol failures
are delivered asynchronously through the session's `error` event. A
`listener` runs once on `connect` with the session and its socket.

## Classes

### Http2Session

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Http2Session {
  <span class="vael-tok-kw">readonly</span> destroyed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> connecting: <span class="vael-tok-kw">boolean</span>;
  timeout: <span class="vael-tok-kw">number</span>;
  on(event: <span class="vael-tok-str">&quot;goaway&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span>, lastStreamID: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, opaqueData: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  emit(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
  setTimeout(msecs: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
}</code></pre>

Base HTTP/2 session.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>destroyed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the session has been closed or destroyed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the session has emitted <code>close</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>connecting</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the session is still connecting.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>timeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Current inactivity timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Http2Session.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>on(event: <span class="vael-tok-str">&quot;goaway&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span>, lastStreamID: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, opaqueData: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register an event listener. For `goaway`, the last stream ID and opaque
data are unavailable in Phase 1 and are passed as `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;goaway&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(code: <span class="vael-tok-kw">number</span>, lastStreamID: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, opaqueData: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.on("goaway", (code, lastStreamID) => console.log(code, lastStreamID));
session.on("error", (error) => console.error(error));
```

#### Http2Session.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>once(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-shot event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.once("close", () => console.log("closed"));
```

#### Http2Session.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>emit(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Emit an event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.emit("timeout");
```

#### Http2Session.setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>setTimeout(msecs: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the inactivity timeout. The timer restarts whenever the session makes
or observes progress, and emits `timeout` once when the session is idle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msecs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.setTimeout(1000, () => console.log("idle"));
```

#### Http2Session.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Keep the event loop alive.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.ref();
```

#### Http2Session.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Allow the event loop to exit while the session remains open.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.unref();
```

### ClientHttp2Session

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ClientHttp2Session <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#http2session">Http2Session</a> {
  <span class="vael-tok-kw">readonly</span> alpnProtocol: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span>;
  <span class="vael-tok-kw">readonly</span> encrypted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> protocol: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> socket: <a class="vael-type-link" href="#http2sessionsocket">Http2SessionSocket</a> | <span class="vael-tok-kw">null</span>;
  request(headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>, options?: <a class="vael-type-link" href="#clientsessionrequestoptions">ClientSessionRequestOptions</a>): <a class="vael-type-link" href="#clienthttp2stream">ClientHttp2Stream</a>;
  settings(callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings: <a class="vael-type-link" href="#settings">Settings</a>, duration: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  settings(settings?: <a class="vael-type-link" href="#settings">Settings</a>, callback?: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings: <a class="vael-type-link" href="#settings">Settings</a>, duration: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  ping(callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration: <span class="vael-tok-kw">number</span>, payload: <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  ping(payload: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration: <span class="vael-tok-kw">number</span>, payload: <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  goaway(code?: <span class="vael-tok-kw">number</span>, lastStreamID?: <span class="vael-tok-kw">number</span>, opaqueData?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">never</span>;
  close(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  destroy(callback: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Client-side HTTP/2 session returned by `connect()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>alpnProtocol</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span></code></td><td>Negotiated ALPN protocol (<code>&quot;h2&quot;</code> or <code>false</code> for h2c).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>encrypted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the transport is encrypted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>protocol</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Negotiated TLS version, when encrypted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>socket</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#http2sessionsocket">Http2SessionSocket</a> | <span class="vael-tok-kw">null</span></code></td><td>Socket facade, <code>null</code> until the connection completes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ClientHttp2Session.request

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>request(headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>, options?: <a class="vael-type-link" href="#clientsessionrequestoptions">ClientSessionRequestOptions</a>): <a class="vael-type-link" href="#clienthttp2stream">ClientHttp2Stream</a>;</code></pre>

Create a request stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#clientsessionrequestoptions">ClientSessionRequestOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#clienthttp2stream">ClientHttp2Stream</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — <code>ERR_HTTP2_INVALID_SESSION</code> when the session is gone.<br><br><code>ERR_HTTP2_HEADER_LIST_SIZE</code> when the header list exceeds 64 KiB, and <code>ERR_NOT_IMPLEMENTED</code> for the <code>:protocol</code> pseudo-header.</li><li><code>TypeError</code> — <code>ERR_INVALID_HTTP_TOKEN</code>, <code>ERR_INVALID_CHAR</code>, <code>ERR_HTTP2_INVALID_HEADER_VALUE</code>, <code>ERR_HTTP2_INVALID_PSEUDOHEADER</code>, <code>ERR_HTTP2_INVALID_CONNECTION_HEADERS</code>, <code>ERR_HTTP2_HEADER_SINGLE_VALUE</code>, or <code>ERR_INVALID_ARG_TYPE</code> for request headers that cannot be represented on the wire.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
const stream = session.request({ ":method": "GET", ":path": "/" });
stream.end();
```

#### ClientHttp2Session.settings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>settings(callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings: <a class="vael-type-link" href="#settings">Settings</a>, duration: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
settings(settings?: <a class="vael-type-link" href="#settings">Settings</a>, callback?: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings: <a class="vael-type-link" href="#settings">Settings</a>, duration: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Query the local settings supplied to `connect()`. Phase 1 cannot send a
subsequent SETTINGS frame, so a non-empty update is rejected instead of
emitting a fabricated acknowledgement. The callback receives the supplied
settings and a duration of `0`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>settings(callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings: <a class="vael-type-link" href="#settings">Settings</a>, duration: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>settings(settings?, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>settings</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#settings">Settings</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings: <a class="vael-type-link" href="#settings">Settings</a>, duration: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — <code>ERR_NOT_IMPLEMENTED</code> for a non-empty update without a callback; delivered to the callback when one is supplied.<br><br><code>ERR_HTTP2_INVALID_SESSION</code> when the session is destroyed; delivered to the callback when one is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.settings((_error, settings) => console.log(settings));
```

#### ClientHttp2Session.ping

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>ping(callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration: <span class="vael-tok-kw">number</span>, payload: <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
ping(payload: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration: <span class="vael-tok-kw">number</span>, payload: <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Send an opaque PING and report the round-trip duration. The payload is
unavailable in Phase 1 and is passed as `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>ping(callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration: <span class="vael-tok-kw">number</span>, payload: <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when the PING was sent, <code>false</code> when another is pending.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>ping(payload, callback)</code></div><p>Send an opaque PING. Custom payloads are not supported.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>payload</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration: <span class="vael-tok-kw">number</span>, payload: <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when no callback is supplied.</li><li><code>Error</code> — <code>ERR_NOT_IMPLEMENTED</code> when a custom payload is supplied.<br><br><code>ERR_HTTP2_INVALID_SESSION</code> when the session is destroyed.<br><br><code>ERR_NOT_IMPLEMENTED</code> when <code>payload</code> is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.ping((error, duration) => console.log(error, duration));
```

#### ClientHttp2Session.goaway

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>goaway(code?: <span class="vael-tok-kw">number</span>, lastStreamID?: <span class="vael-tok-kw">number</span>, opaqueData?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">never</span>;</code></pre>

Phase 1 always throws `ERR_NOT_IMPLEMENTED`; use `close()` to drain.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>lastStreamID</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opaqueData</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — <code>ERR_NOT_IMPLEMENTED</code> — Phase 1 cannot send a controlled GOAWAY frame. Use close for a graceful drain or ClientHttp2Session.destroy | destroy for immediate teardown.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
// Throws ERR_NOT_IMPLEMENTED in the Phase 1 client.
session.goaway();
```

#### ClientHttp2Session.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>close(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Gracefully close the session after active streams finish.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.close(() => console.log("closed"));
```

#### ClientHttp2Session.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>destroy(callback: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Destroy the session immediately and fail active streams.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>destroy(callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>destroy(error?, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.destroy();
```

### ServerHttp2Session

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ServerHttp2Session <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#http2session">Http2Session</a> { }</code></pre>

Server-side HTTP/2 session. At runtime this is the same constructor as
Http2Session; the distinct declaration exists for Node API parity.

### Http2Stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Http2Stream {
  <span class="vael-tok-kw">readonly</span> id: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> session: <a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> destroyed: <span class="vael-tok-kw">boolean</span>;
  rstCode: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>;
  aborted: <span class="vael-tok-kw">boolean</span>;
  headers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-kw">readonly</span> readableEnded: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableEnded: <span class="vael-tok-kw">boolean</span>;
  close(callback: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  close(code?: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  setTimeout(msecs: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
}</code></pre>

HTTP/2 stream. Extends the `node:stream` `Duplex` surface at runtime.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>id</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Stream id, or <code>0</code> before the request headers are sent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>session</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a> | <span class="vael-tok-kw">null</span></code></td><td>Session that owns the stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>destroyed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream was destroyed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>rstCode</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td>RST_STREAM error code, when the stream was reset.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>aborted</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream was aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>headers</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a> | <span class="vael-tok-kw">undefined</span></code></td><td>Parsed response headers, once received.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>readableEnded</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the readable side has ended.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>writableEnded</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the writable side has ended.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Http2Stream.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>close(callback: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
close(code?: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Close the stream with an optional RST_STREAM code.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>close(callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>close(code?, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
stream.close(8);
```

#### Http2Stream.setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>setTimeout(msecs: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the inactivity timeout. The timer restarts on stream activity.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msecs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
stream.setTimeout(1000, () => console.log("idle"));
```

### ClientHttp2Stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ClientHttp2Stream <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#http2stream">Http2Stream</a> { }</code></pre>

Client-side HTTP/2 request/response stream.

### ServerHttp2Stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ServerHttp2Stream <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#http2stream">Http2Stream</a> { }</code></pre>

Server-side HTTP/2 stream. Runtime alias of Http2Stream.

### Http2Server

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Http2Server {
  timeout: <span class="vael-tok-kw">number</span>;
  keepAliveTimeout: <span class="vael-tok-kw">number</span>;
  on(event: <span class="vael-tok-str">&quot;session&quot;</span>, listener: (session: <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;request&quot;</span>, listener: (request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  listen(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">never</span>;
  setTimeout(msecs?: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
}</code></pre>

`createServer()` result. `listen()` fails closed in Phase 1.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Session timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>keepAliveTimeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Keep-alive timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Http2Server.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>on(event: <span class="vael-tok-str">&quot;session&quot;</span>, listener: (session: <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;request&quot;</span>, listener: (request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a `session` listener.

Register a `request` listener.

Register any other event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;session&quot;</span> | <span class="vael-tok-str">&quot;request&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(session: <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a>) =&gt; <span class="vael-tok-kw">void</span> | (request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

#### Http2Server.listen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>listen(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">never</span>;</code></pre>

Throws `ERR_NOT_IMPLEMENTED` in Phase 1.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

#### Http2Server.setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>setTimeout(msecs?: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the idle timeout; defaults to 120000 ms when omitted.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msecs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

### Http2SecureServer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Http2SecureServer {
  timeout: <span class="vael-tok-kw">number</span>;
  keepAliveTimeout: <span class="vael-tok-kw">number</span>;
  on(event: <span class="vael-tok-str">&quot;request&quot;</span>, listener: (request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  listen(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">never</span>;
  setTimeout(msecs?: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
}</code></pre>

`createSecureServer()` result. `listen()` fails closed in Phase 1.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Session timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>keepAliveTimeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Keep-alive timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Http2SecureServer.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>on(event: <span class="vael-tok-str">&quot;request&quot;</span>, listener: (request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a `request` listener.

Register any other event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;request&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

#### Http2SecureServer.listen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>listen(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">never</span>;</code></pre>

Throws `ERR_NOT_IMPLEMENTED` in Phase 1.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

#### Http2SecureServer.setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>setTimeout(msecs?: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the idle timeout; defaults to 120000 ms when omitted.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msecs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

### Http2ServerRequest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Http2ServerRequest {
  aborted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> httpVersion: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> httpVersionMajor: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> httpVersionMinor: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> headers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a>;
  <span class="vael-tok-kw">readonly</span> trailers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a>;
  <span class="vael-tok-kw">readonly</span> method?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> url?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> authority?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> scheme?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Incoming HTTP/2 server request shell. Phase 1 cannot produce instances
because server listening is not implemented.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>aborted</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the request was aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>httpVersion</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP version string (<code>&quot;2.0&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>httpVersionMajor</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Major HTTP version.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>httpVersionMinor</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minor HTTP version.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a></code></td><td>Incoming headers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>trailers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a></code></td><td>Incoming trailers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>method</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Request method.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>url</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Request path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>authority</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><code>:authority</code> pseudo-header.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>scheme</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><code>:scheme</code> pseudo-header.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### Http2ServerResponse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Http2ServerResponse { }</code></pre>

Outgoing HTTP/2 server response shell. Only the inherited `Writable`
surface exists in Phase 1: `statusCode`, `writeHead`, and other helpers are
not implemented and are intentionally not declared.

## Interfaces

### Settings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Settings {
  headerTableSize?: <span class="vael-tok-kw">number</span>;
  enablePush?: <span class="vael-tok-kw">boolean</span>;
  initialWindowSize?: <span class="vael-tok-kw">number</span>;
  maxFrameSize?: <span class="vael-tok-kw">number</span>;
  maxConcurrentStreams?: <span class="vael-tok-kw">number</span>;
  maxHeaderListSize?: <span class="vael-tok-kw">number</span>;
  enableConnectProtocol?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Settings accepted by `connect()` and the pack/unpack helpers. Phase 1
applies settings at connection time only. For `connect()`, local inbound
limits are capped at 64 KiB for the HPACK table and header list, 100
peer-initiated streams, 65,535 bytes for initial stream flow control, and
16,384 bytes per frame. Smaller valid settings are honored.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>headerTableSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HPACK dynamic table size.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>enablePush</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether server push is enabled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>initialWindowSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Stream-level flow-control allowance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>maxFrameSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum frame payload size.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>maxConcurrentStreams</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum peer-initiated concurrent streams.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>maxHeaderListSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum header list size.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>enableConnectProtocol</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>RFC 8441 extended CONNECT. Passing <code>true</code> to <code>connect()</code> is rejected with <code>ERR_NOT_IMPLEMENTED</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### DefaultSettings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DefaultSettings <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#settings">Settings</a> {
  maxHeaderSize: <span class="vael-tok-kw">number</span>;
  enablePush: <span class="vael-tok-kw">boolean</span>;
  enableConnectProtocol: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Default settings returned by `getDefaultSettings()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxHeaderSize</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Alias for <code>maxHeaderListSize</code>, kept for Node parity.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>enablePush</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether server push is enabled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>enableConnectProtocol</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether extended CONNECT is enabled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### ClientSessionOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ClientSessionOptions {
  protocol?: <span class="vael-tok-kw">string</span>;
  host?: <span class="vael-tok-kw">string</span>;
  port?: <span class="vael-tok-kw">number</span>;
  servername?: <span class="vael-tok-kw">string</span>;
  rejectUnauthorized?: <span class="vael-tok-kw">boolean</span>;
  ca?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>)[];
  cert?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>)[];
  key?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  minVersion?: <span class="vael-tok-kw">string</span>;
  maxVersion?: <span class="vael-tok-kw">string</span>;
  ALPNProtocols?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  settings?: <a class="vael-type-link" href="#settings">Settings</a>;
  createConnection?: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Options accepted by `connect()`. TLS options accept PEM strings or byte
buffers; buffers are normalized to PEM before the native client is called.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>protocol</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Protocol used when the authority does not include a scheme.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>host</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Override the authority host.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Override the authority port.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>servername</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>TLS SNI name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>rejectUnauthorized</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Verify the peer certificate (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>ca</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>)[]</code></td><td>Custom CA certificate PEM (or list of PEMs).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>cert</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>)[]</code></td><td>Client certificate PEM (or list of PEMs).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Client private key PEM.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>minVersion</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Minimum TLS version (<code>&quot;TLSv1.2&quot;</code> or <code>&quot;TLSv1.3&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>maxVersion</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Maximum TLS version (<code>&quot;TLSv1.2&quot;</code> or <code>&quot;TLSv1.3&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>ALPNProtocols</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>ALPN protocols. Phase 1 always forces <code>[&quot;h2&quot;]</code> and requires the peer to select it; other values are ignored.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>settings</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#settings">Settings</a></code></td><td>Initial HTTP/2 settings, applied during the connection handshake.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>createConnection</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span></code></td><td>Not supported yet.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### ClientSessionRequestOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ClientSessionRequestOptions {
  endStream?: <span class="vael-tok-kw">boolean</span>;
  waitForTrailers?: <span class="vael-tok-kw">boolean</span>;
  weight?: <span class="vael-tok-kw">number</span>;
  exclusive?: <span class="vael-tok-kw">boolean</span>;
  parent?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `session.request()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>endStream</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>End the request stream immediately after sending the headers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>waitForTrailers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Accepted but ignored in Phase 1.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>weight</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Accepted but ignored in Phase 1.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>exclusive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Accepted but ignored in Phase 1.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>parent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Accepted but ignored in Phase 1.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### Http2SessionSocket

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Http2SessionSocket {
  <span class="vael-tok-kw">readonly</span> encrypted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> alpnProtocol: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span>;
  <span class="vael-tok-kw">readonly</span> remoteAddress?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> remotePort?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> localAddress?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> localPort?: <span class="vael-tok-kw">number</span>;
  setTimeout(msecs: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  destroy(): <span class="vael-tok-kw">void</span>;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
  address(): { address: <span class="vael-tok-kw">string</span>; family: <span class="vael-tok-kw">string</span>; port: <span class="vael-tok-kw">number</span> };
}</code></pre>

Subset of the TCP/TLS socket exposed by an HTTP/2 session. `null` until the
connection completes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>encrypted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the transport is encrypted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>alpnProtocol</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span></code></td><td>Negotiated ALPN protocol (<code>&quot;h2&quot;</code> for TLS, <code>false</code> for h2c).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>remoteAddress</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote address, when known.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>remotePort</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Remote port, when known.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>localAddress</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local address, when known.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>localPort</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Local port, when known.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Http2SessionSocket.setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>setTimeout(msecs: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the session idle timeout.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msecs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.socket?.setTimeout(1000, () => console.log("idle"));
```

#### Http2SessionSocket.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>destroy(): <span class="vael-tok-kw">void</span>;</code></pre>

Destroy the session.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.socket?.destroy();
```

#### Http2SessionSocket.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Keep the event loop alive.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.socket?.ref();
```

#### Http2SessionSocket.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Allow the event loop to exit while the session remains open.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.socket?.unref();
```

#### Http2SessionSocket.address

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>address(): { address: <span class="vael-tok-kw">string</span>; family: <span class="vael-tok-kw">string</span>; port: <span class="vael-tok-kw">number</span> };</code></pre>

Local socket address.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ address: <span class="vael-tok-kw">string</span>; family: <span class="vael-tok-kw">string</span>; port: <span class="vael-tok-kw">number</span> }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.log(session.socket?.address().port);
```

### Http2Stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Http2Stream <span class="vael-tok-kw">extends</span> StreamDuplex { }</code></pre>

The `node:stream` `Duplex` surface exposed by an HTTP/2 stream.

### Http2Server

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Http2Server <span class="vael-tok-kw">extends</span> NetServer { }</code></pre>

The `node:net` `Server` surface exposed by the h2c server shell.

### Http2SecureServer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Http2SecureServer <span class="vael-tok-kw">extends</span> TlsServer { }</code></pre>

The `node:tls` `Server` surface exposed by the TLS server shell.

### Http2ServerRequest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Http2ServerRequest <span class="vael-tok-kw">extends</span> StreamReadable { }</code></pre>

The `node:stream` `Readable` surface of a server request shell.

### Http2ServerResponse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Http2ServerResponse <span class="vael-tok-kw">extends</span> StreamWritable { }</code></pre>

The `node:stream` `Writable` surface of the server response shell.

## Type Aliases

### OutgoingHttpHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> OutgoingHttpHeader = <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Header values accepted by `session.request()`.

### OutgoingHttpHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> OutgoingHttpHeaders =
  <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a> | <span class="vael-tok-kw">undefined</span>&gt; &amp; {
    [sensitiveHeaders]?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  };</code></pre>

Outgoing HTTP/2 request header dictionary, including pseudo-headers.
Assign ordinary header names to sensitiveHeaders to prevent dynamic
HPACK table indexing for their non-static values. Pseudo-headers are rejected.

### IncomingHttpHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> IncomingHttpHeaders = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>&gt;;</code></pre>

Parsed incoming HTTP/2 header map. `:status` is numeric.

## Constants

### sensitiveHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> sensitiveHeaders: unique <span class="vael-tok-kw">symbol</span>;</code></pre>

Symbol used to mark outgoing request headers as sensitive. Values marked
with it are encoded as never-indexed by HPACK.

### constants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> constants: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>&gt;;</code></pre>

The 240 `http2.constants` values provided by this runtime (`HTTP2_HEADER_*`, `HTTP2_METHOD_*`, `HTTP_STATUS_*`, `NGHTTP2_*`, and numeric limit/flag constants).

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Create a client session. @since 0.0.0-alpha.14 */</span>
  connect: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#connect">connect</a>;
  <span class="vael-tok-cmt">/** All `http2.constants` values. @since 0.0.0-alpha.14 */</span>
  constants: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#constants-1">constants</a>;
  <span class="vael-tok-cmt">/** Create an h2c server shell. @since 0.0.0-alpha.14 */</span>
  createServer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createserver">createServer</a>;
  <span class="vael-tok-cmt">/** Create an h2 TLS server shell. @since 0.0.0-alpha.14 */</span>
  createSecureServer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createsecureserver">createSecureServer</a>;
  <span class="vael-tok-cmt">/** Default settings. @since 0.0.0-alpha.14 */</span>
  getDefaultSettings: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getdefaultsettings">getDefaultSettings</a>;
  <span class="vael-tok-cmt">/** Pack settings. @since 0.0.0-alpha.14 */</span>
  getPackedSettings: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getpackedsettings">getPackedSettings</a>;
  <span class="vael-tok-cmt">/** Unpack settings. @since 0.0.0-alpha.14 */</span>
  getUnpackedSettings: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getunpackedsettings">getUnpackedSettings</a>;
  <span class="vael-tok-cmt">/** Server-side handshake helper. @since 0.0.0-alpha.14 */</span>
  performServerHandshake: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#performserverhandshake">performServerHandshake</a>;
  <span class="vael-tok-cmt">/** Sensitive-header symbol. @since 0.0.0-alpha.14 */</span>
  sensitiveHeaders: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#sensitiveheaders">sensitiveHeaders</a>;
  <span class="vael-tok-cmt">/** Base session class. @since 0.0.0-alpha.14 */</span>
  Http2Session: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#http2session">Http2Session</a>;
  <span class="vael-tok-cmt">/** Client session class. @since 0.0.0-alpha.14 */</span>
  ClientHttp2Session: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a>;
  <span class="vael-tok-cmt">/** Server session class. @since 0.0.0-alpha.14 */</span>
  ServerHttp2Session: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a>;
  <span class="vael-tok-cmt">/** Base stream class. @since 0.0.0-alpha.14 */</span>
  Http2Stream: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#http2stream">Http2Stream</a>;
  <span class="vael-tok-cmt">/** Client stream class. @since 0.0.0-alpha.14 */</span>
  ClientHttp2Stream: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#clienthttp2stream">ClientHttp2Stream</a>;
  <span class="vael-tok-cmt">/** Server stream class. @since 0.0.0-alpha.14 */</span>
  ServerHttp2Stream: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#serverhttp2stream">ServerHttp2Stream</a>;
  <span class="vael-tok-cmt">/** h2c server class. @since 0.0.0-alpha.14 */</span>
  Http2Server: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#http2server">Http2Server</a>;
  <span class="vael-tok-cmt">/** h2 TLS server class. @since 0.0.0-alpha.14 */</span>
  Http2SecureServer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#http2secureserver">Http2SecureServer</a>;
  <span class="vael-tok-cmt">/** Server request class. @since 0.0.0-alpha.14 */</span>
  Http2ServerRequest: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>;
  <span class="vael-tok-cmt">/** Server response class. @since 0.0.0-alpha.14 */</span>
  Http2ServerResponse: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing the `node:http2` API.
