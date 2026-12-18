---
title: "vael:amqp"
description: "Async AMQP 0-9-1 messaging client (`vael:amqp`)."
---

Async AMQP 0-9-1 messaging client (`vael:amqp`).

Available in the `vjs` (`vaeljs`) runtime only when built with the opt-in
`vael-amqp` (or `vael-messaging`) Cargo feature; absent in default builds
and in `vjs-lite`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:amqp"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-amqp</code> / <code>vael-messaging</code> (opt-in in <code>vaeljs-core</code>, disabled by default; absent in <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { connect } from "vael:amqp";

const conn = await connect({ host: "127.0.0.1", port: 5672 });
const ch = await conn.createChannel();
try {
  await ch.declareQueue("tasks", { durable: true });
  await ch.publish("", "tasks", "hello");
} finally {
  await ch.close();
  await conn.close();
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#connect"><div class="vael-api-toc-name"><code>connect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Connect asynchronously to an AMQP 0-9-1 broker (<code>vael-amqp</code> feature required).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#amqperror"><div class="vael-api-toc-name"><code>AmqpError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Redacted AMQP client error carrying a stable <code>AmqpErrorCode</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (14)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#amqpconnectoptions"><div class="vael-api-toc-name"><code>AmqpConnectOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Connection configuration accepted by <code>connect(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#amqpexchangeoptions"><div class="vael-api-toc-name"><code>AmqpExchangeOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>AmqpChannel.declareExchange()</code>.</div></a>
<a class="vael-api-toc-item" href="#amqpdeleteexchangeoptions"><div class="vael-api-toc-name"><code>AmqpDeleteExchangeOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>AmqpChannel.deleteExchange()</code>.</div></a>
<a class="vael-api-toc-item" href="#amqpqueueoptions"><div class="vael-api-toc-name"><code>AmqpQueueOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>AmqpChannel.declareQueue()</code>.</div></a>
<a class="vael-api-toc-item" href="#amqpdeletequeueoptions"><div class="vael-api-toc-name"><code>AmqpDeleteQueueOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>AmqpChannel.deleteQueue()</code>.</div></a>
<a class="vael-api-toc-item" href="#amqpmessageproperties"><div class="vael-api-toc-name"><code>AmqpMessageProperties</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">AMQP 0-9-1 Basic properties attached to published and delivered messages.</div></a>
<a class="vael-api-toc-item" href="#amqppublishoptions"><div class="vael-api-toc-name"><code>AmqpPublishOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>AmqpChannel.publish()</code>.</div></a>
<a class="vael-api-toc-item" href="#amqpconsumebaseoptions"><div class="vael-api-toc-name"><code>AmqpConsumeBaseOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options shared by <code>AmqpChannel.consume()</code> and <code>AmqpChannel.consumeIterator()</code>.</div></a>
<a class="vael-api-toc-item" href="#amqpconsumeiteratoroptions"><div class="vael-api-toc-name"><code>AmqpConsumeIteratorOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>AmqpChannel.consumeIterator()</code>.</div></a>
<a class="vael-api-toc-item" href="#amqpconsumeoptions"><div class="vael-api-toc-name"><code>AmqpConsumeOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>AmqpChannel.consume()</code>.</div></a>
<a class="vael-api-toc-item" href="#amqpmessage"><div class="vael-api-toc-name"><code>AmqpMessage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Message delivered by <code>AmqpChannel.get()</code> or <code>AmqpChannel.consume()</code>.</div></a>
<a class="vael-api-toc-item" href="#amqpconsumeriterator"><div class="vael-api-toc-name"><code>AmqpConsumerIterator</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Pull-based consumer iterator returned by <code>AmqpChannel.consumeIterator()</code>.</div></a>
<a class="vael-api-toc-item" href="#amqpchannel"><div class="vael-api-toc-name"><code>AmqpChannel</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Multiplexed AMQP 0-9-1 channel returned by <code>AmqpConnection.createChannel()</code>.</div></a>
<a class="vael-api-toc-item" href="#amqpconnection"><div class="vael-api-toc-name"><code>AmqpConnection</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Connected AMQP 0-9-1 broker connection returned by <code>connect()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#amqperrorcode"><div class="vael-api-toc-name"><code>AmqpErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Stable screaming-snake-case error codes reported on <code>AmqpError.code</code>.</div></a>
</div></div>
</div>

## Functions

### connect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connect(options: <a class="vael-type-link" href="#amqpconnectoptions">AmqpConnectOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpconnection">AmqpConnection</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connect(url: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpconnection">AmqpConnection</a>&gt;;</code></pre>

Connect asynchronously to an AMQP 0-9-1 broker (`vael-amqp` feature required).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>connect(options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#amqpconnectoptions">AmqpConnectOptions</a></code></td><td>AMQP connection configuration.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpconnection">AmqpConnection</a>&gt;</code> — Promise resolving to a connected <code>AmqpConnection</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>connect(url)</code></div><p>Connect via an <code>amqp://</code> / <code>amqps://</code> URL (<code>amqps://user:pass@host:5671/vhost</code>); <code>amqps</code> enables verified TLS and defaults to port <code>5671</code>. Credentials are never echoed in errors. Automatic reconnect is a deliberate non-goal: supervise with an application-level retry loop (see <code>vael:resilience</code>).</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>AMQP connection URL.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpconnection">AmqpConnection</a>&gt;</code> — Promise resolving to a connected <code>AmqpConnection</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument or option types.<br><br>on an invalid URL.</li><li><code>RangeError</code> — when <code>port</code>, <code>heartbeatSecs</code>, <code>frameMax</code>, <code>connectTimeoutMs</code>, or <code>commandTimeoutMs</code> is out of range.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CONFIG&quot;</code>, <code>&quot;VAEL_AMQP_CONNECT&quot;</code>, <code>&quot;VAEL_AMQP_TLS&quot;</code>, <code>&quot;VAEL_AMQP_AUTH&quot;</code>, <code>&quot;VAEL_AMQP_TIMEOUT&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_SERVER&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on connection or handshake failures.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1", port: 5672 });
await using ch = await conn.createChannel();
await ch.declareQueue("tasks", { durable: true });
```

```ts
import { connect } from "vael:amqp";

await using conn = await connect({
  host: "rmq.example.internal",
  port: 5671,
  tls: true,
  vhost: "/prod",
  username: "svc",
  password: "secret",
});
await using ch = await conn.createChannel();
```

```ts
import { connect } from "vael:amqp";

await using conn = await connect("amqp://127.0.0.1:5672/");
await using ch = await conn.createChannel();
await ch.declareQueue("tasks");
```

## Classes

### AmqpError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> AmqpError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;AmqpError&quot;</span>;
  code: <a class="vael-type-link" href="#amqperrorcode">AmqpErrorCode</a>;
  <span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#amqperrorcode">AmqpErrorCode</a>, message: <span class="vael-tok-kw">string</span>);
}</code></pre>

Redacted AMQP client error carrying a stable `AmqpErrorCode`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#amqperrorcode">AmqpErrorCode</a>, message: <span class="vael-tok-kw">string</span>);</code></pre>

Construct an `AmqpError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#amqperrorcode">AmqpErrorCode</a></code></td><td>Machine-readable <code>AmqpErrorCode</code>.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable redacted error description.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AmqpError } from "vael:amqp";

const err = new AmqpError("VAEL_AMQP_TIMEOUT", "Channel RPC timed out");
console.log(err.name, err.code, err.message);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;AmqpError&quot;</span></code></td><td>Error name (<code>&quot;AmqpError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>code</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#amqperrorcode">AmqpErrorCode</a></code></td><td>Machine-readable AMQP error code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Interfaces

### AmqpConnectOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AmqpConnectOptions {
  host: <span class="vael-tok-kw">string</span>;
  port?: <span class="vael-tok-kw">number</span>;
  vhost?: <span class="vael-tok-kw">string</span>;
  username?: <span class="vael-tok-kw">string</span>;
  password?: <span class="vael-tok-kw">string</span>;
  tls?: <span class="vael-tok-kw">boolean</span>;
  ca?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  caCerts?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  clientCert?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  clientKey?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  serverName?: <span class="vael-tok-kw">string</span>;
  heartbeatSecs?: <span class="vael-tok-kw">number</span>;
  frameMax?: <span class="vael-tok-kw">number</span>;
  connectTimeoutMs?: <span class="vael-tok-kw">number</span>;
  commandTimeoutMs?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Connection configuration accepted by `connect(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>host</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Broker hostname or IP address (required).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Broker TCP port (<code>1..=65535</code>, default <code>5672</code> or <code>5671</code> when <code>tls: true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>vhost</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Virtual host name (default <code>&quot;/&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>username</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Authentication username (default <code>&quot;guest&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>password</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Authentication password (default <code>&quot;guest&quot;</code>). Warning: with <code>tls: false</code> (the default) the password is sent in cleartext SASL PLAIN; prefer <code>tls: true</code> / <code>amqps://</code> off-localhost.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>tls</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable fail-closed rustls TLS transport (default <code>false</code> for compatibility with plaintext-port brokers; <code>amqps://</code> URLs and <code>tls: true</code> default to port <code>5671</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ca</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Extra CA certificates (PEM string or DER bytes) added to the bundled webpki roots. Verification remains fail-closed; there is deliberately no option to disable it.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>caCerts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Alias of <code>ca</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>clientCert</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Client certificate (PEM string or DER bytes) for mTLS; requires <code>key</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>clientKey</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Client private key (PEM string or DER bytes) for mTLS; requires <code>clientKey</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>serverName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>TLS SNI / verification name overriding <code>host</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>heartbeatSecs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>AMQP heartbeat interval in seconds (<code>0..=65535</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>frameMax</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum AMQP frame size in bytes (<code>4096..=16777216</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>connectTimeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>TCP/TLS/handshake connect timeout in milliseconds (<code>1..=300000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>commandTimeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Per-RPC command timeout in milliseconds (<code>1..=300000</code>). Note: an RPC timeout poisons the channel (all its consumers end) because a late reply can no longer be matched safely; create a fresh channel.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AmqpExchangeOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AmqpExchangeOptions {
  passive?: <span class="vael-tok-kw">boolean</span>;
  durable?: <span class="vael-tok-kw">boolean</span>;
  autoDelete?: <span class="vael-tok-kw">boolean</span>;
  internal?: <span class="vael-tok-kw">boolean</span>;
  noWait?: <span class="vael-tok-kw">boolean</span>;
  nowait?: <span class="vael-tok-kw">boolean</span>;
  arguments?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
}</code></pre>

Options accepted by `AmqpChannel.declareExchange()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>passive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Fail if the exchange does not already exist instead of creating it.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>durable</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Persist exchange definition across broker restarts.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>autoDelete</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Delete exchange when the last queue unbinds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>internal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Mark exchange as internal (cannot be directly published to).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>noWait</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Do not wait for broker <code>Exchange.DeclareOk</code> reply.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>nowait</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Deprecated alias of <code>noWait</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>arguments</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Optional AMQP field-table extension arguments.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AmqpDeleteExchangeOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AmqpDeleteExchangeOptions {
  ifUnused?: <span class="vael-tok-kw">boolean</span>;
  noWait?: <span class="vael-tok-kw">boolean</span>;
  nowait?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `AmqpChannel.deleteExchange()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>ifUnused</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Only delete if exchange currently has no queue bindings.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>noWait</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Do not wait for broker <code>Exchange.DeleteOk</code> reply.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>nowait</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Deprecated alias of <code>noWait</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AmqpQueueOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AmqpQueueOptions {
  passive?: <span class="vael-tok-kw">boolean</span>;
  durable?: <span class="vael-tok-kw">boolean</span>;
  exclusive?: <span class="vael-tok-kw">boolean</span>;
  autoDelete?: <span class="vael-tok-kw">boolean</span>;
  noWait?: <span class="vael-tok-kw">boolean</span>;
  nowait?: <span class="vael-tok-kw">boolean</span>;
  arguments?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
}</code></pre>

Options accepted by `AmqpChannel.declareQueue()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>passive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Check queue existence without modifying or creating it.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>durable</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Persist queue across broker restarts.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>exclusive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Restrict queue to this connection and delete on close.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>autoDelete</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Delete queue automatically when last consumer cancels.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>noWait</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Do not wait for broker <code>Queue.DeclareOk</code> reply.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>nowait</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Deprecated alias of <code>noWait</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>arguments</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Optional queue arguments (e.g., <code>x-message-ttl</code>, <code>x-dead-letter-exchange</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AmqpDeleteQueueOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AmqpDeleteQueueOptions {
  ifUnused?: <span class="vael-tok-kw">boolean</span>;
  ifEmpty?: <span class="vael-tok-kw">boolean</span>;
  noWait?: <span class="vael-tok-kw">boolean</span>;
  nowait?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `AmqpChannel.deleteQueue()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>ifUnused</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Only delete if queue currently has no consumers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ifEmpty</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Only delete if queue currently has zero queued messages.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>noWait</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Do not wait for broker <code>Queue.DeleteOk</code> reply.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>nowait</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Deprecated alias of <code>noWait</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AmqpMessageProperties

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AmqpMessageProperties {
  contentType?: <span class="vael-tok-kw">string</span>;
  contentEncoding?: <span class="vael-tok-kw">string</span>;
  headers?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  deliveryMode?: <span class="vael-tok-kw">number</span>;
  priority?: <span class="vael-tok-kw">number</span>;
  correlationId?: <span class="vael-tok-kw">string</span>;
  replyTo?: <span class="vael-tok-kw">string</span>;
  expiration?: <span class="vael-tok-kw">string</span>;
  messageId?: <span class="vael-tok-kw">string</span>;
  timestamp?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>;
  userId?: <span class="vael-tok-kw">string</span>;
  appId?: <span class="vael-tok-kw">string</span>;
  clusterId?: <span class="vael-tok-kw">string</span>;
}</code></pre>

AMQP 0-9-1 Basic properties attached to published and delivered messages.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>contentType</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>MIME content type (e.g., <code>&quot;application/json&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>contentEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>MIME content encoding (e.g., <code>&quot;gzip&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Custom AMQP application headers table.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>deliveryMode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Delivery persistence mode (<code>1</code> transient, <code>2</code> persistent).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>priority</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Message priority (<code>0..=255</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>correlationId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Application correlation identifier for RPC flows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>replyTo</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Reply queue or routing key for RPC responses.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>expiration</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Per-message expiration string in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>messageId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Application-defined message identifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timestamp</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Unix epoch timestamp in seconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Application message type name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>userId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Authenticated user identifier validated by the broker.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>appId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Publishing application identifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>clusterId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional AMQP cluster ID.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AmqpPublishOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AmqpPublishOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#amqpmessageproperties">AmqpMessageProperties</a> {
  mandatory?: <span class="vael-tok-kw">boolean</span>;
  immediate?: <span class="vael-tok-kw">boolean</span>;
  confirm?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `AmqpChannel.publish()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>mandatory</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Return unroutable messages via <code>Basic.Return</code> (collect them with <code>takeReturns()</code>; they are never silently discarded).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>immediate</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Require immediate consumer delivery. Note: RabbitMQ rejects <code>immediate</code> with channel error 540; prefer <code>mandatory</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>confirm</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Wait for the broker publisher-confirm (<code>Basic.Ack</code>/<code>Basic.Nack</code>); requires <code>confirmSelect()</code> on the channel first.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AmqpConsumeBaseOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AmqpConsumeBaseOptions {
  consumerTag?: <span class="vael-tok-kw">string</span>;
  noLocal?: <span class="vael-tok-kw">boolean</span>;
  noAck?: <span class="vael-tok-kw">boolean</span>;
  exclusive?: <span class="vael-tok-kw">boolean</span>;
  arguments?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  prefetchCount?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options shared by `AmqpChannel.consume()` and
`AmqpChannel.consumeIterator()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>consumerTag</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Custom consumer tag (broker/client assigns one if omitted).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>noLocal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Suppress messages published on the same connection.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>noAck</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Disable explicit broker acknowledgments (<code>no-ack</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>exclusive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Request exclusive consumer access to the queue.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>arguments</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Optional consumer field-table arguments.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>prefetchCount</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Per-consumer QoS prefetch count (<code>Basic.Qos</code> on consume; integer in <code>0..=65535</code>, default <code>100</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AmqpConsumeIteratorOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AmqpConsumeIteratorOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#amqpconsumebaseoptions">AmqpConsumeBaseOptions</a> {
  onError?: <span class="vael-tok-kw">never</span>;
}</code></pre>

Options accepted by `AmqpChannel.consumeIterator()`.

`onError` is `never` here (R8): iterator consumers surface
terminal errors by rejecting `next()`, so a callback-shaped
`AmqpConsumeOptions` value cannot be passed to
`consumeIterator()` by accident.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>onError</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></td><td>Not supported for iterator consumers; errors reject <code>next()</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AmqpConsumeOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AmqpConsumeOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#amqpconsumebaseoptions">AmqpConsumeBaseOptions</a> {
  onError?: (error: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Options accepted by `AmqpChannel.consume()`.

Deliberately does NOT extend `AmqpConsumeIteratorOptions`
(R8): with `onError?: never` on the iterator options, an
`AmqpConsumeOptions` value (whose `onError` is a function)
is not assignable to `consumeIterator()` options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>onError</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Invoked (and awaited) with the terminal error when a callback consumer ends abnormally.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AmqpMessage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AmqpMessage {
  <span class="vael-tok-kw">readonly</span> consumerTag?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> deliveryTag: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>;
  <span class="vael-tok-kw">readonly</span> redelivered: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> exchange: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> routingKey: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> messageCount?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> properties: <a class="vael-type-link" href="#amqpmessageproperties">AmqpMessageProperties</a>;
  <span class="vael-tok-kw">readonly</span> content: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  <span class="vael-tok-kw">readonly</span> returned?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> replyCode?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Message delivered by `AmqpChannel.get()` or `AmqpChannel.consume()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>consumerTag</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Consumer tag for <code>Basic.Deliver</code>, omitted for <code>Basic.GetOk</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>deliveryTag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span></code></td><td>Channel-scoped delivery tag passed to <code>ack()</code> / <code>nack()</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>redelivered</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> if this message was previously delivered and requeued.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>exchange</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Exchange name through which the message was routed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>routingKey</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Routing key used when publishing the message.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>messageCount</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Remaining queue depth reported on <code>Basic.GetOk</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>properties</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#amqpmessageproperties">AmqpMessageProperties</a></code></td><td>AMQP message properties and headers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>content</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Raw message body bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>returned</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> for a <code>Basic.Return</code> message from <code>takeReturns()</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>replyCode</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Broker reply code for returned messages.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AmqpConsumerIterator

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AmqpConsumerIterator {
  next(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;IteratorResult&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>&gt;&gt;;
  return(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;IteratorResult&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>&gt;&gt;;
  [Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Pull-based consumer iterator returned by `AmqpChannel.consumeIterator()`.

<div class="vael-api-sublabel">Methods</div>

#### AmqpConsumerIterator.next

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>next(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;IteratorResult&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>&gt;&gt;;</code></pre>

Await the next delivered message.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;IteratorResult&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_LIMIT&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on abnormal termination (broker cancel / slow-consumer overflow).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
const it = await ch.consumeIterator("jobs");
const first = await it.next();
console.log(first.done);
await it.return();
```

#### AmqpConsumerIterator.return

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>return(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;IteratorResult&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>&gt;&gt;;</code></pre>

Stop consuming and unregister (`Basic.Cancel` nowait).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;IteratorResult&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>&gt;&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
const it = await ch.consumeIterator("jobs");
await it.return();
```

#### AmqpConsumerIterator.[Symbol.asyncIterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>&gt;;</code></pre>

Iterate asynchronously over delivered messages (`for await`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_LIMIT&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) if the underlying consumer fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
for await (const msg of await ch.consumeIterator("jobs")) {
  console.log(msg.routingKey);
  break;
}
```

#### AmqpConsumerIterator.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Stop consuming when disposed via `await using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
await using it = await ch.consumeIterator("jobs");
console.log(typeof it.next);
```

### AmqpChannel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AmqpChannel {
  declareExchange(
      exchange: <span class="vael-tok-kw">string</span>,
      <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;direct&quot;</span> | <span class="vael-tok-str">&quot;fanout&quot;</span> | <span class="vael-tok-str">&quot;topic&quot;</span> | <span class="vael-tok-str">&quot;headers&quot;</span> | (<span class="vael-tok-kw">string</span> &amp; {}),
      options?: <a class="vael-type-link" href="#amqpexchangeoptions">AmqpExchangeOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  deleteExchange(exchange: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#amqpdeleteexchangeoptions">AmqpDeleteExchangeOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  declareQueue(
      queue: <span class="vael-tok-kw">string</span>,
      options?: <a class="vael-type-link" href="#amqpqueueoptions">AmqpQueueOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ queue: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>; messageCount: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>; consumerCount: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span> }&gt;;
  deleteQueue(
      queue: <span class="vael-tok-kw">string</span>,
      options?: <a class="vael-type-link" href="#amqpdeletequeueoptions">AmqpDeleteQueueOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ messageCount: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span> }&gt;;
  bindQueue(
      queue: <span class="vael-tok-kw">string</span>,
      exchange: <span class="vael-tok-kw">string</span>,
      routingKey: <span class="vael-tok-kw">string</span>,
      args?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  publish(
      exchange: <span class="vael-tok-kw">string</span>,
      routingKey: <span class="vael-tok-kw">string</span>,
      content: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
      options?: <a class="vael-type-link" href="#amqppublishoptions">AmqpPublishOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  get(queue: <span class="vael-tok-kw">string</span>, options?: { noAck?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a> | <span class="vael-tok-kw">null</span>&gt;;
  consume(
      queue: <span class="vael-tok-kw">string</span>,
      onMessage: (message: <a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;,
      options?: <a class="vael-type-link" href="#amqpconsumeoptions">AmqpConsumeOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  cancel(consumerTag: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  confirmSelect(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  takeReturns(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>[]&gt;;
  consumerDone(consumerTag: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  consumeIterator(queue: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#amqpconsumeiteratoroptions">AmqpConsumeIteratorOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpconsumeriterator">AmqpConsumerIterator</a>&gt;;
  ack(deliveryTag: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>, multiple?: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  nack(deliveryTag: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>, multiple?: <span class="vael-tok-kw">boolean</span>, requeue?: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  qos(prefetchCount: <span class="vael-tok-kw">number</span>, global?: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Multiplexed AMQP 0-9-1 channel returned by `AmqpConnection.createChannel()`.

<div class="vael-api-sublabel">Methods</div>

#### AmqpChannel.declareExchange

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>declareExchange(
  exchange: <span class="vael-tok-kw">string</span>,
  <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;direct&quot;</span> | <span class="vael-tok-str">&quot;fanout&quot;</span> | <span class="vael-tok-str">&quot;topic&quot;</span> | <span class="vael-tok-str">&quot;headers&quot;</span> | (<span class="vael-tok-kw">string</span> &amp; {}),
  options?: <a class="vael-type-link" href="#amqpexchangeoptions">AmqpExchangeOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Declare or verify an exchange (`Exchange.Declare`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>exchange</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;direct&quot;</span> | <span class="vael-tok-str">&quot;fanout&quot;</span> | <span class="vael-tok-str">&quot;topic&quot;</span> | <span class="vael-tok-str">&quot;headers&quot;</span> | (<span class="vael-tok-kw">string</span> &amp; {})</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#amqpexchangeoptions">AmqpExchangeOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>exchange</code>, <code>type</code>, or <code>options</code> types.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_CONFIG&quot;</code>, <code>&quot;VAEL_AMQP_TIMEOUT&quot;</code>, <code>&quot;VAEL_AMQP_SERVER&quot;</code>, <code>&quot;VAEL_AMQP_NOT_FOUND&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
await ch.declareExchange("events", "topic", { durable: true });
```

#### AmqpChannel.deleteExchange

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>deleteExchange(exchange: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#amqpdeleteexchangeoptions">AmqpDeleteExchangeOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Delete an exchange (`Exchange.Delete`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>exchange</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#amqpdeleteexchangeoptions">AmqpDeleteExchangeOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>exchange</code> or <code>options</code> types.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_CONFIG&quot;</code>, <code>&quot;VAEL_AMQP_TIMEOUT&quot;</code>, <code>&quot;VAEL_AMQP_SERVER&quot;</code>, <code>&quot;VAEL_AMQP_NOT_FOUND&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
await ch.deleteExchange("events", { ifUnused: true });
```

#### AmqpChannel.declareQueue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>declareQueue(
  queue: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#amqpqueueoptions">AmqpQueueOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ queue: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>; messageCount: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>; consumerCount: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span> }&gt;;</code></pre>

Declare or verify a queue (`Queue.Declare`), returning queue metadata.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>queue</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#amqpqueueoptions">AmqpQueueOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ queue: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>; messageCount: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>; consumerCount: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span> }&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>queue</code> or <code>options</code> types.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_CONFIG&quot;</code>, <code>&quot;VAEL_AMQP_TIMEOUT&quot;</code>, <code>&quot;VAEL_AMQP_SERVER&quot;</code>, <code>&quot;VAEL_AMQP_NOT_FOUND&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
const info = await ch.declareQueue("tasks", { durable: true });
console.log(info.queue, info.messageCount);
```

#### AmqpChannel.deleteQueue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>deleteQueue(
  queue: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#amqpdeletequeueoptions">AmqpDeleteQueueOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ messageCount: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span> }&gt;;</code></pre>

Delete a queue (`Queue.Delete`), returning purged message count.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>queue</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#amqpdeletequeueoptions">AmqpDeleteQueueOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ messageCount: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span> }&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>queue</code> or <code>options</code> types.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_CONFIG&quot;</code>, <code>&quot;VAEL_AMQP_TIMEOUT&quot;</code>, <code>&quot;VAEL_AMQP_SERVER&quot;</code>, <code>&quot;VAEL_AMQP_NOT_FOUND&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
const res = await ch.deleteQueue("tasks.old", { ifEmpty: true });
console.log(res.messageCount);
```

#### AmqpChannel.bindQueue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>bindQueue(
  queue: <span class="vael-tok-kw">string</span>,
  exchange: <span class="vael-tok-kw">string</span>,
  routingKey: <span class="vael-tok-kw">string</span>,
  args?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Bind `queue` to `exchange` using `routingKey` (`Queue.Bind`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>queue</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>exchange</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>routingKey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_CONFIG&quot;</code>, <code>&quot;VAEL_AMQP_TIMEOUT&quot;</code>, <code>&quot;VAEL_AMQP_SERVER&quot;</code>, <code>&quot;VAEL_AMQP_NOT_FOUND&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
await ch.declareExchange("events", "topic", { durable: true });
await ch.declareQueue("orders", { durable: true });
await ch.bindQueue("orders", "events", "order.*");
```

#### AmqpChannel.publish

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>publish(
  exchange: <span class="vael-tok-kw">string</span>,
  routingKey: <span class="vael-tok-kw">string</span>,
  content: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  options?: <a class="vael-type-link" href="#amqppublishoptions">AmqpPublishOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Publish a message to `exchange` with `routingKey` (`Basic.Publish`).
Resolves once frames are written to the socket; with
`options.confirm: true` (after `confirmSelect()`) it resolves on
broker `Basic.Ack` and rejects on `Basic.Nack`/timeout. Unroutable
`mandatory` messages are retained for `takeReturns()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>exchange</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>routingKey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>content</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#amqppublishoptions">AmqpPublishOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>exchange</code>, <code>routingKey</code>, <code>content</code>, or <code>options</code> types.</li><li><code>RangeError</code> — when numeric option fields (<code>deliveryMode</code>, <code>priority</code>, <code>timestamp</code>) are out of range.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_CONFIG&quot;</code>, <code>&quot;VAEL_AMQP_LIMIT&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
await ch.publish("events", "order.created", JSON.stringify({ id: 1 }), {
  contentType: "application/json",
  deliveryMode: 2,
});
```

#### AmqpChannel.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>get(queue: <span class="vael-tok-kw">string</span>, options?: { noAck?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Poll a single message from `queue` (`Basic.Get`), or `null` if empty.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>queue</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ noAck?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a> | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>queue</code> or <code>options</code> types.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_CONFIG&quot;</code>, <code>&quot;VAEL_AMQP_TIMEOUT&quot;</code>, <code>&quot;VAEL_AMQP_SERVER&quot;</code>, <code>&quot;VAEL_AMQP_NOT_FOUND&quot;</code>, <code>&quot;VAEL_AMQP_LIMIT&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
const msg = await ch.get("tasks");
if (msg) {
  console.log(new TextDecoder().decode(msg.content));
  await ch.ack(msg.deliveryTag);
}
```

#### AmqpChannel.consume

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>consume(
  queue: <span class="vael-tok-kw">string</span>,
  onMessage: (message: <a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;,
  options?: <a class="vael-type-link" href="#amqpconsumeoptions">AmqpConsumeOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Subscribe a callback consumer (`Basic.Consume`) and resolve with its consumer tag.
A throwing handler terminates that consumer (broker cancel sent,
registry slot freed): the error is passed to `options.onError` when
given and rejects `consumerDone(tag)`; it never becomes an
unobserved rejection. Deliveries beyond the bounded per-consumer
queue are `Basic.Nack`(requeue)ed and surface as
`VAEL_AMQP_LIMIT` via the same channels instead of being dropped.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>queue</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>onMessage</code></td><td><code class="vael-type-inline">(message: <a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#amqpconsumeoptions">AmqpConsumeOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>queue</code> is not a string, <code>onMessage</code> is not a function, or <code>options</code> is invalid.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_CONFIG&quot;</code>, <code>&quot;VAEL_AMQP_TIMEOUT&quot;</code>, <code>&quot;VAEL_AMQP_SERVER&quot;</code>, <code>&quot;VAEL_AMQP_NOT_FOUND&quot;</code>, <code>&quot;VAEL_AMQP_LIMIT&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
const tag = await ch.consume("tasks", async (msg) => {
  console.log(msg.routingKey);
  await ch.ack(msg.deliveryTag);
});
console.log("Consumer:", tag);
```

#### AmqpChannel.cancel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>cancel(consumerTag: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Cancel an active consumer (`Basic.Cancel`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>consumerTag</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>consumerTag</code> is not a string.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_TIMEOUT&quot;</code>, <code>&quot;VAEL_AMQP_SERVER&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
const tag = await ch.consume("tasks", () => {});
await ch.cancel(tag);
```

#### AmqpChannel.confirmSelect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>confirmSelect(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Enable publisher confirms (`Confirm.Select`) on this channel;
required before publishing with `options.confirm: true`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_CONFIG&quot;</code>, <code>&quot;VAEL_AMQP_TIMEOUT&quot;</code>, <code>&quot;VAEL_AMQP_SERVER&quot;</code>, <code>&quot;VAEL_AMQP_NOT_FOUND&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
await ch.confirmSelect();
```

#### AmqpChannel.takeReturns

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>takeReturns(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>[]&gt;;</code></pre>

Drain retained `Basic.Return` messages for `mandatory` publishes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpmessage">AmqpMessage</a>[]&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
await ch.publish("", "missing.queue", "hi", { mandatory: true });
const returned = await ch.takeReturns();
console.log(returned.length);
```

#### AmqpChannel.consumerDone

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>consumerDone(consumerTag: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Await a callback consumer's completion: resolves on clean cancel,
rejects with the handler/termination error otherwise.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>consumerTag</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>consumerTag</code> is not a string.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_LIMIT&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) when the consumer ended abnormally.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
const tag = await ch.consume("jobs", async (m) => { console.log(m.content); });
await ch.consumerDone(tag).catch(() => {});
```

#### AmqpChannel.consumeIterator

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>consumeIterator(queue: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#amqpconsumeiteratoroptions">AmqpConsumeIteratorOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpconsumeriterator">AmqpConsumerIterator</a>&gt;;</code></pre>

Start a pull-based consumer iterator (`Basic.Consume` without a pump).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>queue</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#amqpconsumeiteratoroptions">AmqpConsumeIteratorOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpconsumeriterator">AmqpConsumerIterator</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>queue</code> is not a string or <code>options</code> is invalid.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_CONFIG&quot;</code>, <code>&quot;VAEL_AMQP_TIMEOUT&quot;</code>, <code>&quot;VAEL_AMQP_SERVER&quot;</code>, <code>&quot;VAEL_AMQP_NOT_FOUND&quot;</code>, <code>&quot;VAEL_AMQP_LIMIT&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
const it = await ch.consumeIterator("jobs");
const first = await it.next();
console.log(first.done);
await it.return();
```

#### AmqpChannel.ack

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>ack(deliveryTag: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>, multiple?: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Acknowledge one or more deliveries (`Basic.Ack`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>deliveryTag</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>multiple</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>deliveryTag</code> or <code>multiple</code> has an invalid type.</li><li><code>RangeError</code> — when <code>deliveryTag</code> is negative or outside valid integer bounds.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
const msg = await ch.get("tasks");
if (msg) await ch.ack(msg.deliveryTag);
```

#### AmqpChannel.nack

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>nack(deliveryTag: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>, multiple?: <span class="vael-tok-kw">boolean</span>, requeue?: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Negatively acknowledge one or more deliveries (`Basic.Nack`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>deliveryTag</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>multiple</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>requeue</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>deliveryTag</code>, <code>multiple</code>, or <code>requeue</code> has an invalid type.</li><li><code>RangeError</code> — when <code>deliveryTag</code> is negative or outside valid integer bounds.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
const msg = await ch.get("tasks");
if (msg) await ch.nack(msg.deliveryTag, false, true);
```

#### AmqpChannel.qos

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>qos(prefetchCount: <span class="vael-tok-kw">number</span>, global?: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Configure channel QoS prefetch count (`Basic.Qos`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prefetchCount</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>global</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>prefetchCount</code> or <code>global</code> has an invalid type.</li><li><code>RangeError</code> — when <code>prefetchCount</code> is outside <code>0..=65535</code>.</li><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_TIMEOUT&quot;</code>, <code>&quot;VAEL_AMQP_SERVER&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
await ch.qos(10);
```

#### AmqpChannel.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close this AMQP channel. Idempotent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
const ch = await conn.createChannel();
await ch.close();
```

#### AmqpChannel.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the channel asynchronously when disposed via `await using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
await ch.declareQueue("tasks");
```

### AmqpConnection

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AmqpConnection {
  createChannel(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpchannel">AmqpChannel</a>&gt;;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Connected AMQP 0-9-1 broker connection returned by `connect()`.

<div class="vael-api-sublabel">Methods</div>

#### AmqpConnection.createChannel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>createChannel(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpchannel">AmqpChannel</a>&gt;;</code></pre>

Open a new multiplexed `AmqpChannel` on this connection.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#amqpchannel">AmqpChannel</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AmqpError</code> — (<code>&quot;VAEL_AMQP_CLOSED&quot;</code>, <code>&quot;VAEL_AMQP_TIMEOUT&quot;</code>, <code>&quot;VAEL_AMQP_LIMIT&quot;</code>, <code>&quot;VAEL_AMQP_SERVER&quot;</code>, <code>&quot;VAEL_AMQP_PROTOCOL&quot;</code>, <code>&quot;VAEL_AMQP_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
await ch.qos(16);
```

#### AmqpConnection.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the AMQP connection and all open channels. Idempotent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

const conn = await connect({ host: "127.0.0.1" });
await conn.close();
```

#### AmqpConnection.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the connection asynchronously when disposed via `await using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:amqp";

await using conn = await connect({ host: "127.0.0.1" });
await using ch = await conn.createChannel();
await ch.publish("", "tasks", "hello");
```

## Type Aliases

### AmqpErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AmqpErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_AMQP_CONFIG&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AMQP_CONNECT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AMQP_TLS&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AMQP_AUTH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AMQP_TIMEOUT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AMQP_PROTOCOL&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AMQP_SERVER&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AMQP_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AMQP_CLOSED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AMQP_IO&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AMQP_NOT_FOUND&quot;</span>;</code></pre>

Stable screaming-snake-case error codes reported on `AmqpError.code`.
