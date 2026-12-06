---
title: "node:tls"
description: "Node-compatible TLS/SSL encrypted sockets, servers, and certificate utilities (`node:tls`)."
---

Node-compatible TLS/SSL encrypted sockets, servers, and certificate utilities
(`node:tls`).

Available in `vjs` only (not available in `vjs-lite`). Enabled by default
unless `--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:tls"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default in <code>vjs</code>; absent in <code>vjs-lite</code>; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { DEFAULT_MIN_VERSION, getCiphers } from "node:tls";

console.log(DEFAULT_MIN_VERSION, getCiphers().length);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#checkserveridentity"><div class="vael-api-toc-name"><code>checkServerIdentity</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Verify that <code>cert</code> is valid for <code>hostname</code> according to RFC 6125 / SAN rules.</div></a>
<a class="vael-api-toc-item" href="#connect"><div class="vael-api-toc-name"><code>connect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Open an encrypted TLS client connection using <code>options</code>.</div></a>
<a class="vael-api-toc-item" href="#createsecurecontext"><div class="vael-api-toc-name"><code>createSecureContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a reusable <code>SecureContext</code> from PEM certificates, keys, and TLS policy.</div></a>
<a class="vael-api-toc-item" href="#createserver"><div class="vael-api-toc-name"><code>createServer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a new TLS <code>Server</code>.</div></a>
<a class="vael-api-toc-item" href="#getciphers"><div class="vael-api-toc-name"><code>getCiphers</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the list of supported TLS cipher suite names in lowercase.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#tlssocket"><div class="vael-api-toc-name"><code>TLSSocket</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Encrypted duplex TLS socket wrapping a TCP or duplex stream.</div></a>
<a class="vael-api-toc-item" href="#server"><div class="vael-api-toc-name"><code>Server</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">TLS-enabled TCP server accepting inbound <code>TLSSocket</code> connections.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (8)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#peercertificate"><div class="vael-api-toc-name"><code>PeerCertificate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Decoded X.509 certificate metadata returned by <code>TLSSocket.getPeerCertificate()</code>.</div></a>
<a class="vael-api-toc-item" href="#detailedpeercertificate"><div class="vael-api-toc-name"><code>DetailedPeerCertificate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Peer certificate including the issuing certificate chain when <code>detailed: true</code>.</div></a>
<a class="vael-api-toc-item" href="#ciphernameandprotocol"><div class="vael-api-toc-name"><code>CipherNameAndProtocol</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Negotiated TLS cipher suite and protocol details.</div></a>
<a class="vael-api-toc-item" href="#securecontext"><div class="vael-api-toc-name"><code>SecureContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Opaque secure context object created by <code>createSecureContext()</code>.</div></a>
<a class="vael-api-toc-item" href="#securecontextoptions"><div class="vael-api-toc-name"><code>SecureContextOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>createSecureContext()</code>.</div></a>
<a class="vael-api-toc-item" href="#tlssocketoptions"><div class="vael-api-toc-name"><code>TLSSocketOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new TLSSocket(socket, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#tlsoptions"><div class="vael-api-toc-name"><code>TlsOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>createServer()</code> and <code>new Server()</code>.</div></a>
<a class="vael-api-toc-item" href="#connectionoptions"><div class="vael-api-toc-name"><code>ConnectionOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>tls.connect()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#secureversion"><div class="vael-api-toc-name"><code>SecureVersion</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Supported TLS protocol version identifiers.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default_ciphers"><div class="vael-api-toc-name"><code>DEFAULT_CIPHERS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default cipher suite specification string.</div></a>
<a class="vael-api-toc-item" href="#default_ecdh_curve"><div class="vael-api-toc-name"><code>DEFAULT_ECDH_CURVE</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default ECDH curve name.</div></a>
<a class="vael-api-toc-item" href="#default_max_version"><div class="vael-api-toc-name"><code>DEFAULT_MAX_VERSION</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default maximum supported TLS version.</div></a>
<a class="vael-api-toc-item" href="#default_min_version"><div class="vael-api-toc-name"><code>DEFAULT_MIN_VERSION</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default minimum supported TLS version.</div></a>
<a class="vael-api-toc-item" href="#rootcertificates"><div class="vael-api-toc-name"><code>rootCertificates</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Bundled PEM-encoded root CA certificates trusted by default.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:tls</code> API.</div></a>
</div></div>
</div>

## Functions

### checkServerIdentity

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> checkServerIdentity(hostname: <span class="vael-tok-kw">string</span>, cert: <a class="vael-type-link" href="#peercertificate">PeerCertificate</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Verify that `cert` is valid for `hostname` according to RFC 6125 / SAN rules.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Expected server hostname or IP address.</td></tr><tr><td><code>cert</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#peercertificate">PeerCertificate</a></code></td><td>Peer certificate metadata to verify.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">undefined</span></code> — <code>undefined</code> when valid, or an <code>Error</code> describing the mismatch.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { checkServerIdentity, connect } from "node:tls";

const socket = connect(443, "example.com", () => {
  const err = checkServerIdentity("example.com", socket.getPeerCertificate());
  console.log(err === undefined);
});
```

### connect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connect(
  options: <a class="vael-type-link" href="#connectionoptions">ConnectionOptions</a>,
  secureConnectListener?: () =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#tlssocket">TLSSocket</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connect(
  port: <span class="vael-tok-kw">number</span>,
  host?: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#connectionoptions">ConnectionOptions</a>,
  secureConnectListener?: () =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#tlssocket">TLSSocket</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connect(
  port: <span class="vael-tok-kw">number</span>,
  options?: <a class="vael-type-link" href="#connectionoptions">ConnectionOptions</a>,
  secureConnectListener?: () =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#tlssocket">TLSSocket</a>;</code></pre>

Open an encrypted TLS client connection using `options`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>connect(options, secureConnectListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#connectionoptions">ConnectionOptions</a></code></td><td>TLS connection options.</td></tr><tr><td><code>secureConnectListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional <code>&quot;secureConnect&quot;</code> listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#tlssocket">TLSSocket</a></code> — Connected <code>TLSSocket</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>connect(port, host?, options?, secureConnectListener?)</code></div><p>Open an encrypted TLS client connection to <code>port</code> and optional <code>host</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Remote TCP port.</td></tr><tr><td><code>host</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote hostname or IP address.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#connectionoptions">ConnectionOptions</a></code></td><td>Optional TLS connection options.</td></tr><tr><td><code>secureConnectListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional <code>&quot;secureConnect&quot;</code> listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#tlssocket">TLSSocket</a></code> — Connected <code>TLSSocket</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>connect(port, options?, secureConnectListener?)</code></div><p>Open an encrypted TLS client connection to <code>port</code> on localhost with <code>options</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Remote TCP port.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#connectionoptions">ConnectionOptions</a></code></td><td>Optional TLS connection options.</td></tr><tr><td><code>secureConnectListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional <code>&quot;secureConnect&quot;</code> listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#tlssocket">TLSSocket</a></code> — Connected <code>TLSSocket</code>.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { connect } from "node:tls";

const socket = connect({ host: "example.com", port: 443, servername: "example.com" }, () => {
  console.log("authorized:", socket.authorized);
  socket.end();
});
```

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com", { minVersion: "TLSv1.2" }, () => {
  console.log(socket.getProtocol());
});
```

```ts
import { connect } from "node:tls";

const socket = connect(8443, { rejectUnauthorized: false }, () => {
  socket.end("hello\n");
});
```

### createSecureContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createSecureContext(options?: <a class="vael-type-link" href="#securecontextoptions">SecureContextOptions</a>): <a class="vael-type-link" href="#securecontext">SecureContext</a>;</code></pre>

Create a reusable `SecureContext` from PEM certificates, keys, and TLS policy.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#securecontextoptions">SecureContextOptions</a></code></td><td>Secure context configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#securecontext">SecureContext</a></code> — Initialized <code>SecureContext</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSecureContext } from "node:tls";

const ctx = createSecureContext({ minVersion: "TLSv1.2", maxVersion: "TLSv1.3" });
console.log(ctx.context !== undefined);
```

### createServer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createServer(secureConnectionListener?: (socket: <a class="vael-type-link" href="#tlssocket">TLSSocket</a>) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#server">Server</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createServer(
  options: <a class="vael-type-link" href="#tlsoptions">TlsOptions</a>,
  secureConnectionListener?: (socket: <a class="vael-type-link" href="#tlssocket">TLSSocket</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#server">Server</a>;</code></pre>

Create a new TLS `Server`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>createServer(secureConnectionListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>secureConnectionListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(socket: <a class="vael-type-link" href="#tlssocket">TLSSocket</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional <code>&quot;secureConnection&quot;</code> listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#server">Server</a></code> — New <code>tls.Server</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>createServer(options, secureConnectionListener?)</code></div><p>Create a new TLS <code>Server</code> with explicit <code>options</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#tlsoptions">TlsOptions</a></code></td><td>TLS server configuration.</td></tr><tr><td><code>secureConnectionListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(socket: <a class="vael-type-link" href="#tlssocket">TLSSocket</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional <code>&quot;secureConnection&quot;</code> listener.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#server">Server</a></code> — New <code>tls.Server</code> instance.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createServer } from "node:tls";

const server = createServer((socket) => {
  socket.end("connected\n");
});
```

```ts
import { createServer } from "node:tls";

const server = createServer({ key: "...", cert: "...", minVersion: "TLSv1.2" }, (socket) => {
  socket.end("ok\n");
});
server.listen(0, "127.0.0.1");
```

### getCiphers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getCiphers(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return the list of supported TLS cipher suite names in lowercase.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of cipher suite names.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getCiphers } from "node:tls";

console.log(getCiphers().slice(0, 5));
```

## Classes

### TLSSocket

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> TLSSocket {
  <span class="vael-tok-kw">readonly</span> encrypted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> authorized: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> authorizationError?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>;
  <span class="vael-tok-kw">readonly</span> alpnProtocol: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> servername?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span>;
  <span class="vael-tok-kw">readonly</span> localAddress?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> localPort?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> remoteAddress?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> remotePort?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> destroyed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> readable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> writable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">constructor</span>(socket: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#tlssocketoptions">TLSSocketOptions</a>);
  getPeerCertificate(detailed: <span class="vael-tok-kw">true</span>): <a class="vael-type-link" href="#detailedpeercertificate">DetailedPeerCertificate</a>;
  getPeerCertificate(detailed?: <span class="vael-tok-kw">false</span>): <a class="vael-type-link" href="#peercertificate">PeerCertificate</a>;
  getPeerCertificate(detailed?: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link" href="#peercertificate">PeerCertificate</a> | <a class="vael-type-link" href="#detailedpeercertificate">DetailedPeerCertificate</a>;
  getCipher(): <a class="vael-type-link" href="#ciphernameandprotocol">CipherNameAndProtocol</a>;
  getProtocol(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  getSession(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">undefined</span>;
  renegotiate(
      options: { rejectUnauthorized?: <span class="vael-tok-kw">boolean</span>; requestCert?: <span class="vael-tok-kw">boolean</span> },
      callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">undefined</span>;
  setMaxSendFragment(size: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;
  setTimeout(timeout: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  write(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  end(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;
  pause(): <span class="vael-tok-kw">this</span>;
  resume(): <span class="vael-tok-kw">this</span>;
  setEncoding(encoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
  [Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;;
}</code></pre>

Encrypted duplex TLS socket wrapping a TCP or duplex stream.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(socket: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#tlssocketoptions">TLSSocketOptions</a>);</code></pre>

Wrap an existing stream or socket in TLS encryption.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>socket</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Underlying TCP socket or duplex stream.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#tlssocketoptions">TLSSocketOptions</a></code></td><td>Optional TLS socket configuration.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Socket } from "node:net";
import { TLSSocket } from "node:tls";

const raw = new Socket();
const tlsSocket = new TLSSocket(raw, { servername: "example.com" });
console.log(tlsSocket.encrypted); // true
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>encrypted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Always <code>true</code> for a <code>TLSSocket</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>authorized</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> if the peer certificate passed verification.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>authorizationError</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Error describing why peer verification failed, if unauthorized.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>alpnProtocol</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span> | <span class="vael-tok-kw">null</span></code></td><td>Negotiated ALPN protocol string, <code>false</code>, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>servername</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span></code></td><td>Requested SNI server name, if present.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>localAddress</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bound local IP address.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>localPort</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Bound local port.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>remoteAddress</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote peer IP address.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>remotePort</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Remote peer port.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>destroyed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>destroy()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>readable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the socket is readable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>writable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the socket is writable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### TLSSocket.getPeerCertificate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getPeerCertificate(detailed: <span class="vael-tok-kw">true</span>): <a class="vael-type-link" href="#detailedpeercertificate">DetailedPeerCertificate</a>;
getPeerCertificate(detailed?: <span class="vael-tok-kw">false</span>): <a class="vael-type-link" href="#peercertificate">PeerCertificate</a>;
getPeerCertificate(detailed?: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link" href="#peercertificate">PeerCertificate</a> | <a class="vael-type-link" href="#detailedpeercertificate">DetailedPeerCertificate</a>;</code></pre>

Return the peer certificate object (or `{}` if none).

Return the peer certificate object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>detailed</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">true</span> | <span class="vael-tok-kw">false</span> | <span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#detailedpeercertificate">DetailedPeerCertificate</a></code></li><li><code class="vael-type-inline"><a class="vael-type-link" href="#peercertificate">PeerCertificate</a></code></li><li><code class="vael-type-inline"><a class="vael-type-link" href="#peercertificate">PeerCertificate</a> | <a class="vael-type-link" href="#detailedpeercertificate">DetailedPeerCertificate</a></code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com", () => {
  const cert = socket.getPeerCertificate(true);
  console.log(cert.subject, cert.issuerCertificate?.subject);
});
```

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com", () => {
  console.log(socket.getPeerCertificate().fingerprint256);
});
```

#### TLSSocket.getCipher

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getCipher(): <a class="vael-type-link" href="#ciphernameandprotocol">CipherNameAndProtocol</a>;</code></pre>

Return negotiated cipher suite and TLS version details.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#ciphernameandprotocol">CipherNameAndProtocol</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com", () => {
  const cipher = socket.getCipher();
  console.log(cipher.name, cipher.version);
});
```

#### TLSSocket.getProtocol

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getProtocol(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the negotiated TLS protocol string (for example `"TLSv1.3"`), or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com", () => {
  console.log(socket.getProtocol());
});
```

#### TLSSocket.getSession

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getSession(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return serialized TLS session data, if available.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com");
socket.on("session", () => {
  console.log(socket.getSession()?.byteLength);
});
```

#### TLSSocket.renegotiate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>renegotiate(
  options: { rejectUnauthorized?: <span class="vael-tok-kw">boolean</span>; requestCert?: <span class="vael-tok-kw">boolean</span> },
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Initiate TLS renegotiation where supported.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline">{ rejectUnauthorized?: <span class="vael-tok-kw">boolean</span>; requestCert?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com", () => {
  socket.renegotiate({ rejectUnauthorized: true }, (err) => {
    if (err) console.error(err);
  });
});
```

#### TLSSocket.setMaxSendFragment

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setMaxSendFragment(size: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Configure maximum plaintext fragment size per TLS record.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com");
socket.setMaxSendFragment(1024);
```

#### TLSSocket.setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setTimeout(timeout: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set socket inactivity timeout in milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeout</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com");
socket.setTimeout(5000, () => socket.destroy());
```

#### TLSSocket.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
write(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Write encrypted data to the socket.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>write(chunk, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>write(chunk, encoding, callback?)</code></div><p>Write string data with encoding to the socket.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com", () => {
  socket.write("GET / HTTP/1.1\r\nHost: example.com\r\n\r\n");
});
```

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com", () => {
  socket.write("PING\r\n", "utf8", () => console.log("sent"));
});
```

#### TLSSocket.end

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
end(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Half-close the TLS socket.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>end(callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>end(chunk, callback?)</code></div><p>Write a final chunk and half-close the TLS socket.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com", () => {
  socket.end();
});
```

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com", () => {
  socket.end("QUIT\r\n", () => console.log("closed"));
});
```

#### TLSSocket.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Destroy the TLS socket immediately.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com");
socket.destroy();
```

#### TLSSocket.pause

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pause(): <span class="vael-tok-kw">this</span>;</code></pre>

Pause `"data"` event emission.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com");
socket.pause();
```

#### TLSSocket.resume

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resume(): <span class="vael-tok-kw">this</span>;</code></pre>

Resume `"data"` event emission.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com");
socket.pause().resume();
```

#### TLSSocket.setEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setEncoding(encoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set encoding for decoded `"data"` chunks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com");
socket.setEncoding("utf8");
```

#### TLSSocket.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com");
socket.on("data", (chunk) => console.log(chunk));
```

#### TLSSocket.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com");
socket.once("secureConnect", () => console.log("TLS ready"));
```

#### TLSSocket.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com");
const onData = (chunk: unknown) => console.log(chunk);
socket.on("data", onData).off("data", onData);
```

#### TLSSocket.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously emit an event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com");
socket.on("custom", (msg) => console.log(msg));
socket.emit("custom", "ready");
```

#### TLSSocket.[Symbol.asyncIterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;;</code></pre>

Iterate asynchronously over decrypted chunks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "node:tls";

const socket = connect(443, "example.com");
for await (const chunk of socket) {
  console.log(chunk);
}
```

### Server

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Server {
  <span class="vael-tok-kw">readonly</span> listening: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">constructor</span>(secureConnectionListener?: (socket: <a class="vael-type-link" href="#tlssocket">TLSSocket</a>) =&gt; <span class="vael-tok-kw">void</span>);
  <span class="vael-tok-kw">constructor</span>(
      options: <a class="vael-type-link" href="#tlsoptions">TlsOptions</a>,
      secureConnectionListener?: (socket: <a class="vael-type-link" href="#tlssocket">TLSSocket</a>) =&gt; <span class="vael-tok-kw">void</span>,
    );
  listen(port?: <span class="vael-tok-kw">number</span>, hostname?: <span class="vael-tok-kw">string</span>, listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  listen(port?: <span class="vael-tok-kw">number</span>, listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  listen(options: { port?: <span class="vael-tok-kw">number</span>; host?: <span class="vael-tok-kw">string</span>; backlog?: <span class="vael-tok-kw">number</span>; path?: <span class="vael-tok-kw">string</span> }, listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  close(callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  address(): { address: <span class="vael-tok-kw">string</span>; family: <span class="vael-tok-kw">string</span>; port: <span class="vael-tok-kw">number</span> } | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  addContext(hostname: <span class="vael-tok-kw">string</span>, context: <a class="vael-type-link" href="#securecontextoptions">SecureContextOptions</a>): <span class="vael-tok-kw">void</span>;
  setSecureContext(options: <a class="vael-type-link" href="#securecontextoptions">SecureContextOptions</a>): <span class="vael-tok-kw">void</span>;
  getTicketKeys(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  setTicketKeys(keys: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">void</span>;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

TLS-enabled TCP server accepting inbound `TLSSocket` connections.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(secureConnectionListener?: (socket: <a class="vael-type-link" href="#tlssocket">TLSSocket</a>) =&gt; <span class="vael-tok-kw">void</span>);
<span class="vael-tok-kw">constructor</span>(
  options: <a class="vael-type-link" href="#tlsoptions">TlsOptions</a>,
  secureConnectionListener?: (socket: <a class="vael-type-link" href="#tlssocket">TLSSocket</a>) =&gt; <span class="vael-tok-kw">void</span>,
);</code></pre>

Construct a `tls.Server` with an optional `"secureConnection"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>new Server(secureConnectionListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>secureConnectionListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(socket: <a class="vael-type-link" href="#tlssocket">TLSSocket</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked with each authenticated <code>TLSSocket</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>new Server(options, secureConnectionListener?)</code></div><p>Construct a <code>tls.Server</code> with explicit <code>options</code> and optional listener.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#tlsoptions">TlsOptions</a></code></td><td>TLS server certificates and handshake options.</td></tr><tr><td><code>secureConnectionListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(socket: <a class="vael-type-link" href="#tlssocket">TLSSocket</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked with each authenticated <code>TLSSocket</code>.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Server } from "node:tls";

const server = new Server((socket) => {
  socket.end("hello\n");
});
```

```ts
import { Server } from "node:tls";

const server = new Server({ key: "...", cert: "..." }, (socket) => {
  socket.end("secure\n");
});
server.listen(0, "127.0.0.1");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>listening</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> while the server is listening.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Server.listen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>listen(port?: <span class="vael-tok-kw">number</span>, hostname?: <span class="vael-tok-kw">string</span>, listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
listen(port?: <span class="vael-tok-kw">number</span>, listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
listen(options: { port?: <span class="vael-tok-kw">number</span>; host?: <span class="vael-tok-kw">string</span>; backlog?: <span class="vael-tok-kw">number</span>; path?: <span class="vael-tok-kw">string</span> }, listeningListener?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Start listening for TLS connections on `port`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>listen(port?, hostname?, listeningListener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>hostname</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listeningListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>listen(port?, listeningListener?)</code></div><p>Start listening on <code>port</code> with optional listener.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listeningListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>listen(options, listeningListener?)</code></div><p>Start listening using explicit options.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline">{ port?: <span class="vael-tok-kw">number</span>; host?: <span class="vael-tok-kw">string</span>; backlog?: <span class="vael-tok-kw">number</span>; path?: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listeningListener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createServer } from "node:tls";

const server = createServer({ key: "...", cert: "..." });
server.listen(8443, "127.0.0.1", () => console.log("listening"));
```

```ts
import { createServer } from "node:tls";

const server = createServer({ key: "...", cert: "..." });
server.listen({ port: 0, host: "127.0.0.1" }, () => console.log(server.address()));
```

#### Server.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Stop accepting new TLS connections.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:tls";

const server = createServer({ key: "...", cert: "..." }).listen(0);
server.close(() => console.log("closed"));
```

#### Server.address

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>address(): { address: <span class="vael-tok-kw">string</span>; family: <span class="vael-tok-kw">string</span>; port: <span class="vael-tok-kw">number</span> } | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return bound local address metadata or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ address: <span class="vael-tok-kw">string</span>; family: <span class="vael-tok-kw">string</span>; port: <span class="vael-tok-kw">number</span> } | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:tls";

const server = createServer({ key: "...", cert: "..." }).listen(0, "127.0.0.1", () => {
  console.log(server.address());
});
```

#### Server.addContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>addContext(hostname: <span class="vael-tok-kw">string</span>, context: <a class="vael-type-link" href="#securecontextoptions">SecureContextOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Register an SNI hostname-specific `SecureContextOptions`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>context</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#securecontextoptions">SecureContextOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:tls";

const server = createServer({ key: "...", cert: "..." });
server.addContext("api.example.com", { key: "...", cert: "..." });
```

#### Server.setSecureContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setSecureContext(options: <a class="vael-type-link" href="#securecontextoptions">SecureContextOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Replace the server's default TLS credentials and options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#securecontextoptions">SecureContextOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:tls";

const server = createServer({ key: "...", cert: "..." });
server.setSecureContext({ key: "...", cert: "..." });
```

#### Server.getTicketKeys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getTicketKeys(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Return the current 48-byte TLS session ticket keys.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:tls";

const server = createServer({ key: "...", cert: "..." });
const keys = server.getTicketKeys();
console.log(keys.byteLength); // 48
```

#### Server.setTicketKeys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setTicketKeys(keys: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Replace the 48-byte TLS session ticket keys.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>keys</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:tls";

const server = createServer({ key: "...", cert: "..." });
server.setTicketKeys(new Uint8Array(48));
```

#### Server.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Keep the event loop active while listening.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:tls";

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
import { createServer } from "node:tls";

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
import { createServer } from "node:tls";

const server = createServer({ key: "...", cert: "..." });
server.on("secureConnection", (socket) => socket.end("ok\n"));
```

#### Server.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:tls";

const server = createServer({ key: "...", cert: "..." });
server.once("listening", () => console.log("TLS server listening"));
```

#### Server.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove an event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:tls";

const server = createServer({ key: "...", cert: "..." });
const onErr = (err: Error) => console.error(err);
server.on("tlsClientError", onErr).off("tlsClientError", onErr);
```

#### Server.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously emit an event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:tls";

const server = createServer({ key: "...", cert: "..." });
server.on("keylog", (line) => console.log(line));
server.emit("keylog", new Uint8Array());
```

#### Server.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the server asynchronously when disposed via `await using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createServer } from "node:tls";

{
  await using server = createServer({ key: "...", cert: "..." }).listen(0);
  console.log(server.address());
}
```

## Interfaces

### PeerCertificate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PeerCertificate {
  subject: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]&gt;;
  issuer: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]&gt;;
  subjectaltname?: <span class="vael-tok-kw">string</span>;
  infoAccess?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>[]&gt;;
  valid_from: <span class="vael-tok-kw">string</span>;
  valid_to: <span class="vael-tok-kw">string</span>;
  fingerprint: <span class="vael-tok-kw">string</span>;
  fingerprint256: <span class="vael-tok-kw">string</span>;
  fingerprint512?: <span class="vael-tok-kw">string</span>;
  serialNumber: <span class="vael-tok-kw">string</span>;
  raw: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
}</code></pre>

Decoded X.509 certificate metadata returned by `TLSSocket.getPeerCertificate()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>subject</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]&gt;</code></td><td>Certificate subject distinguished-name fields.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>issuer</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]&gt;</code></td><td>Certificate issuer distinguished-name fields.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>subjectaltname</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Comma-separated Subject Alternative Name entries.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>infoAccess</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>[]&gt;</code></td><td>Authority Information Access URIs keyed by extension name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>valid_from</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validity start date string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>valid_to</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validity expiration date string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>fingerprint</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SHA-1 fingerprint string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>fingerprint256</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SHA-256 fingerprint string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>fingerprint512</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SHA-512 fingerprint string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>serialNumber</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hexadecimal certificate serial number.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>raw</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Raw DER-encoded certificate bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### DetailedPeerCertificate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DetailedPeerCertificate <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#peercertificate">PeerCertificate</a> {
  issuerCertificate: <a class="vael-type-link" href="#detailedpeercertificate">DetailedPeerCertificate</a>;
}</code></pre>

Peer certificate including the issuing certificate chain when `detailed: true`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>issuerCertificate</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#detailedpeercertificate">DetailedPeerCertificate</a></code></td><td>Issuing CA certificate in the verified chain.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### CipherNameAndProtocol

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CipherNameAndProtocol {
  name: <span class="vael-tok-kw">string</span>;
  standardName: <span class="vael-tok-kw">string</span>;
  version: <span class="vael-tok-kw">string</span>;
}</code></pre>

Negotiated TLS cipher suite and protocol details.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>OpenSSL-style cipher suite name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>standardName</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>IANA standard cipher suite name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>version</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Negotiated TLS protocol version string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SecureContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SecureContext {
  context: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Opaque secure context object created by `createSecureContext()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>context</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Internal secure context handle.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SecureContextOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SecureContextOptions {
  ca?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  cert?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  key?:
      | <span class="vael-tok-kw">string</span>
      | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
      | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | { pem: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>; passphrase?: <span class="vael-tok-kw">string</span> }&gt;;
  passphrase?: <span class="vael-tok-kw">string</span>;
  pfx?:
      | <span class="vael-tok-kw">string</span>
      | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
      | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | { buf: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>; passphrase?: <span class="vael-tok-kw">string</span> }&gt;;
  ciphers?: <span class="vael-tok-kw">string</span>;
  ecdhCurve?: <span class="vael-tok-kw">string</span>;
  minVersion?: <a class="vael-type-link" href="#secureversion">SecureVersion</a>;
  maxVersion?: <a class="vael-type-link" href="#secureversion">SecureVersion</a>;
  secureProtocol?: <span class="vael-tok-kw">string</span>;
  honorCipherOrder?: <span class="vael-tok-kw">boolean</span>;
  ALPNProtocols?: <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>[] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  sessionTimeout?: <span class="vael-tok-kw">number</span>;
  ticketKeys?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  crl?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  dhparam?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  sigalgs?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Options accepted by `createSecureContext()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>ca</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Trusted CA certificates (PEM string or bytes).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cert</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Certificate chain(s) in PEM format.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">| <span class="vael-tok-kw">string</span>
      | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
      | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | { pem: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>; passphrase?: <span class="vael-tok-kw">string</span> }&gt;</code></td><td>Private key(s) in PEM format.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>passphrase</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Passphrase protecting encrypted private keys or PKCS#12 bundles.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>pfx</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">| <span class="vael-tok-kw">string</span>
      | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
      | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | { buf: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>; passphrase?: <span class="vael-tok-kw">string</span> }&gt;</code></td><td>PKCS#12 certificate/key bundle(s).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ciphers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Cipher suite specification string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ecdhCurve</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Named ECDH curve(s).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>minVersion</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#secureversion">SecureVersion</a></code></td><td>Minimum allowed TLS version.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxVersion</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#secureversion">SecureVersion</a></code></td><td>Maximum allowed TLS version.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>secureProtocol</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Legacy SSL/TLS method identifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>honorCipherOrder</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Prefer server cipher order when negotiating.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ALPNProtocols</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>[] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Advertised ALPN protocol names.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>sessionTimeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>TLS session timeout in seconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ticketKeys</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>48-byte TLS session ticket encryption keys.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>crl</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Certificate revocation list(s) in PEM format.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>dhparam</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Diffie-Hellman parameters in PEM format.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>sigalgs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Supported signature algorithms list.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### TLSSocketOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TLSSocketOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#securecontextoptions">SecureContextOptions</a> {
  isServer?: <span class="vael-tok-kw">boolean</span>;
  server?: <a class="vael-type-link" href="#server">Server</a>;
  requestCert?: <span class="vael-tok-kw">boolean</span>;
  rejectUnauthorized?: <span class="vael-tok-kw">boolean</span>;
  SNICallback?: (
      servername: <span class="vael-tok-kw">string</span>,
      cb: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, ctx?: <a class="vael-type-link" href="#securecontext">SecureContext</a>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span>;
  session?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  requestOCSP?: <span class="vael-tok-kw">boolean</span>;
  secureContext?: <a class="vael-type-link" href="#securecontext">SecureContext</a>;
}</code></pre>

Options accepted by `new TLSSocket(socket, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>isServer</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Configure socket in TLS server mode when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>server</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#server">Server</a></code></td><td>Owning TLS server instance, if applicable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>requestCert</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Request a client certificate during handshake.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>rejectUnauthorized</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Reject peers whose certificate fails trust verification (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>SNICallback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(
      servername: <span class="vael-tok-kw">string</span>,
      cb: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, ctx?: <a class="vael-type-link" href="#securecontext">SecureContext</a>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback selecting a <code>SecureContext</code> dynamically from SNI <code>servername</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>session</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Resumable TLS session bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>requestOCSP</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Request OCSP stapling response from peer.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>secureContext</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#securecontext">SecureContext</a></code></td><td>Pre-built <code>SecureContext</code> instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### TlsOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TlsOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#securecontextoptions">SecureContextOptions</a> {
  handshakeTimeout?: <span class="vael-tok-kw">number</span>;
  requestCert?: <span class="vael-tok-kw">boolean</span>;
  rejectUnauthorized?: <span class="vael-tok-kw">boolean</span>;
  SNICallback?: (
      servername: <span class="vael-tok-kw">string</span>,
      cb: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, ctx?: <a class="vael-type-link" href="#securecontext">SecureContext</a>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span>;
  noDelay?: <span class="vael-tok-kw">boolean</span>;
  keepAlive?: <span class="vael-tok-kw">boolean</span>;
  allowHalfOpen?: <span class="vael-tok-kw">boolean</span>;
  pauseOnConnect?: <span class="vael-tok-kw">boolean</span>;
  secureContext?: <a class="vael-type-link" href="#securecontext">SecureContext</a>;
}</code></pre>

Options accepted by `createServer()` and `new Server()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>handshakeTimeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>TLS handshake timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>requestCert</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Request client certificate authentication.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>rejectUnauthorized</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Reject clients without valid certificates (default <code>true</code> when <code>requestCert</code> is set).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>SNICallback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(
      servername: <span class="vael-tok-kw">string</span>,
      cb: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, ctx?: <a class="vael-type-link" href="#securecontext">SecureContext</a>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback selecting a <code>SecureContext</code> dynamically from SNI <code>servername</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>noDelay</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Disable Nagle's algorithm (<code>TCP_NODELAY</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>keepAlive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable TCP keep-alive probes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>allowHalfOpen</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Allow half-open TCP sockets.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>pauseOnConnect</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Pause accepted sockets before emitting <code>&quot;secureConnection&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>secureContext</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#securecontext">SecureContext</a></code></td><td>Pre-built <code>SecureContext</code> instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ConnectionOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ConnectionOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#securecontextoptions">SecureContextOptions</a> {
  host?: <span class="vael-tok-kw">string</span>;
  port?: <span class="vael-tok-kw">number</span>;
  path?: <span class="vael-tok-kw">string</span>;
  servername?: <span class="vael-tok-kw">string</span>;
  checkServerIdentity?: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#checkserveridentity">checkServerIdentity</a>;
  rejectUnauthorized?: <span class="vael-tok-kw">boolean</span>;
  timeout?: <span class="vael-tok-kw">number</span>;
  socket?: <span class="vael-tok-kw">unknown</span>;
  secureContext?: <a class="vael-type-link" href="#securecontext">SecureContext</a>;
  session?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
}</code></pre>

Options accepted by `tls.connect()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>host</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote hostname or IP address (default <code>&quot;localhost&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Remote TCP port (<code>0..=65535</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Unix socket or named pipe path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>servername</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SNI server name for certificate verification.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>checkServerIdentity</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#checkserveridentity">checkServerIdentity</a></code></td><td>Custom hostname/certificate verification callback.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>rejectUnauthorized</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Reject servers with invalid certificates (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Socket inactivity timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>socket</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Existing duplex socket to wrap with TLS.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>secureContext</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#securecontext">SecureContext</a></code></td><td>Pre-built <code>SecureContext</code> instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>session</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Resumable TLS session bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### SecureVersion

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SecureVersion = <span class="vael-tok-str">&quot;TLSv1.3&quot;</span> | <span class="vael-tok-str">&quot;TLSv1.2&quot;</span> | <span class="vael-tok-str">&quot;TLSv1.1&quot;</span> | <span class="vael-tok-str">&quot;TLSv1&quot;</span>;</code></pre>

Supported TLS protocol version identifiers.

## Constants

### DEFAULT_CIPHERS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEFAULT_CIPHERS: <span class="vael-tok-kw">string</span>;</code></pre>

Default cipher suite specification string.

### DEFAULT_ECDH_CURVE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEFAULT_ECDH_CURVE: <span class="vael-tok-kw">string</span>;</code></pre>

Default ECDH curve name.

### DEFAULT_MAX_VERSION

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEFAULT_MAX_VERSION: <a class="vael-type-link" href="#secureversion">SecureVersion</a>;</code></pre>

Default maximum supported TLS version.

### DEFAULT_MIN_VERSION

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEFAULT_MIN_VERSION: <a class="vael-type-link" href="#secureversion">SecureVersion</a>;</code></pre>

Default minimum supported TLS version.

### rootCertificates

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> rootCertificates: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Bundled PEM-encoded root CA certificates trusted by default.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Default cipher string. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> DEFAULT_CIPHERS: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Default ECDH curve. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> DEFAULT_ECDH_CURVE: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Default maximum TLS version. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> DEFAULT_MAX_VERSION: <a class="vael-type-link" href="#secureversion">SecureVersion</a>;
  <span class="vael-tok-cmt">/** Default minimum TLS version. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> DEFAULT_MIN_VERSION: <a class="vael-type-link" href="#secureversion">SecureVersion</a>;
  <span class="vael-tok-cmt">/** `Server` constructor. @since 0.0.0-alpha.2 */</span>
  Server: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#server">Server</a>;
  <span class="vael-tok-cmt">/** `TLSSocket` constructor. @since 0.0.0-alpha.2 */</span>
  TLSSocket: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#tlssocket">TLSSocket</a>;
  <span class="vael-tok-cmt">/** Verify certificate SAN/CN against hostname. @since 0.0.0-alpha.2 */</span>
  checkServerIdentity: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#checkserveridentity">checkServerIdentity</a>;
  <span class="vael-tok-cmt">/** Open a TLS client connection. @since 0.0.0-alpha.2 */</span>
  connect: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#connect">connect</a>;
  <span class="vael-tok-cmt">/** Create a `SecureContext`. @since 0.0.0-alpha.2 */</span>
  createSecureContext: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createsecurecontext">createSecureContext</a>;
  <span class="vael-tok-cmt">/** Create a TLS server. @since 0.0.0-alpha.2 */</span>
  createServer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createserver">createServer</a>;
  <span class="vael-tok-cmt">/** Return supported cipher suite names. @since 0.0.0-alpha.2 */</span>
  getCiphers: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getciphers">getCiphers</a>;
  <span class="vael-tok-cmt">/** Bundled root CA certificates. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> rootCertificates: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing the `node:tls` API.
