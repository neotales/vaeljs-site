---
title: "node:dgram"
description: "UDP sockets on native `vjs` and `vjs-lite`. Not available in virtual-FS-only runtimes."
---

UDP sockets on native `vjs` and `vjs-lite`. Not available in virtual-FS-only runtimes.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:dgram"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default in <code>vjs</code> and native <code>vjs-lite</code>; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">IPv4/IPv6 UDP sockets across <code>vjs</code> (cancellable Tokio readiness) and zero-Tokio native <code>vjs-lite</code> (<code>HostReactor</code>); not available on <code>wasm32</code> or in virtual-FS-only runtimes.</div>
</div>

## Example

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.on("error", (error) => {
  console.error(error);
  socket.close();
});
socket.bind(0, "127.0.0.1", () => {
  console.log(socket.address());
  socket.close();
});
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#createsocket"><div class="vael-api-toc-name"><code>createSocket</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Creates a socket and optionally registers its initial <code>&quot;message&quot;</code> listener.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#socket"><div class="vael-api-toc-name"><code>Socket</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">A UDP socket. Close it to release the handle and cancel pending work.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#socketoptions"><div class="vael-api-toc-name"><code>SocketOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#bindoptions"><div class="vael-api-toc-name"><code>BindOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#addressinfo"><div class="vael-api-toc-name"><code>AddressInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#remoteinfo"><div class="vael-api-toc-name"><code>RemoteInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sockettype"><div class="vael-api-toc-name"><code>SocketType</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#datagram"><div class="vael-api-toc-name"><code>Datagram</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Binary views use their byte offset and length; shared backing buffers are not supported.</div></a>
<a class="vael-api-toc-item" href="#socketerror"><div class="vael-api-toc-name"><code>SocketError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sendcallback"><div class="vael-api-toc-name"><code>SendCallback</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#messagelistener"><div class="vael-api-toc-name"><code>MessageListener</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Default export of <code>node:dgram</code>.</div></a>
</div></div>
</div>

## Functions

### createSocket

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createSocket(<span class="vael-tok-kw">type</span>: <a class="vael-type-link" href="#sockettype">SocketType</a> | <a class="vael-type-link" href="#socketoptions">SocketOptions</a>, callback?: <a class="vael-type-link" href="#messagelistener">MessageListener</a>): <a class="vael-type-link" href="#socket">Socket</a>;</code></pre>

Creates a socket and optionally registers its initial `"message"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sockettype">SocketType</a> | <a class="vael-type-link" href="#socketoptions">SocketOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#messagelistener">MessageListener</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#socket">Socket</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
createSocket("udp4").close();
```

## Classes

### Socket

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Socket <span class="vael-tok-kw">extends</span> EventEmitter {
  <span class="vael-tok-kw">constructor</span>(<span class="vael-tok-kw">type</span>: <a class="vael-type-link" href="#sockettype">SocketType</a> | <a class="vael-type-link" href="#socketoptions">SocketOptions</a>, callback?: <a class="vael-type-link" href="#messagelistener">MessageListener</a>);
  bind(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  bind(port?: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  bind(port?: <span class="vael-tok-kw">number</span>, address?: <span class="vael-tok-kw">string</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  bind(options: <a class="vael-type-link" href="#bindoptions">BindOptions</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  address(): <a class="vael-type-link" href="#addressinfo">AddressInfo</a>;
  send(msg: <a class="vael-type-link" href="#datagram">Datagram</a>, port: <span class="vael-tok-kw">number</span>, callback?: <a class="vael-type-link" href="#sendcallback">SendCallback</a>): <span class="vael-tok-kw">void</span>;
  send(msg: <a class="vael-type-link" href="#datagram">Datagram</a>, port: <span class="vael-tok-kw">number</span>, address?: <span class="vael-tok-kw">string</span>, callback?: <a class="vael-type-link" href="#sendcallback">SendCallback</a>): <span class="vael-tok-kw">void</span>;
  send(msg: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, offset: <span class="vael-tok-kw">number</span>, length: <span class="vael-tok-kw">number</span>, port: <span class="vael-tok-kw">number</span>, callback?: <a class="vael-type-link" href="#sendcallback">SendCallback</a>): <span class="vael-tok-kw">void</span>;
  send(msg: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, offset: <span class="vael-tok-kw">number</span>, length: <span class="vael-tok-kw">number</span>, port: <span class="vael-tok-kw">number</span>, address?: <span class="vael-tok-kw">string</span>, callback?: <a class="vael-type-link" href="#sendcallback">SendCallback</a>): <span class="vael-tok-kw">void</span>;
  send(msg: <a class="vael-type-link" href="#datagram">Datagram</a>, callback?: <a class="vael-type-link" href="#sendcallback">SendCallback</a>): <span class="vael-tok-kw">void</span>;
  send(msg: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, offset: <span class="vael-tok-kw">number</span>, length: <span class="vael-tok-kw">number</span>, callback?: <a class="vael-type-link" href="#sendcallback">SendCallback</a>): <span class="vael-tok-kw">void</span>;
  connect(port: <span class="vael-tok-kw">number</span>, callback?: (error?: <a class="vael-type-link" href="#socketerror">SocketError</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  connect(port: <span class="vael-tok-kw">number</span>, address?: <span class="vael-tok-kw">string</span>, callback?: (error?: <a class="vael-type-link" href="#socketerror">SocketError</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  disconnect(): <span class="vael-tok-kw">void</span>;
  remoteAddress(): <a class="vael-type-link" href="#addressinfo">AddressInfo</a>;
  close(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
  setBroadcast(flag: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;
  setTTL(ttl: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  setMulticastTTL(ttl: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  setMulticastLoopback(flag: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">boolean</span>;
  addMembership(multicastAddress: <span class="vael-tok-kw">string</span>, multicastInterface?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  dropMembership(multicastAddress: <span class="vael-tok-kw">string</span>, multicastInterface?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  getRecvBufferSize(): <span class="vael-tok-kw">number</span>;
  getSendBufferSize(): <span class="vael-tok-kw">number</span>;
  setRecvBufferSize(size: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  setSendBufferSize(size: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  on(event: <span class="vael-tok-str">&quot;message&quot;</span>, listener: <a class="vael-type-link" href="#messagelistener">MessageListener</a>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (error: <a class="vael-type-link" href="#socketerror">SocketError</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;listening&quot;</span> | <span class="vael-tok-str">&quot;connect&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-str">&quot;message&quot;</span>, listener: <a class="vael-type-link" href="#messagelistener">MessageListener</a>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (error: <a class="vael-type-link" href="#socketerror">SocketError</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-str">&quot;listening&quot;</span> | <span class="vael-tok-str">&quot;connect&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
}</code></pre>

A UDP socket. Close it to release the handle and cancel pending work.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(<span class="vael-tok-kw">type</span>: <a class="vael-type-link" href="#sockettype">SocketType</a> | <a class="vael-type-link" href="#socketoptions">SocketOptions</a>, callback?: <a class="vael-type-link" href="#messagelistener">MessageListener</a>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sockettype">SocketType</a> | <a class="vael-type-link" href="#socketoptions">SocketOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#messagelistener">MessageListener</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Socket } from "node:dgram";
new Socket("udp4").close();
```

<div class="vael-api-sublabel">Methods</div>

#### Socket.bind

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>bind(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
bind(port?: <span class="vael-tok-kw">number</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
bind(port?: <span class="vael-tok-kw">number</span>, address?: <span class="vael-tok-kw">string</span>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
bind(options: <a class="vael-type-link" href="#bindoptions">BindOptions</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Bind to the requested address and emit `"listening"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>bind(callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>bind(port?, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>bind(port?, address?, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>address</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>bind(options, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bindoptions">BindOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.bind(0, "127.0.0.1", () => socket.close());
```

#### Socket.address

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>address(): <a class="vael-type-link" href="#addressinfo">AddressInfo</a>;</code></pre>

Returns a snapshot of the local address. Fails with `EBADF` before bind.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#addressinfo">AddressInfo</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.bind(() => {
  console.log(socket.address());
  socket.close();
});
```

#### Socket.send

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>send(msg: <a class="vael-type-link" href="#datagram">Datagram</a>, port: <span class="vael-tok-kw">number</span>, callback?: <a class="vael-type-link" href="#sendcallback">SendCallback</a>): <span class="vael-tok-kw">void</span>;
send(msg: <a class="vael-type-link" href="#datagram">Datagram</a>, port: <span class="vael-tok-kw">number</span>, address?: <span class="vael-tok-kw">string</span>, callback?: <a class="vael-type-link" href="#sendcallback">SendCallback</a>): <span class="vael-tok-kw">void</span>;
send(msg: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, offset: <span class="vael-tok-kw">number</span>, length: <span class="vael-tok-kw">number</span>, port: <span class="vael-tok-kw">number</span>, callback?: <a class="vael-type-link" href="#sendcallback">SendCallback</a>): <span class="vael-tok-kw">void</span>;
send(msg: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, offset: <span class="vael-tok-kw">number</span>, length: <span class="vael-tok-kw">number</span>, port: <span class="vael-tok-kw">number</span>, address?: <span class="vael-tok-kw">string</span>, callback?: <a class="vael-type-link" href="#sendcallback">SendCallback</a>): <span class="vael-tok-kw">void</span>;
send(msg: <a class="vael-type-link" href="#datagram">Datagram</a>, callback?: <a class="vael-type-link" href="#sendcallback">SendCallback</a>): <span class="vael-tok-kw">void</span>;
send(msg: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, offset: <span class="vael-tok-kw">number</span>, length: <span class="vael-tok-kw">number</span>, callback?: <a class="vael-type-link" href="#sendcallback">SendCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Sends up to 65,507 bytes. An unbound socket binds to an ephemeral port automatically.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>send(msg, port, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msg</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#datagram">Datagram</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>port</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sendcallback">SendCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>send(msg, port, address?, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msg</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#datagram">Datagram</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>port</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>address</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sendcallback">SendCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>send(msg, offset, length, port, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msg</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>port</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sendcallback">SendCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>send(msg, offset, length, port, address?, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msg</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>port</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>address</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sendcallback">SendCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 5 — <code>send(msg, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msg</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#datagram">Datagram</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sendcallback">SendCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 6 — <code>send(msg, offset, length, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>msg</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sendcallback">SendCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.send("ping", 41234, "127.0.0.1", (error) => {
  if (error) console.error(error);
  socket.close();
});
```

#### Socket.connect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>connect(port: <span class="vael-tok-kw">number</span>, callback?: (error?: <a class="vael-type-link" href="#socketerror">SocketError</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
connect(port: <span class="vael-tok-kw">number</span>, address?: <span class="vael-tok-kw">string</span>, callback?: (error?: <a class="vael-type-link" href="#socketerror">SocketError</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Associates a UDP peer without a handshake. Subsequent sends omit the destination.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>connect(port, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link" href="#socketerror">SocketError</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>connect(port, address?, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>port</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>address</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link" href="#socketerror">SocketError</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.connect(41234, "127.0.0.1", (error) => {
  if (error) console.error(error);
  socket.close();
});
```

#### Socket.disconnect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>disconnect(): <span class="vael-tok-kw">void</span>;</code></pre>

Clears the peer while retaining the local bind.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.connect(41234, "127.0.0.1", (error) => {
  if (!error) socket.disconnect();
  socket.close();
});
```

#### Socket.remoteAddress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>remoteAddress(): <a class="vael-type-link" href="#addressinfo">AddressInfo</a>;</code></pre>

Returns the connected peer or throws `ERR_SOCKET_DGRAM_NOT_CONNECTED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#addressinfo">AddressInfo</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.connect(41234, "127.0.0.1", (error) => {
  if (!error) console.log(socket.remoteAddress());
  socket.close();
});
```

#### Socket.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>close(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Releases the socket. Throws `ERR_SOCKET_DGRAM_NOT_RUNNING` if already closed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
createSocket("udp4").close();
```

#### Socket.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Closes the socket and waits for close notification. Safe to repeat.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
await createSocket("udp4")[Symbol.asyncDispose]();
```

#### Socket.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Keeps the event loop alive while the socket has pending I/O (the default).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4").unref();
socket.ref().close();
```

#### Socket.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Allows the event loop to exit while the socket has pending I/O.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
createSocket("udp4").unref().bind(0, "127.0.0.1");
```

#### Socket.setBroadcast

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>setBroadcast(flag: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>flag</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.bind(() => { socket.setBroadcast(true); socket.close(); });
```

#### Socket.setTTL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>setTTL(ttl: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Sets the unicast TTL or IPv6 hop limit (1–255).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ttl</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.bind(() => { socket.setTTL(64); socket.close(); });
```

#### Socket.setMulticastTTL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>setMulticastTTL(ttl: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Sets the multicast TTL or IPv6 hop limit (0–255).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ttl</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.bind(() => { socket.setMulticastTTL(1); socket.close(); });
```

#### Socket.setMulticastLoopback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>setMulticastLoopback(flag: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>flag</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.bind(() => { socket.setMulticastLoopback(false); socket.close(); });
```

#### Socket.addMembership

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>addMembership(multicastAddress: <span class="vael-tok-kw">string</span>, multicastInterface?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Joins a group on the default interface, an IPv4 interface address, or an IPv6 interface index.
An unbound socket is bound to an ephemeral port first.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>multicastAddress</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>multicastInterface</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.bind(() => {
  try { socket.addMembership("239.255.1.23", "127.0.0.1"); }
  finally { socket.close(); }
});
```

#### Socket.dropMembership

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>dropMembership(multicastAddress: <span class="vael-tok-kw">string</span>, multicastInterface?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>multicastAddress</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>multicastInterface</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.bind(() => {
  try {
    socket.addMembership("239.255.1.23", "127.0.0.1");
    socket.dropMembership("239.255.1.23", "127.0.0.1");
  } finally { socket.close(); }
});
```

#### Socket.getRecvBufferSize

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>getRecvBufferSize(): <span class="vael-tok-kw">number</span>;</code></pre>

Returns the OS receive buffer size in bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.bind(() => { console.log(socket.getRecvBufferSize()); socket.close(); });
```

#### Socket.getSendBufferSize

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>getSendBufferSize(): <span class="vael-tok-kw">number</span>;</code></pre>

Returns the OS send buffer size in bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.bind(() => { console.log(socket.getSendBufferSize()); socket.close(); });
```

#### Socket.setRecvBufferSize

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>setRecvBufferSize(size: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Requests a receive buffer size in bytes; the OS may adjust it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.bind(() => { socket.setRecvBufferSize(65536); socket.close(); });
```

#### Socket.setSendBufferSize

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>setSendBufferSize(size: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Requests a send buffer size in bytes; the OS may adjust it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.bind(() => { socket.setSendBufferSize(65536); socket.close(); });
```

#### Socket.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>on(event: <span class="vael-tok-str">&quot;message&quot;</span>, listener: <a class="vael-type-link" href="#messagelistener">MessageListener</a>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (error: <a class="vael-type-link" href="#socketerror">SocketError</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;listening&quot;</span> | <span class="vael-tok-str">&quot;connect&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;message&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-str">&quot;listening&quot;</span> | <span class="vael-tok-str">&quot;connect&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#messagelistener">MessageListener</a> | (error: <a class="vael-type-link" href="#socketerror">SocketError</a>) =&gt; <span class="vael-tok-kw">void</span> | () =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.on("close", () => console.log("closed"));
socket.close();
```

#### Socket.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>once(event: <span class="vael-tok-str">&quot;message&quot;</span>, listener: <a class="vael-type-link" href="#messagelistener">MessageListener</a>): <span class="vael-tok-kw">this</span>;
once(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (error: <a class="vael-type-link" href="#socketerror">SocketError</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
once(event: <span class="vael-tok-str">&quot;listening&quot;</span> | <span class="vael-tok-str">&quot;connect&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
once(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;message&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-str">&quot;listening&quot;</span> | <span class="vael-tok-str">&quot;connect&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#messagelistener">MessageListener</a> | (error: <a class="vael-type-link" href="#socketerror">SocketError</a>) =&gt; <span class="vael-tok-kw">void</span> | () =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSocket } from "node:dgram";
const socket = createSocket("udp4");
socket.once("listening", () => socket.close());
socket.bind();
```

## Interfaces

### SocketOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SocketOptions {
  <span class="vael-tok-kw">type</span>: <a class="vael-type-link" href="#sockettype">SocketType</a>;
  reuseAddr?: <span class="vael-tok-kw">boolean</span>;
  ipv6Only?: <span class="vael-tok-kw">boolean</span>;
  recvBufferSize?: <span class="vael-tok-kw">number</span>;
  sendBufferSize?: <span class="vael-tok-kw">number</span>;
  lookup?: (
      name: <span class="vael-tok-kw">string</span>,
      family: <span class="vael-tok-num">4</span> | <span class="vael-tok-num">6</span>,
      callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, address?: <span class="vael-tok-kw">string</span>, family?: <span class="vael-tok-num">4</span> | <span class="vael-tok-num">6</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span>;
  signal?: AbortSignal;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>type</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sockettype">SocketType</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>reuseAddr</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>ipv6Only</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>recvBufferSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Desired OS receive buffer size in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>sendBufferSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Desired OS send buffer size in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>lookup</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(
      name: <span class="vael-tok-kw">string</span>,
      family: <span class="vael-tok-num">4</span> | <span class="vael-tok-num">6</span>,
      callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, address?: <span class="vael-tok-kw">string</span>, family?: <span class="vael-tok-num">4</span> | <span class="vael-tok-num">6</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Resolves a destination or explicit bind address in the requested numeric IP family.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td>Closes the socket when aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### BindOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> BindOptions {
  port?: <span class="vael-tok-kw">number</span>;
  address?: <span class="vael-tok-kw">string</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Port 0 (the default) asks the OS for an ephemeral port.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>address</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Defaults to the wildcard address for the socket's family.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### AddressInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AddressInfo {
  address: <span class="vael-tok-kw">string</span>;
  family: <span class="vael-tok-str">&quot;IPv4&quot;</span> | <span class="vael-tok-str">&quot;IPv6&quot;</span>;
  port: <span class="vael-tok-kw">number</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>address</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>family</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;IPv4&quot;</span> | <span class="vael-tok-str">&quot;IPv6&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>port</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### RemoteInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RemoteInfo <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#addressinfo">AddressInfo</a> {
  size: <span class="vael-tok-kw">number</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Received payload size in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

## Type Aliases

### SocketType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SocketType = <span class="vael-tok-str">&quot;udp4&quot;</span> | <span class="vael-tok-str">&quot;udp6&quot;</span>;</code></pre>

### Datagram

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Datagram = <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>)[];</code></pre>

Binary views use their byte offset and length; shared backing buffers are not supported.

### SocketError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SocketError = <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> &amp; { code?: <span class="vael-tok-kw">string</span> };</code></pre>

### SendCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SendCallback = (error: <a class="vael-type-link" href="#socketerror">SocketError</a> | <span class="vael-tok-kw">null</span>, bytes?: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

### MessageListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> MessageListener = (message: <a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>, rinfo: <a class="vael-type-link" href="#remoteinfo">RemoteInfo</a>) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> dgram: { createSocket: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createsocket">createSocket</a>; Socket: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#socket">Socket</a> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> dgram;</code></pre>

Default export of `node:dgram`.
