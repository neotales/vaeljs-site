---
title: "node:http2"
description: "Node-compatible HTTP/2 client and server APIs (`node:http2`)."
---

Node-compatible HTTP/2 client and server APIs (`node:http2`).

Available in `vjs` (V8 + `h2 0.4.21` over Tokio) and in `vjs-lite` (native
QuickJS + the zero-Tokio `simoom-h2 0.2.0` wire transport). Not available on
`wasm32`. Requires the `node-http2` Cargo feature, which implies
`node-compat` and is enabled by default; a
`--no-default-features --features node-compat` build keeps the exports but
omits the transport, so select `node-http2` explicitly to include it.
Servers accept prior-knowledge h2c or TLS. TLS servers can opt into
HTTP/1.1 fallback with `allowHTTP1`; the HTTP/2 client always requires `h2`
ALPN.

Engine differences are explicit rather than hidden:
- Server push is unavailable; `simoom-h2` fixes `SETTINGS_ENABLE_PUSH` to 0.
- RFC 8441 extended CONNECT (`:protocol` with `:method: CONNECT`) is
  supported on both engines when the peer advertises
  `SETTINGS_ENABLE_CONNECT_PROTOCOL`; on Lite a request made without that
  advertisement rejects with `ERR_HTTP2_CONNECT_PROTOCOL_DISABLED`.
  Passing `enableConnectProtocol: true` in `connect()` settings is
  rejected with `ERR_NOT_IMPLEMENTED` on both engines (servers advertise
  it via `createServer` settings instead).
- `h2 0.4.21` only exposes opaque PINGs, so the V8 client rejects non-zero
  custom PING payloads with `ERR_NOT_IMPLEMENTED`; the Lite transport
  round-trips any 8-byte payload.
- The V8 client cannot send GOAWAY or GOAWAY debug data with `h2 0.4.21`;
  the Lite client supports both. Neither backend accepts a custom
  last-stream ID.
- Post-handshake SETTINGS updates are limited: V8 servers may change
  `initialWindowSize`; `simoom-h2 0.2.0` applies settings at handshake time
  only, so a running Lite session rejects updates with
  `ERR_NOT_IMPLEMENTED`.
- `performServerHandshake()` on an existing socket remains
  `ERR_NOT_IMPLEMENTED`.
- `sensitiveHeaders` is fully honored by the V8 transport. `simoom-hpack
  0.2.0` (Lite) only exposes never-indexed encoding for `authorization`,
  `proxy-authorization`, `cookie`, and `set-cookie`; other names marked
  sensitive are sent as ordinary literals and may enter the peer-visible
  compression context.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:http2"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-http2</code> (implies <code>node-compat</code>, enabled by default in <code>vjs</code> and native <code>vjs-lite</code>; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Real HTTP/2 client and server wire transport on both <code>vjs</code> (<code>h2</code> over Tokio) and native zero-Tokio <code>vjs-lite</code> (<code>simoom-h2 0.2.0</code>), supporting prior-knowledge h2c, TLS ALPN, <code>allowHTTP1</code> fallback, RFC 8441 extended CONNECT, 1xx responses, trailers, and Rapid Reset bounds. Without <code>node-http2</code>, exports remain but transport entry points fail with <code>ERR_NOT_IMPLEMENTED</code>. Not available on <code>wasm32</code>.</div>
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
<a class="vael-api-toc-item" href="#getdefaultsettings"><div class="vael-api-toc-name"><code>getDefaultSettings</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Default HTTP/2 settings.</div></a>
<a class="vael-api-toc-item" href="#getpackedsettings"><div class="vael-api-toc-name"><code>getPackedSettings</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Pack settings into the 6-byte-per-setting wire format.</div></a>
<a class="vael-api-toc-item" href="#getunpackedsettings"><div class="vael-api-toc-name"><code>getUnpackedSettings</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Decode the 6-byte-per-setting wire format. Rejects shared-memory input and more than 4096 bytes.</div></a>
<a class="vael-api-toc-item" href="#createserver"><div class="vael-api-toc-name"><code>createServer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Creates a plaintext HTTP/2 server (prior knowledge, not HTTP Upgrade).</div></a>
<a class="vael-api-toc-item" href="#createsecureserver"><div class="vael-api-toc-name"><code>createSecureServer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Creates a TLS server. Set <code>allowHTTP1</code> to also serve HTTPS/1.1 requests.</div></a>
<a class="vael-api-toc-item" href="#performserverhandshake"><div class="vael-api-toc-name"><code>performServerHandshake</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Server-side handshake helper.</div></a>
<a class="vael-api-toc-item" href="#connect"><div class="vael-api-toc-name"><code>connect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Create an HTTP/2 client session.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#http2session"><div class="vael-api-toc-name"><code>Http2Session</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Base HTTP/2 session.</div></a>
<a class="vael-api-toc-item" href="#clienthttp2session"><div class="vael-api-toc-name"><code>ClientHttp2Session</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Client-side HTTP/2 session returned by <code>connect()</code>.</div></a>
<a class="vael-api-toc-item" href="#serverhttp2session"><div class="vael-api-toc-name"><code>ServerHttp2Session</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Server-side HTTP/2 session emitted on <code>session</code>.</div></a>
<a class="vael-api-toc-item" href="#http2stream"><div class="vael-api-toc-name"><code>Http2Stream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">HTTP/2 stream. Extends the <code>node:stream</code> <code>Duplex</code> surface at runtime.</div></a>
<a class="vael-api-toc-item" href="#clienthttp2stream"><div class="vael-api-toc-name"><code>ClientHttp2Stream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Client-side HTTP/2 request/response stream.</div></a>
<a class="vael-api-toc-item" href="#serverhttp2stream"><div class="vael-api-toc-name"><code>ServerHttp2Stream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Bidirectional server-side HTTP/2 stream.</div></a>
<a class="vael-api-toc-item" href="#http2server"><div class="vael-api-toc-name"><code>Http2Server</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Bounded TCP listener for prior-knowledge HTTP/2.</div></a>
<a class="vael-api-toc-item" href="#http2secureserver"><div class="vael-api-toc-name"><code>Http2SecureServer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">TLS listener with optional HTTP/1.1 ALPN fallback.</div></a>
<a class="vael-api-toc-item" href="#http2serverrequest"><div class="vael-api-toc-name"><code>Http2ServerRequest</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Incoming HTTP/2 request exposed by the compatibility <code>request</code> event.</div></a>
<a class="vael-api-toc-item" href="#http2serverresponse"><div class="vael-api-toc-name"><code>Http2ServerResponse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Writable response exposed by the compatibility <code>request</code> event.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (13)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#serveroptions"><div class="vael-api-toc-name"><code>ServerOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">HTTP/2 server settings are clamped to bounded decoder and flow-control limits.</div></a>
<a class="vael-api-toc-item" href="#secureserveroptions"><div class="vael-api-toc-name"><code>SecureServerOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">TLS credentials and ALPN options for the HTTP/2 listener.</div></a>
<a class="vael-api-toc-item" href="#settings"><div class="vael-api-toc-name"><code>Settings</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Settings accepted by <code>connect()</code>, <code>createServer()</code>, and the pack/unpack helpers. Both backends apply them at connection/handshake time; p...</div></a>
<a class="vael-api-toc-item" href="#defaultsettings"><div class="vael-api-toc-name"><code>DefaultSettings</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Default settings returned by <code>getDefaultSettings()</code>.</div></a>
<a class="vael-api-toc-item" href="#clientsessionoptions"><div class="vael-api-toc-name"><code>ClientSessionOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>connect()</code>. TLS options accept PEM strings or byte buffers; buffers are normalized to PEM before the native client i...</div></a>
<a class="vael-api-toc-item" href="#clientsessionrequestoptions"><div class="vael-api-toc-name"><code>ClientSessionRequestOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>session.request()</code>.</div></a>
<a class="vael-api-toc-item" href="#http2sessionsocket"><div class="vael-api-toc-name"><code>Http2SessionSocket</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Subset of the TCP/TLS socket exposed by an HTTP/2 session. <code>null</code> until the connection completes.</div></a>
<a class="vael-api-toc-item" href="#http2sessionstate"><div class="vael-api-toc-name"><code>Http2SessionState</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Approximate wire state exposed by <code>session.state</code>.</div></a>
<a class="vael-api-toc-item" href="#http2streamstate"><div class="vael-api-toc-name"><code>Http2StreamState</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Connection state exposed by <code>stream.state</code>.</div></a>
<a class="vael-api-toc-item" href="#http2stream-1"><div class="vael-api-toc-name"><code>Http2Stream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">The <code>node:stream</code> <code>Duplex</code> surface exposed by an HTTP/2 stream.</div></a>
<a class="vael-api-toc-item" href="#http2fileoptions"><div class="vael-api-toc-name"><code>Http2FileOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Range and ownership options for file-backed responses.</div></a>
<a class="vael-api-toc-item" href="#http2serverrequest-1"><div class="vael-api-toc-name"><code>Http2ServerRequest</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Readable body of a server request.</div></a>
<a class="vael-api-toc-item" href="#http2serverresponse-1"><div class="vael-api-toc-name"><code>Http2ServerResponse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Writable body of the server response.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#outgoinghttpheader"><div class="vael-api-toc-name"><code>OutgoingHttpHeader</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Header values accepted by <code>session.request()</code>.</div></a>
<a class="vael-api-toc-item" href="#outgoinghttpheaders"><div class="vael-api-toc-name"><code>OutgoingHttpHeaders</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Outgoing HTTP/2 request header dictionary, including pseudo-headers. Assign ordinary header names to sensitiveHeaders to prevent dynamic...</div></a>
<a class="vael-api-toc-item" href="#incominghttpheaders"><div class="vael-api-toc-name"><code>IncomingHttpHeaders</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Parsed incoming HTTP/2 header map. <code>:status</code> is numeric.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sensitiveheaders"><div class="vael-api-toc-name"><code>sensitiveHeaders</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Symbol used to mark outgoing request headers as sensitive. V8 encodes every marked name as never-indexed. Lite (<code>simoom-hpack 0.2.0</code>) gua...</div></a>
<a class="vael-api-toc-item" href="#constants-1"><div class="vael-api-toc-name"><code>constants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">The 240 <code>http2.constants</code> values provided by this runtime (<code>HTTP2_HEADER_*</code>, <code>HTTP2_METHOD_*</code>, <code>HTTP_STATUS_*</code>, <code>NGHTTP2_*</code>, and numeric...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:http2</code> API.</div></a>
</div></div>
</div>

## Functions

### getDefaultSettings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getDefaultSettings(): <a class="vael-type-link" href="#defaultsettings">DefaultSettings</a>;</code></pre>

Default HTTP/2 settings.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#defaultsettings">DefaultSettings</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.log(getDefaultSettings().initialWindowSize);
```

### getPackedSettings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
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

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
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

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createServer(requestListener?: (request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#http2server">Http2Server</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createServer(options?: <a class="vael-type-link" href="#serveroptions">ServerOptions</a>, requestListener?: (request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#http2server">Http2Server</a>;</code></pre>

Creates a plaintext HTTP/2 server (prior knowledge, not HTTP Upgrade).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>createServer(requestListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>requestListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#http2server">Http2Server</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>createServer(options?, requestListener?)</code></div><p>Creates a plaintext HTTP/2 server with bounded initial settings.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#serveroptions">ServerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>requestListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#http2server">Http2Server</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const server = createServer((request, response) => response.end("ok"));
```

### createSecureServer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createSecureServer(options?: <a class="vael-type-link" href="#secureserveroptions">SecureServerOptions</a>, requestListener?: (request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a> | Http1Request, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a> | Http1Response) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#http2secureserver">Http2SecureServer</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createSecureServer(requestListener: (request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#http2secureserver">Http2SecureServer</a>;</code></pre>

Creates a TLS server. Set `allowHTTP1` to also serve HTTPS/1.1 requests.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>createSecureServer(options?, requestListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#secureserveroptions">SecureServerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>requestListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a> | Http1Request, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a> | Http1Response) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#http2secureserver">Http2SecureServer</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>createSecureServer(requestListener)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>requestListener</code></td><td><code class="vael-type-inline">(request: <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, response: <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#http2secureserver">Http2SecureServer</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const server = createSecureServer({ cert, key });
```

### performServerHandshake

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> performServerHandshake(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">never</span>;</code></pre>

Server-side handshake helper.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — <code>ERR_NOT_IMPLEMENTED</code> on every backend.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
// Throws: the helper is not implemented.
performServerHandshake();
```

### connect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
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

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Http2Session {
  <span class="vael-tok-kw">readonly</span> destroyed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> connecting: <span class="vael-tok-kw">boolean</span>;
  timeout: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> state: <a class="vael-type-link" href="#http2sessionstate">Http2SessionState</a>;
  <span class="vael-tok-kw">readonly</span> pendingSettingsAck: <span class="vael-tok-kw">boolean</span>;
  setLocalWindowSize(size: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  on(event: <span class="vael-tok-str">&quot;goaway&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span>, lastStreamID: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, opaqueData: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  emit(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
  setTimeout(msecs: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
}</code></pre>

Base HTTP/2 session.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>destroyed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the session has been closed or destroyed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the session has emitted <code>close</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>connecting</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the session is still connecting.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>timeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Current inactivity timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>state</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#http2sessionstate">Http2SessionState</a></code></td><td>Snapshot of native flow-control and HPACK state. Values are approximations on both backends and must not be treated as a stable protocol API.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>pendingSettingsAck</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether a local SETTINGS frame is awaiting its ACK. Always <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Http2Session.setLocalWindowSize

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>setLocalWindowSize(size: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Post-handshake flow-control updates are limited by the backend. V8 can
change `initialWindowSize`; `simoom-h2 0.2.0` applies settings during the
handshake only and throws `ERR_NOT_IMPLEMENTED` for a live update. Pass
`initialWindowSize` to `connect()` or `createServer()` instead.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.setLocalWindowSize(65535);
```

#### Http2Session.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>on(event: <span class="vael-tok-str">&quot;goaway&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span>, lastStreamID: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, opaqueData: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register an event listener. For `goaway`, a custom last stream ID and
opaque data are reported as `null` when the backend cannot carry them.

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

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ClientHttp2Session <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#http2session">Http2Session</a> {
  <span class="vael-tok-kw">readonly</span> alpnProtocol: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span>;
  <span class="vael-tok-kw">readonly</span> encrypted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> protocol: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> socket: <a class="vael-type-link" href="#http2sessionsocket">Http2SessionSocket</a> | <span class="vael-tok-kw">null</span>;
  request(headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>, options?: <a class="vael-type-link" href="#clientsessionrequestoptions">ClientSessionRequestOptions</a>): <a class="vael-type-link" href="#clienthttp2stream">ClientHttp2Stream</a>;
  settings(callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings: <a class="vael-type-link" href="#settings">Settings</a>, duration: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  settings(settings?: <a class="vael-type-link" href="#settings">Settings</a>, callback?: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings: <a class="vael-type-link" href="#settings">Settings</a>, duration: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  ping(callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration: <span class="vael-tok-kw">number</span>, payload: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  ping(payload: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration: <span class="vael-tok-kw">number</span>, payload: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  goaway(code?: <span class="vael-tok-kw">number</span>, lastStreamID?: <span class="vael-tok-kw">number</span>, opaqueData?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">void</span>;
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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — <code>ERR_HTTP2_INVALID_SESSION</code> when the session is gone.<br><br><code>ERR_HTTP2_HEADER_LIST_SIZE</code> when the header list exceeds 64 KiB. <code>:protocol</code> (RFC 8441 extended CONNECT) is supported on both engines when the peer advertises <code>SETTINGS_ENABLE_CONNECT_PROTOCOL</code>; on Lite a request made before or without that advertisement rejects with <code>ERR_HTTP2_CONNECT_PROTOCOL_DISABLED</code>.</li><li><code>TypeError</code> — <code>ERR_INVALID_HTTP_TOKEN</code>, <code>ERR_INVALID_CHAR</code>, <code>ERR_HTTP2_INVALID_HEADER_VALUE</code>, <code>ERR_HTTP2_INVALID_PSEUDOHEADER</code>, <code>ERR_HTTP2_INVALID_CONNECTION_HEADERS</code>, <code>ERR_HTTP2_HEADER_SINGLE_VALUE</code>, or <code>ERR_INVALID_ARG_TYPE</code> for request headers that cannot be represented on the wire.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
const stream = session.request({ ":method": "GET", ":path": "/" });
stream.end();
```

#### ClientHttp2Session.settings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>settings(callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings: <a class="vael-type-link" href="#settings">Settings</a>, duration: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
settings(settings?: <a class="vael-type-link" href="#settings">Settings</a>, callback?: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings: <a class="vael-type-link" href="#settings">Settings</a>, duration: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Query the local settings supplied to `connect()`. The current backends
cannot send a subsequent SETTINGS frame, so a non-empty update is rejected
instead of emitting a fabricated acknowledgement. The callback receives
the supplied settings and a duration of `0`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>settings(callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings: <a class="vael-type-link" href="#settings">Settings</a>, duration: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>settings(settings?, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>settings</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#settings">Settings</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings: <a class="vael-type-link" href="#settings">Settings</a>, duration: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — <code>ERR_NOT_IMPLEMENTED</code> for a non-empty update without a callback; delivered to the callback when one is supplied.<br><br><code>ERR_HTTP2_INVALID_SESSION</code> when the session is destroyed; delivered to the callback when one is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.settings((_error, settings) => console.log(settings));
```

#### ClientHttp2Session.ping

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>ping(callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration: <span class="vael-tok-kw">number</span>, payload: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
ping(payload: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration: <span class="vael-tok-kw">number</span>, payload: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Send a PING and report the round-trip duration. The callback receives the
eight-byte payload that was sent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>ping(callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration: <span class="vael-tok-kw">number</span>, payload: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when the PING was sent, <code>false</code> when another is pending.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>ping(payload, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>payload</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration: <span class="vael-tok-kw">number</span>, payload: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when no callback is supplied.</li><li><code>RangeError</code> — <code>ERR_HTTP2_PING_LENGTH</code> unless the payload is exactly eight bytes.</li><li><code>Error</code> — <code>ERR_NOT_IMPLEMENTED</code> on V8 for a non-zero payload (<code>h2 0.4.21</code> exposes only opaque PINGs); the Lite transport carries arbitrary payloads.<br><br><code>ERR_HTTP2_INVALID_SESSION</code> when the session is destroyed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.ping((error, duration, payload) => console.log(error, duration, payload));
```

#### ClientHttp2Session.goaway

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>goaway(code?: <span class="vael-tok-kw">number</span>, lastStreamID?: <span class="vael-tok-kw">number</span>, opaqueData?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Sends GOAWAY and closes the session.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>lastStreamID</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opaqueData</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — <code>ERR_NOT_IMPLEMENTED</code> for a custom <code>lastStreamID</code> (unsupported by both backends). On V8 it is also thrown for any call and for <code>opaqueData</code>, because <code>h2 0.4.21</code> cannot send a client GOAWAY. Lite sends <code>code</code> and <code>opaqueData</code>, but not a custom last-stream ID.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.goaway(0);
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

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ServerHttp2Session <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#http2session">Http2Session</a> {
  <span class="vael-tok-kw">readonly</span> alpnProtocol: <span class="vael-tok-str">&quot;h2&quot;</span> | <span class="vael-tok-str">&quot;h2c&quot;</span>;
  <span class="vael-tok-kw">readonly</span> socket: <a class="vael-type-link" href="#http2sessionsocket">Http2SessionSocket</a>;
  <span class="vael-tok-kw">readonly</span> encrypted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> localSettings: <a class="vael-type-link" href="#settings">Settings</a>;
  <span class="vael-tok-kw">readonly</span> remoteSettings: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;<a class="vael-type-link" href="#settings">Settings</a>, <span class="vael-tok-str">&quot;maxConcurrentStreams&quot;</span>&gt;;
  settings(callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings?: <a class="vael-type-link" href="#settings">Settings</a>, duration?: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  settings(settings: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;<a class="vael-type-link" href="#settings">Settings</a>, <span class="vael-tok-str">&quot;initialWindowSize&quot;</span>&gt;, callback?: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings?: <a class="vael-type-link" href="#settings">Settings</a>, duration?: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  ping(callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration?: <span class="vael-tok-kw">number</span>, payload?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  ping(payload: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration?: <span class="vael-tok-kw">number</span>, payload?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  goaway(code?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  close(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">void</span>;
  on(event: <span class="vael-tok-str">&quot;stream&quot;</span>, listener: (stream: <a class="vael-type-link" href="#serverhttp2stream">ServerHttp2Stream</a>, headers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a>, flags: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
}</code></pre>

Server-side HTTP/2 session emitted on `session`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>alpnProtocol</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;h2&quot;</span> | <span class="vael-tok-str">&quot;h2c&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>socket</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#http2sessionsocket">Http2SessionSocket</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>encrypted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>localSettings</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#settings">Settings</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>remoteSettings</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;<a class="vael-type-link" href="#settings">Settings</a>, <span class="vael-tok-str">&quot;maxConcurrentStreams&quot;</span>&gt;</code></td><td>Peer stream limit observed by the connection; other peer parameters are unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ServerHttp2Session.settings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>settings(callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings?: <a class="vael-type-link" href="#settings">Settings</a>, duration?: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
settings(settings: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;<a class="vael-type-link" href="#settings">Settings</a>, <span class="vael-tok-str">&quot;initialWindowSize&quot;</span>&gt;, callback?: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings?: <a class="vael-type-link" href="#settings">Settings</a>, duration?: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Snapshots local settings or queues a bounded `initialWindowSize` update.
The callback reports acceptance by the connection, not peer acknowledgment.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>settings(callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings?: <a class="vael-type-link" href="#settings">Settings</a>, duration?: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>settings(settings, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>settings</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;<a class="vael-type-link" href="#settings">Settings</a>, <span class="vael-tok-str">&quot;initialWindowSize&quot;</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, settings?: <a class="vael-type-link" href="#settings">Settings</a>, duration?: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.settings({ initialWindowSize: 32768 }, (error) => {
  if (error) session.destroy(error);
});
```

#### ServerHttp2Session.ping

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>ping(callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration?: <span class="vael-tok-kw">number</span>, payload?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
ping(payload: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration?: <span class="vael-tok-kw">number</span>, payload?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Sends a PING. Lite round-trips arbitrary 8-byte payloads; V8 (`h2
0.4.21`) accepts only the all-zero payload and rejects others with
`ERR_NOT_IMPLEMENTED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>ping(callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration?: <span class="vael-tok-kw">number</span>, payload?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>ping(payload, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>payload</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, duration?: <span class="vael-tok-kw">number</span>, payload?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.ping((error, duration) => console.log(error ?? duration));
session.ping(payload, (error, duration, echoed) => console.log(echoed));
```

#### ServerHttp2Session.goaway

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>goaway(code?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Stops admitting streams and sends GOAWAY. Code `0` drains existing streams.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.goaway();
```

#### ServerHttp2Session.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>close(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Gracefully closes after active streams complete.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.close(() => console.log("drained"));
```

#### ServerHttp2Session.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Cancels the session and all active streams.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.destroy();
```

#### ServerHttp2Session.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>on(event: <span class="vael-tok-str">&quot;stream&quot;</span>, listener: (stream: <a class="vael-type-link" href="#serverhttp2stream">ServerHttp2Stream</a>, headers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a>, flags: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Observes incoming streams or session lifecycle events.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;stream&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(stream: <a class="vael-type-link" href="#serverhttp2stream">ServerHttp2Stream</a>, headers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a>, flags: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
session.on("stream", (stream) => stream.end("ok"));
```

### Http2Stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Http2Stream {
  <span class="vael-tok-kw">readonly</span> id: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> session: <a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a> | <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> destroyed: <span class="vael-tok-kw">boolean</span>;
  rstCode: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>;
  aborted: <span class="vael-tok-kw">boolean</span>;
  headers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-kw">readonly</span> readableEnded: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writableEnded: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> rawTrailers: <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> state: <a class="vael-type-link" href="#http2streamstate">Http2StreamState</a>;
  close(callback: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  close(code?: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  setTimeout(msecs: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
}</code></pre>

HTTP/2 stream. Extends the `node:stream` `Duplex` surface at runtime.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>id</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Stream id, or <code>0</code> before the request headers are sent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>session</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a> | <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a> | <span class="vael-tok-kw">null</span></code></td><td>Session that owns the stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>destroyed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream was destroyed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>rstCode</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td>RST_STREAM error code, when the stream was reset.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>aborted</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream was aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>headers</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a> | <span class="vael-tok-kw">undefined</span></code></td><td>Parsed response headers, once received.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>readableEnded</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the readable side has ended.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>writableEnded</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the writable side has ended.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>rawTrailers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Raw trailer pairs received after the response/request body.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>state</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#http2streamstate">Http2StreamState</a></code></td><td>Live stream state (half-closed flags and stream-state constant).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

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

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ClientHttp2Stream <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#http2stream">Http2Stream</a> {
  <span class="vael-tok-kw">readonly</span> session: <a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Client-side HTTP/2 request/response stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>session</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#clienthttp2session">ClientHttp2Session</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### ServerHttp2Stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ServerHttp2Stream <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#http2stream">Http2Stream</a> {
  <span class="vael-tok-kw">readonly</span> session: <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a>;
  <span class="vael-tok-kw">readonly</span> headersSent: <span class="vael-tok-kw">boolean</span>;
  respond(headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>, options?: { endStream?: <span class="vael-tok-kw">boolean</span>; waitForTrailers?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;
  sendTrailers(headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>): <span class="vael-tok-kw">void</span>;
  additionalHeaders(headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>, callback?: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  respondWithFile(path: <span class="vael-tok-kw">string</span>, headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>, options?: <a class="vael-type-link" href="#http2fileoptions">Http2FileOptions</a>): <span class="vael-tok-kw">void</span>;
  respondWithFD(fd: <span class="vael-tok-kw">number</span>, headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>, options?: <a class="vael-type-link" href="#http2fileoptions">Http2FileOptions</a>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Bidirectional server-side HTTP/2 stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>session</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>headersSent</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ServerHttp2Stream.respond

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>respond(headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>, options?: { endStream?: <span class="vael-tok-kw">boolean</span>; waitForTrailers?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;</code></pre>

Sends the response head once. `:status` defaults to 200.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ endStream?: <span class="vael-tok-kw">boolean</span>; waitForTrailers?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
stream.respond({ ":status": 201, "content-type": "text/plain" });
stream.end("created");
```

#### ServerHttp2Stream.sendTrailers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>sendTrailers(headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Sends trailing headers after `wantTrailers` when `waitForTrailers` was set.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
stream.respond({ ":status": 200 }, { waitForTrailers: true });
stream.once("wantTrailers", () => stream.sendTrailers({ "x-result": "ok" }));
stream.end();
```

#### ServerHttp2Stream.additionalHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>additionalHeaders(headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>, callback?: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Sends a 1xx informational response (100, 102, 103, …). `:status`
defaults to 103. The final response still follows via `respond()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
stream.additionalHeaders({ ":status": 103, link: "</style.css>; rel=preload" });
stream.respond({ ":status": 200 });
```

#### ServerHttp2Stream.respondWithFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>respondWithFile(path: <span class="vael-tok-kw">string</span>, headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>, options?: <a class="vael-type-link" href="#http2fileoptions">Http2FileOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Streams a regular file as the response body using bounded `node:fs`
reads. The file is opened once and `fstat`-checked on that descriptor to
avoid symlink/FIFO TOCTOU races; directories and other non-regular files
are rejected with `ERR_HTTP2_INVALID_STREAM`. `offset`/`length` must stay
inside the file; `content-length` is added unless supplied. Fails closed
with `ERR_ACCESS_DENIED` when `node:fs` is blocked.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#http2fileoptions">Http2FileOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
stream.respondWithFile("index.html", { "content-type": "text/html" });
```

#### ServerHttp2Stream.respondWithFD

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>respondWithFD(fd: <span class="vael-tok-kw">number</span>, headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>, options?: <a class="vael-type-link" href="#http2fileoptions">Http2FileOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Streams an existing regular-file descriptor as the response body. The
caller keeps ownership of `fd` unless `autoClose` is set. Directories,
FIFOs, and device descriptors are rejected with
`ERR_HTTP2_INVALID_STREAM`; `node:fs` being blocked fails closed with
`ERR_ACCESS_DENIED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#http2fileoptions">Http2FileOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
stream.respondWithFD(0, { "content-type": "text/plain" });
```

### Http2Server

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Http2Server&lt;Request = <a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a>, Response = <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a>&gt; <span class="vael-tok-kw">extends</span> EventEmitter {
  <span class="vael-tok-kw">readonly</span> listening: <span class="vael-tok-kw">boolean</span>;
  timeout: <span class="vael-tok-kw">number</span>;
  keepAliveTimeout: <span class="vael-tok-kw">number</span>;
  on(event: <span class="vael-tok-str">&quot;session&quot;</span>, listener: (session: <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;stream&quot;</span>, listener: (stream: <a class="vael-type-link" href="#serverhttp2stream">ServerHttp2Stream</a>, headers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a>, flags: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;request&quot;</span>, listener: (request: Request, response: Response) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-str">&quot;session&quot;</span>, listener: (session: <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-str">&quot;stream&quot;</span>, listener: (stream: <a class="vael-type-link" href="#serverhttp2stream">ServerHttp2Stream</a>, headers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a>, flags: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-str">&quot;request&quot;</span>, listener: (request: Request, response: Response) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  listen(port?: <span class="vael-tok-kw">number</span>, hostname?: <span class="vael-tok-kw">string</span> | (() =&gt; <span class="vael-tok-kw">void</span>), callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  listen(options: { port?: <span class="vael-tok-kw">number</span>; host?: <span class="vael-tok-kw">string</span> }, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  address(): ServerAddress | <span class="vael-tok-kw">null</span>;
  close(callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  setTimeout(msecs?: <span class="vael-tok-kw">number</span>, callback?: (session: <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
}</code></pre>

Bounded TCP listener for prior-knowledge HTTP/2.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>listening</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>timeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Session timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>keepAliveTimeout</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Keep-alive timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Http2Server.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>on(event: <span class="vael-tok-str">&quot;session&quot;</span>, listener: (session: <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;stream&quot;</span>, listener: (stream: <a class="vael-type-link" href="#serverhttp2stream">ServerHttp2Stream</a>, headers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a>, flags: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;request&quot;</span>, listener: (request: Request, response: Response) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Observes sessions, streams, compatibility requests, or listener lifecycle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;session&quot;</span> | <span class="vael-tok-str">&quot;stream&quot;</span> | <span class="vael-tok-str">&quot;request&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(session: <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a>) =&gt; <span class="vael-tok-kw">void</span> | (stream: <a class="vael-type-link" href="#serverhttp2stream">ServerHttp2Stream</a>, headers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a>, flags: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span> | (request: Request, response: Response) =&gt; <span class="vael-tok-kw">void</span> | (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
server.on("request", (_request, response) => response.end("ok"));
```

#### Http2Server.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>once(event: <span class="vael-tok-str">&quot;session&quot;</span>, listener: (session: <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
once(event: <span class="vael-tok-str">&quot;stream&quot;</span>, listener: (stream: <a class="vael-type-link" href="#serverhttp2stream">ServerHttp2Stream</a>, headers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a>, flags: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
once(event: <span class="vael-tok-str">&quot;request&quot;</span>, listener: (request: Request, response: Response) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
once(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
once(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;session&quot;</span> | <span class="vael-tok-str">&quot;stream&quot;</span> | <span class="vael-tok-str">&quot;request&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(session: <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a>) =&gt; <span class="vael-tok-kw">void</span> | (stream: <a class="vael-type-link" href="#serverhttp2stream">ServerHttp2Stream</a>, headers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a>, flags: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span> | (request: Request, response: Response) =&gt; <span class="vael-tok-kw">void</span> | (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

#### Http2Server.listen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>listen(port?: <span class="vael-tok-kw">number</span>, hostname?: <span class="vael-tok-kw">string</span> | (() =&gt; <span class="vael-tok-kw">void</span>), callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
listen(options: { port?: <span class="vael-tok-kw">number</span>; host?: <span class="vael-tok-kw">string</span> }, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Listens on a TCP port. Use `0` to allocate an ephemeral port.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>listen(port?, hostname?, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>hostname</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | (() =&gt; <span class="vael-tok-kw">void</span>)</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>listen(options, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline">{ port?: <span class="vael-tok-kw">number</span>; host?: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
server.listen(0, "127.0.0.1", () => console.log(server.address()?.port));
```

#### Http2Server.address

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>address(): ServerAddress | <span class="vael-tok-kw">null</span>;</code></pre>

Returns the bound address, or `null` when not listening.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">ServerAddress | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.log(server.address()?.port);
```

#### Http2Server.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>close(callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Stops accepting connections and cancels active sessions.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
server.close((error) => { if (error) console.error(error); });
```

#### Http2Server.setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>setTimeout(msecs?: <span class="vael-tok-kw">number</span>, callback?: (session: <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Sets the HTTP/2 session inactivity timeout in milliseconds (120000 by
default, or 0 to disable). By default an idle session is destroyed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msecs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(session: <a class="vael-type-link" href="#serverhttp2session">ServerHttp2Session</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
server.setTimeout(5000, (session) => session.destroy());
```

#### Http2Server.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Keeps the listener and HTTP/2 sessions referenced.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
server.ref();
```

#### Http2Server.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Allows exit when only the listener and unreferenced HTTP/2 sessions remain.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
server.unref();
```

### Http2SecureServer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Http2SecureServer <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#http2server">Http2Server</a>&lt;<a class="vael-type-link" href="#http2serverrequest">Http2ServerRequest</a> | Http1Request, <a class="vael-type-link" href="#http2serverresponse">Http2ServerResponse</a> | Http1Response&gt; { }</code></pre>

TLS listener with optional HTTP/1.1 ALPN fallback.

### Http2ServerRequest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Http2ServerRequest {
  <span class="vael-tok-kw">readonly</span> stream: <a class="vael-type-link" href="#serverhttp2stream">ServerHttp2Stream</a>;
  <span class="vael-tok-kw">readonly</span> socket: <a class="vael-type-link" href="#http2sessionsocket">Http2SessionSocket</a>;
  <span class="vael-tok-kw">readonly</span> rawHeaders: <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> complete: <span class="vael-tok-kw">boolean</span>;
  aborted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> httpVersion: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> httpVersionMajor: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> httpVersionMinor: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> headers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a>;
  <span class="vael-tok-kw">readonly</span> trailers: <a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a>;
  <span class="vael-tok-kw">readonly</span> rawTrailers: <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> method?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> url?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> authority?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> scheme?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Incoming HTTP/2 request exposed by the compatibility `request` event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>stream</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#serverhttp2stream">ServerHttp2Stream</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>socket</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#http2sessionsocket">Http2SessionSocket</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>rawHeaders</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>complete</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>aborted</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the request was aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>httpVersion</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP version string (<code>&quot;2.0&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>httpVersionMajor</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Major HTTP version.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>httpVersionMinor</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minor HTTP version.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a></code></td><td>Incoming headers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>trailers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#incominghttpheaders">IncomingHttpHeaders</a></code></td><td>Incoming trailers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>rawTrailers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Raw trailer header pairs.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>method</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Request method.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>url</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Request path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>authority</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><code>:authority</code> pseudo-header.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>scheme</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><code>:scheme</code> pseudo-header.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### Http2ServerResponse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Http2ServerResponse {
  <span class="vael-tok-kw">readonly</span> stream: <a class="vael-type-link" href="#serverhttp2stream">ServerHttp2Stream</a>;
  <span class="vael-tok-kw">readonly</span> socket: <a class="vael-type-link" href="#http2sessionsocket">Http2SessionSocket</a>;
  statusCode: <span class="vael-tok-kw">number</span>;
  statusMessage: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
  sendDate: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> headersSent: <span class="vael-tok-kw">boolean</span>;
  setHeader(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">this</span>;
  appendHeader(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">this</span>;
  getHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">undefined</span>;
  removeHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  writeHead(statusCode: <span class="vael-tok-kw">number</span>, headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>): <span class="vael-tok-kw">this</span>;
  writeHead(statusCode: <span class="vael-tok-kw">number</span>, statusMessage: <span class="vael-tok-kw">string</span>, headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>): <span class="vael-tok-kw">this</span>;
  flushHeaders(): <span class="vael-tok-kw">this</span>;
  setTrailer(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">this</span>;
  setTrailer(headers: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>): <span class="vael-tok-kw">this</span>;
  writeContinue(): <span class="vael-tok-kw">this</span>;
  writeEarlyHints(hints: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>, callback?: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  writeInformation(headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>): <span class="vael-tok-kw">this</span>;
  addTrailers(headers: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Writable response exposed by the compatibility `request` event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>stream</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#serverhttp2stream">ServerHttp2Stream</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>socket</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#http2sessionsocket">Http2SessionSocket</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>statusCode</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>statusMessage</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>sendDate</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Add a <code>Date</code> header when the response head is written (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>headersSent</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Http2ServerResponse.setHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>setHeader(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">this</span>;</code></pre>

Sets a header before the response head is sent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.setHeader("content-type", "text/plain");
```

#### Http2ServerResponse.appendHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>appendHeader(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">this</span>;</code></pre>

Looks up a header by case-insensitive name.

Appends another value to a header, combining duplicates into an array.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
console.log(response.getHeader("content-type"));
```

```ts
response.appendHeader("set-cookie", "a=1");
```

#### Http2ServerResponse.getHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>getHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">undefined</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">undefined</span></code></div></div>

#### Http2ServerResponse.removeHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>removeHeader(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Removes a header before the response head is sent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.removeHeader("content-length");
```

#### Http2ServerResponse.writeHead

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>writeHead(statusCode: <span class="vael-tok-kw">number</span>, headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>): <span class="vael-tok-kw">this</span>;
writeHead(statusCode: <span class="vael-tok-kw">number</span>, statusMessage: <span class="vael-tok-kw">string</span>, headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Sends the response head.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>writeHead(statusCode, headers?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>statusCode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>writeHead(statusCode, statusMessage, headers?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>statusCode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>statusMessage</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.writeHead(201, { "content-type": "text/plain" });
```

#### Http2ServerResponse.flushHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>flushHeaders(): <span class="vael-tok-kw">this</span>;</code></pre>

Sends the response head without ending the response.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.flushHeaders();
```

#### Http2ServerResponse.setTrailer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>setTrailer(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">this</span>;
setTrailer(headers: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Sets a trailer emitted when the response ends.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>setTrailer(name, value)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>setTrailer(headers)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headers</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.setTrailer("x-result", "ok");
```

#### Http2ServerResponse.writeContinue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>writeContinue(): <span class="vael-tok-kw">this</span>;</code></pre>

Sends a `100 Continue` informational response.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.writeContinue();
```

#### Http2ServerResponse.writeEarlyHints

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>writeEarlyHints(hints: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>, callback?: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Sends a `103 Early Hints` informational response.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hints</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.writeEarlyHints({ link: "</style.css>; rel=preload" });
```

#### Http2ServerResponse.writeInformation

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>writeInformation(headers?: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Sends an arbitrary 1xx informational response (`:status` defaults to 103).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.writeInformation({ ":status": 102 });
```

#### Http2ServerResponse.addTrailers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>addTrailers(headers: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Queues trailing headers for the end of the response.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headers</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.addTrailers({ "x-result": "ok" });
response.end();
```

## Interfaces

### ServerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ServerOptions {
  settings?: <a class="vael-type-link" href="#settings">Settings</a>;
}</code></pre>

HTTP/2 server settings are clamped to bounded decoder and flow-control limits.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>settings</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#settings">Settings</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### SecureServerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SecureServerOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#serveroptions">ServerOptions</a> {
  key?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  cert?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  ca?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  passphrase?: <span class="vael-tok-kw">string</span>;
  requestCert?: <span class="vael-tok-kw">boolean</span>;
  rejectUnauthorized?: <span class="vael-tok-kw">boolean</span>;
  minVersion?: <span class="vael-tok-str">&quot;TLSv1.2&quot;</span> | <span class="vael-tok-str">&quot;TLSv1.3&quot;</span>;
  maxVersion?: <span class="vael-tok-str">&quot;TLSv1.2&quot;</span> | <span class="vael-tok-str">&quot;TLSv1.3&quot;</span>;
  ALPNProtocols?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  allowHTTP1?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

TLS credentials and ALPN options for the HTTP/2 listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>cert</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>ca</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>passphrase</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Encrypted PEM keys are not supported; supplying a passphrase fails closed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>requestCert</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>rejectUnauthorized</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>minVersion</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;TLSv1.2&quot;</span> | <span class="vael-tok-str">&quot;TLSv1.3&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>maxVersion</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;TLSv1.2&quot;</span> | <span class="vael-tok-str">&quot;TLSv1.3&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>ALPNProtocols</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Ignored by the HTTP/2 listener: <code>allowHTTP1</code> determines the advertised protocols.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>allowHTTP1</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Advertise <code>h2</code> followed by <code>http/1.1</code> and allow HTTP/1.1 when negotiated or when the peer did not offer ALPN. By default only <code>h2</code> is advertised.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### Settings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Settings {
  headerTableSize?: <span class="vael-tok-kw">number</span>;
  enablePush?: <span class="vael-tok-kw">boolean</span>;
  initialWindowSize?: <span class="vael-tok-kw">number</span>;
  maxFrameSize?: <span class="vael-tok-kw">number</span>;
  maxConcurrentStreams?: <span class="vael-tok-kw">number</span>;
  maxHeaderListSize?: <span class="vael-tok-kw">number</span>;
  enableConnectProtocol?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Settings accepted by `connect()`, `createServer()`, and the pack/unpack
helpers. Both backends apply them at connection/handshake time; post-
handshake updates are limited to the V8 server's `initialWindowSize`.
Local inbound limits are capped at 64 KiB for the HPACK table and header
list, 256 server-initiated streams, 65,535 bytes for initial stream flow
control, and 65,536 bytes per frame. Smaller valid settings are honored.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>headerTableSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HPACK dynamic table size.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>enablePush</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether server push is enabled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>initialWindowSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Stream-level flow-control allowance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>maxFrameSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum frame payload size.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>maxConcurrentStreams</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum peer-initiated concurrent streams.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>maxHeaderListSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum header list size.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>enableConnectProtocol</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>RFC 8441 extended CONNECT. Passing <code>true</code> to <code>connect()</code> is rejected with <code>ERR_NOT_IMPLEMENTED</code> on both engines; a server advertises support with <code>createServer({ settings: { enableConnectProtocol: true } })</code> instead.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### DefaultSettings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DefaultSettings <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#settings">Settings</a> {
  maxHeaderSize: <span class="vael-tok-kw">number</span>;
  enablePush: <span class="vael-tok-kw">boolean</span>;
  enableConnectProtocol: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Default settings returned by `getDefaultSettings()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxHeaderSize</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Alias for <code>maxHeaderListSize</code>, kept for Node parity.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>enablePush</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether server push is enabled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>enableConnectProtocol</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether extended CONNECT is enabled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### ClientSessionOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>protocol</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Protocol used when the authority does not include a scheme.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>host</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Override the authority host.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Override the authority port.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>servername</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>TLS SNI name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>rejectUnauthorized</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Verify the peer certificate (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>ca</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>)[]</code></td><td>Custom CA certificate PEM (or list of PEMs).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>cert</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>)[]</code></td><td>Client certificate PEM (or list of PEMs).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Client private key PEM.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>minVersion</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Minimum TLS version (<code>&quot;TLSv1.2&quot;</code> or <code>&quot;TLSv1.3&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>maxVersion</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Maximum TLS version (<code>&quot;TLSv1.2&quot;</code> or <code>&quot;TLSv1.3&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>ALPNProtocols</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>ALPN protocols. Both transports force <code>[&quot;h2&quot;]</code> for the client and need the peer to select it; other values are ignored.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>settings</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#settings">Settings</a></code></td><td>Initial HTTP/2 settings, applied during the connection handshake.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>createConnection</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span></code></td><td>Not supported yet.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### ClientSessionRequestOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ClientSessionRequestOptions {
  endStream?: <span class="vael-tok-kw">boolean</span>;
  waitForTrailers?: <span class="vael-tok-kw">boolean</span>;
  weight?: <span class="vael-tok-kw">number</span>;
  exclusive?: <span class="vael-tok-kw">boolean</span>;
  parent?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `session.request()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>endStream</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>End the request stream immediately after sending the headers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>waitForTrailers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Request weight; accepted for parity (HTTP/2 prioritization is not applied).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>weight</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Request weight; accepted for parity (HTTP/2 prioritization is not applied).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>exclusive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Request weight; accepted for parity (HTTP/2 prioritization is not applied).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>parent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Request weight; accepted for parity (HTTP/2 prioritization is not applied).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### Http2SessionSocket

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>encrypted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the transport is encrypted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>alpnProtocol</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span></code></td><td><code>&quot;h2&quot;</code> for TLS; <code>&quot;h2c&quot;</code> (server) or <code>false</code> (client) for plaintext.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>remoteAddress</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote address, when known.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>remotePort</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Remote port, when known.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>localAddress</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local address, when known.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>localPort</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Local port, when known.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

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

### Http2SessionState

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Http2SessionState {
  effectiveLocalWindowSize: <span class="vael-tok-kw">number</span>;
  effectiveRecvDataLength: <span class="vael-tok-kw">number</span>;
  nextStreamID: <span class="vael-tok-kw">number</span>;
  localWindowSize: <span class="vael-tok-kw">number</span>;
  lastProcStreamID: <span class="vael-tok-kw">number</span>;
  remoteWindowSize: <span class="vael-tok-kw">number</span>;
  deflateDynamicTableSize: <span class="vael-tok-kw">number</span>;
  inflateDynamicTableSize: <span class="vael-tok-kw">number</span>;
}</code></pre>

Approximate wire state exposed by `session.state`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>effectiveLocalWindowSize</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>effectiveRecvDataLength</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>nextStreamID</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>localWindowSize</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>lastProcStreamID</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>remoteWindowSize</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>deflateDynamicTableSize</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>inflateDynamicTableSize</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### Http2StreamState

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Http2StreamState {
  id: <span class="vael-tok-kw">number</span>;
  weight: <span class="vael-tok-kw">number</span>;
  sumDependencyWeight: <span class="vael-tok-kw">number</span>;
  localWindowSize: <span class="vael-tok-kw">number</span>;
  localClose: <span class="vael-tok-kw">boolean</span>;
  remoteClose: <span class="vael-tok-kw">boolean</span>;
  state: <span class="vael-tok-kw">number</span>;
}</code></pre>

Connection state exposed by `stream.state`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>id</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>weight</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>sumDependencyWeight</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>localWindowSize</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>localClose</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>remoteClose</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>state</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### Http2Stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Http2Stream <span class="vael-tok-kw">extends</span> StreamDuplex { }</code></pre>

The `node:stream` `Duplex` surface exposed by an HTTP/2 stream.

### Http2FileOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Http2FileOptions {
  offset?: <span class="vael-tok-kw">number</span>;
  length?: <span class="vael-tok-kw">number</span>;
  autoClose?: <span class="vael-tok-kw">boolean</span>;
  statCheck?: (stat: import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).Stats, headers: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>) =&gt; <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">void</span>;
  onError?: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

Range and ownership options for file-backed responses.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Starting byte offset (default <code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to send (default: from <code>offset</code> to EOF).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>autoClose</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Close <code>fd</code> when a descriptor-backed stream ends (default <code>false</code>). <code>respondWithFile()</code> always owns and closes the descriptor it opens.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>statCheck</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(stat: import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).Stats, headers: <a class="vael-type-link" href="#outgoinghttpheaders">OutgoingHttpHeaders</a>) =&gt; <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">void</span></code></td><td>Called with the opened descriptor's <code>fs.Stats</code> and the response headers before the body is streamed. Return <code>false</code> to abort the response. Non-regular files (directories, FIFOs, devices) are rejected first.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>onError</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Receives open/stat/read errors instead of destroying the stream. Without it the error is forwarded to <code>stream.destroy(error)</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### Http2ServerRequest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Http2ServerRequest <span class="vael-tok-kw">extends</span> StreamReadable { }</code></pre>

Readable body of a server request.

### Http2ServerResponse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Http2ServerResponse <span class="vael-tok-kw">extends</span> StreamWritable { }</code></pre>

Writable body of the server response.

## Type Aliases

### OutgoingHttpHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> OutgoingHttpHeader = <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Header values accepted by `session.request()`.

### OutgoingHttpHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> OutgoingHttpHeaders =
  <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#outgoinghttpheader">OutgoingHttpHeader</a> | <span class="vael-tok-kw">undefined</span>&gt; &amp; {
    [sensitiveHeaders]?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  };</code></pre>

Outgoing HTTP/2 request header dictionary, including pseudo-headers.
Assign ordinary header names to sensitiveHeaders to prevent dynamic
HPACK table indexing for their non-static values. Pseudo-headers are rejected.

### IncomingHttpHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> IncomingHttpHeaders = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>&gt;;</code></pre>

Parsed incoming HTTP/2 header map. `:status` is numeric.

## Constants

### sensitiveHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> sensitiveHeaders: unique <span class="vael-tok-kw">symbol</span>;</code></pre>

Symbol used to mark outgoing request headers as sensitive. V8 encodes every
marked name as never-indexed. Lite (`simoom-hpack 0.2.0`) guarantees
never-indexed encoding only for `authorization`, `proxy-authorization`,
`cookie`, and `set-cookie`; other marked names may be indexed by the HPACK
encoder.

### constants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> constants: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>&gt;;</code></pre>

The 240 `http2.constants` values provided by this runtime (`HTTP2_HEADER_*`, `HTTP2_METHOD_*`, `HTTP_STATUS_*`, `NGHTTP2_*`, and numeric limit/flag constants).

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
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
