---
title: "vael:nats"
description: "Async NATS messaging and JetStream client (`vael:nats`)."
---

Async NATS messaging and JetStream client (`vael:nats`).

Available in the `vjs` (`vaeljs`) runtime only when built with the opt-in
`vael-nats` (or `vael-messaging`) Cargo feature; absent in default builds
and in `vjs-lite`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:nats"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-nats</code> / <code>vael-messaging</code> (opt-in in <code>vaeljs-core</code>, disabled by default; absent in <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { connect } from "vael:nats";

const nc = await connect({ host: "127.0.0.1", port: 4222 });
try {
  await nc.publish("jobs.created", JSON.stringify({ id: 1 }));
  await nc.flush();
} finally {
  await nc.close();
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#connect"><div class="vael-api-toc-name"><code>connect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Connect asynchronously to a NATS server (<code>vael-nats</code> feature required).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#natserror"><div class="vael-api-toc-name"><code>NatsError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Redacted NATS client error carrying a stable <code>NatsErrorCode</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (12)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#natsconnectoptions"><div class="vael-api-toc-name"><code>NatsConnectOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Connection configuration accepted by <code>connect(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#natspublishoptions"><div class="vael-api-toc-name"><code>NatsPublishOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>NatsClient.publish()</code> and <code>NatsMessage.respond()</code>.</div></a>
<a class="vael-api-toc-item" href="#natsrequestoptions"><div class="vael-api-toc-name"><code>NatsRequestOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>NatsClient.request()</code>.</div></a>
<a class="vael-api-toc-item" href="#natssubscribeoptions"><div class="vael-api-toc-name"><code>NatsSubscribeOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>NatsClient.subscribe()</code>.</div></a>
<a class="vael-api-toc-item" href="#natsmessage"><div class="vael-api-toc-name"><code>NatsMessage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Message received from a NATS subscription, request reply, or JetStream pull.</div></a>
<a class="vael-api-toc-item" href="#natssubscription"><div class="vael-api-toc-name"><code>NatsSubscription</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Active NATS subscription returned by <code>NatsClient.subscribe()</code>.</div></a>
<a class="vael-api-toc-item" href="#jetstreampublishoptions"><div class="vael-api-toc-name"><code>JetStreamPublishOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>JetStreamClient.publish()</code>.</div></a>
<a class="vael-api-toc-item" href="#jetstreamfetchoptions"><div class="vael-api-toc-name"><code>JetStreamFetchOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>JetStreamClient.fetch()</code>.</div></a>
<a class="vael-api-toc-item" href="#jetstreamconsumeoptions"><div class="vael-api-toc-name"><code>JetStreamConsumeOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>JetStreamClient.consume()</code>.</div></a>
<a class="vael-api-toc-item" href="#jetstreamack"><div class="vael-api-toc-name"><code>JetStreamAck</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Server acknowledgment returned by <code>JetStreamClient.publish()</code>.</div></a>
<a class="vael-api-toc-item" href="#jetstreamclient"><div class="vael-api-toc-name"><code>JetStreamClient</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">JetStream client facade returned by <code>NatsClient.jetstream()</code>.</div></a>
<a class="vael-api-toc-item" href="#natsclient"><div class="vael-api-toc-name"><code>NatsClient</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Connected async NATS client handle returned by <code>connect()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#natserrorcode"><div class="vael-api-toc-name"><code>NatsErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Stable screaming-snake-case error codes reported on <code>NatsError.code</code>.</div></a>
</div></div>
</div>

## Functions

### connect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connect(options: <a class="vael-type-link" href="#natsconnectoptions">NatsConnectOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#natsclient">NatsClient</a>&gt;;</code></pre>

Connect asynchronously to a NATS server (`vael-nats` feature required).

Deliberate non-goals: automatic reconnect/server failover and
NKey/JWT authentication are not implemented (use `closed()` /
`lastError()` to supervise and reconnect at the application level,
and username/password/token authentication).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#natsconnectoptions">NatsConnectOptions</a></code></td><td>NATS connection options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#natsclient">NatsClient</a>&gt;</code> — Promise resolving to a connected <code>NatsClient</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument or option types.</li><li><code>RangeError</code> — when <code>port</code>, <code>connectTimeoutMs</code>, or <code>requestTimeoutMs</code> is out of range.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CONFIG&quot;</code>, <code>&quot;VAEL_NATS_CONNECT&quot;</code>, <code>&quot;VAEL_NATS_TLS&quot;</code>, <code>&quot;VAEL_NATS_AUTH&quot;</code>, <code>&quot;VAEL_NATS_TIMEOUT&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_SERVER&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on connection or handshake failures.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1", port: 4222 });
await nc.publish("greetings", "hello");
await nc.flush();
```

```ts
import { connect } from "vael:nats";

await using nc = await connect({
  host: "nats.example.internal",
  port: 4222,
  tls: true,
  token: "s3cr3t",
  name: "billing-service",
  requestTimeoutMs: 5_000,
});
console.log((await nc.request("health")).string());
```

## Classes

### NatsError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> NatsError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;NatsError&quot;</span>;
  code: <a class="vael-type-link" href="#natserrorcode">NatsErrorCode</a>;
  <span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#natserrorcode">NatsErrorCode</a>, message: <span class="vael-tok-kw">string</span>);
}</code></pre>

Redacted NATS client error carrying a stable `NatsErrorCode`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#natserrorcode">NatsErrorCode</a>, message: <span class="vael-tok-kw">string</span>);</code></pre>

Construct a `NatsError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#natserrorcode">NatsErrorCode</a></code></td><td>Machine-readable <code>NatsErrorCode</code>.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable redacted error description.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NatsError } from "vael:nats";

const err = new NatsError("VAEL_NATS_TIMEOUT", "Request timed out");
console.log(err.name, err.code, err.message);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;NatsError&quot;</span></code></td><td>Error name (<code>&quot;NatsError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>code</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#natserrorcode">NatsErrorCode</a></code></td><td>Machine-readable NATS error code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Interfaces

### NatsConnectOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NatsConnectOptions {
  host: <span class="vael-tok-kw">string</span>;
  port?: <span class="vael-tok-kw">number</span>;
  user?: <span class="vael-tok-kw">string</span>;
  username?: <span class="vael-tok-kw">string</span>;
  pass?: <span class="vael-tok-kw">string</span>;
  password?: <span class="vael-tok-kw">string</span>;
  ca?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  cert?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  key?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  serverName?: <span class="vael-tok-kw">string</span>;
  token?: <span class="vael-tok-kw">string</span>;
  name?: <span class="vael-tok-kw">string</span>;
  tls?: <span class="vael-tok-kw">boolean</span>;
  connectTimeoutMs?: <span class="vael-tok-kw">number</span>;
  requestTimeoutMs?: <span class="vael-tok-kw">number</span>;
  commandTimeoutMs?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Connection configuration accepted by `connect(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>host</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Server hostname or IP address (required).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Server TCP port (<code>1..=65535</code>, default <code>4222</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>user</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional username for <code>CONNECT</code> authentication.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>username</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Alias of <code>user</code> (accepted for cross-client consistency with <code>vael:redis</code>/<code>vael:amqp</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>pass</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional password for <code>CONNECT</code> authentication.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>password</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Alias of <code>pass</code> (accepted for cross-client consistency); <code>pass</code> wins when both are set.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ca</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Extra CA certificates (PEM string or DER bytes) added to the bundled webpki roots. Verification remains fail-closed; there is deliberately no option to disable it.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cert</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Client certificate (PEM string or DER bytes) for mTLS; requires <code>key</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Client private key (PEM string or DER bytes) for mTLS; requires <code>cert</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>serverName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>TLS SNI / verification name overriding <code>host</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>token</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional bearer auth token for <code>CONNECT</code> authentication.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional client name sent in <code>CONNECT</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>tls</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable fail-closed rustls TLS upgrade (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>connectTimeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>TCP/TLS connect timeout in milliseconds (<code>1..=300000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>requestTimeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default timeout in milliseconds for <code>request()</code> and <code>flush()</code> (<code>1..=300000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>commandTimeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Alias of <code>requestTimeoutMs</code> (accepted for cross-client consistency).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### NatsPublishOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NatsPublishOptions {
  reply?: <span class="vael-tok-kw">string</span>;
  headers?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;
}</code></pre>

Options accepted by `NatsClient.publish()` and `NatsMessage.respond()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>reply</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional reply-to subject for request/reply routing.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;</code></td><td>Optional NATS message headers (<code>HPUB</code> / <code>HMSG</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### NatsRequestOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NatsRequestOptions {
  headers?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;
  timeoutMs?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `NatsClient.request()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;</code></td><td>Optional NATS message headers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Request deadline in milliseconds (<code>1..=300000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### NatsSubscribeOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NatsSubscribeOptions {
  queue?: <span class="vael-tok-kw">string</span>;
  max?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `NatsClient.subscribe()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>queue</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional queue group name for load-balanced delivery.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>max</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Automatically unsubscribe after receiving at most <code>max</code> messages.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### NatsMessage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NatsMessage {
  <span class="vael-tok-kw">readonly</span> subject: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> reply?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  <span class="vael-tok-kw">readonly</span> headers?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;
  <span class="vael-tok-kw">readonly</span> status?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">string</span>(): <span class="vael-tok-kw">string</span>;
  json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): T;
  respond(payload?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, options?: <a class="vael-type-link" href="#natspublishoptions">NatsPublishOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  ack(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  nak(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  term(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  inProgress(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Message received from a NATS subscription, request reply, or JetStream pull.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>subject</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subject on which the message was delivered.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>reply</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional reply subject for <code>respond()</code> / JetStream acknowledgments.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Raw payload bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;</code></td><td>Parsed multi-value NATS headers, if present.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional NATS status code (e.g., <code>503</code> for no-responders).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### NatsMessage.string

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">string</span>(): <span class="vael-tok-kw">string</span>;</code></pre>

Decode `data` as UTF-8 text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_PROTOCOL&quot;</code>) if <code>data</code> is not valid UTF-8.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const sub = nc.subscribe("logs", { max: 1 });
const msg = await sub.next();
if (msg) console.log(msg.string());
```

#### NatsMessage.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): T;</code></pre>

Decode `data` as UTF-8 and parse as JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_PROTOCOL&quot;</code>) if <code>data</code> is not valid UTF-8.</li><li><code>SyntaxError</code> — if the decoded UTF-8 payload is not valid JSON.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const reply = await nc.request("math.add", JSON.stringify({ a: 2, b: 3 }));
console.log(reply.json<{ sum: number }>().sum);
```

#### NatsMessage.respond

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>respond(payload?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, options?: <a class="vael-type-link" href="#natspublishoptions">NatsPublishOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Publish a reply to `msg.reply`. Throws `NatsError` if no `reply` is present.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>payload</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#natspublishoptions">NatsPublishOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>payload</code> or <code>options</code> types.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CONFIG&quot;</code>, <code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_LIMIT&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) when <code>reply</code> is absent or publishing fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const sub = nc.subscribe("ping");
const msg = await sub.next();
if (msg) await msg.respond("pong");
```

#### NatsMessage.ack

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>ack(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Send a JetStream positive acknowledgment (`+ACK`) if `reply` is present.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) if sending the acknowledgment fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const msgs = await nc.jetstream().fetch("ORDERS", "worker", { maxMessages: 1 });
for (const msg of msgs) {
  await msg.ack();
}
```

#### NatsMessage.nak

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>nak(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Send a JetStream negative acknowledgment (`-NAK`) if `reply` is present.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) if sending the acknowledgment fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const msgs = await nc.jetstream().fetch("ORDERS", "worker", { maxMessages: 1 });
for (const msg of msgs) {
  await msg.nak();
}
```

#### NatsMessage.term

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>term(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Send a JetStream terminal acknowledgment (`+TERM`) if `reply` is present.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) if sending the acknowledgment fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const msgs = await nc.jetstream().fetch("ORDERS", "worker", { maxMessages: 1 });
for (const msg of msgs) {
  await msg.term();
}
```

#### NatsMessage.inProgress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>inProgress(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Notify JetStream that work is still in progress (`+WPI`) to reset ack wait if `reply` is present.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) if sending the progress frame fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const msgs = await nc.jetstream().fetch("ORDERS", "worker", { maxMessages: 1 });
for (const msg of msgs) {
  await msg.inProgress();
  await msg.ack();
}
```

### NatsSubscription

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NatsSubscription {
  next(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a> | <span class="vael-tok-kw">null</span>&gt;;
  unsubscribe(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a>&gt;;
  <span class="vael-tok-kw">readonly</span> closed: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  <span class="vael-tok-kw">readonly</span> lastError: <span class="vael-tok-kw">unknown</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Active NATS subscription returned by `NatsClient.subscribe()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Resolves on clean unsubscribe/exhaustion; rejects with the terminal <code>NatsError</code> on connection loss or slow-consumer overflow.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>lastError</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Terminal error recorded by this subscription, or <code>null</code> while healthy.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### NatsSubscription.next

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>next(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Await the next delivered message, or `null` once unsubscribed, exhausted
(`max`), or cleanly closed. Abnormal termination (connection loss,
protocol failure, slow-consumer overflow) throws instead of returning
`null`, so a dead connection is distinguishable from a drained queue.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a> | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_LIMIT&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>, <code>&quot;VAEL_NATS_CLOSED&quot;</code>) on subscription stream error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const sub = nc.subscribe("events.created", { max: 1 });
const msg = await sub.next();
console.log(msg?.string());
```

#### NatsSubscription.unsubscribe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unsubscribe(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Unsubscribe and stop receiving further messages. External callers
always wait for any in-flight callback handler to finish (even
concurrent calls). From inside a `consume()` handler, prefer the
second handler argument's `unsubscribe()` — see `consume()` — so
async self-unsubscribe after an `await` cannot deadlock.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const sub = nc.subscribe("events.*");
await sub.unsubscribe();
```

#### NatsSubscription.[Symbol.asyncIterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a>&gt;;</code></pre>

Iterate asynchronously over incoming messages (`for await (const msg of sub)`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_LIMIT&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) if the underlying stream fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const sub = nc.subscribe("events.*", { max: 3 });
for await (const msg of sub) {
  console.log(msg.subject, msg.string());
}
```

#### NatsSubscription.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Unsubscribe asynchronously when disposed via `await using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
await using sub = nc.subscribe("events.*");
console.log(typeof sub.unsubscribe);
```

### JetStreamPublishOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> JetStreamPublishOptions {
  msgId?: <span class="vael-tok-kw">string</span>;
  timeoutMs?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `JetStreamClient.publish()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>msgId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional deduplication message ID (<code>Nats-Msg-Id</code> header).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Publish acknowledgment deadline in milliseconds (<code>1..=300000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### JetStreamFetchOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> JetStreamFetchOptions {
  maxMessages?: <span class="vael-tok-kw">number</span>;
  expiresMs?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `JetStreamClient.fetch()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxMessages</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of messages to pull (<code>1..=10000</code>; the whole batch is materialised in memory).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>expiresMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Pull expiration timeout in milliseconds (<code>1..=300000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### JetStreamConsumeOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> JetStreamConsumeOptions {
  batchSize?: <span class="vael-tok-kw">number</span>;
  expiresMs?: <span class="vael-tok-kw">number</span>;
  max?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `JetStreamClient.consume()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>batchSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Messages pulled per batch (<code>1..=10000</code>, default <code>10</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>expiresMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Per-pull expiration timeout in milliseconds (<code>1..=300000</code>, default <code>5000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>max</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Stop after this many messages in total (unbounded when omitted).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### JetStreamAck

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> JetStreamAck {
  <span class="vael-tok-kw">readonly</span> stream: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> seq: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> duplicate: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Server acknowledgment returned by `JetStreamClient.publish()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>stream</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Stream that persisted the message.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>seq</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Assigned stream sequence number.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>duplicate</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> if the server deduplicated this message by <code>msgId</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### JetStreamClient

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> JetStreamClient {
  publish(
      subject: <span class="vael-tok-kw">string</span>,
      payload?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
      options?: <a class="vael-type-link" href="#jetstreampublishoptions">JetStreamPublishOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#jetstreamack">JetStreamAck</a>&gt;;
  streamInfo(stream: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;
  createStream(config: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;
  deleteStream(stream: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;
  createConsumer(
      stream: <span class="vael-tok-kw">string</span>,
      config: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;
  deleteConsumer(stream: <span class="vael-tok-kw">string</span>, consumer: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;
  getMsg(stream: <span class="vael-tok-kw">string</span>, seq: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;
  consume(stream: <span class="vael-tok-kw">string</span>, consumer: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#jetstreamconsumeoptions">JetStreamConsumeOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a>&gt;;
  fetch(
      stream: <span class="vael-tok-kw">string</span>,
      consumer: <span class="vael-tok-kw">string</span>,
      options?: <a class="vael-type-link" href="#jetstreamfetchoptions">JetStreamFetchOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a>[]&gt;;
}</code></pre>

JetStream client facade returned by `NatsClient.jetstream()`.

<div class="vael-api-sublabel">Methods</div>

#### JetStreamClient.publish

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>publish(
  subject: <span class="vael-tok-kw">string</span>,
  payload?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  options?: <a class="vael-type-link" href="#jetstreampublishoptions">JetStreamPublishOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#jetstreamack">JetStreamAck</a>&gt;;</code></pre>

Publish a message to a JetStream subject and await server acknowledgment.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>subject</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>payload</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#jetstreampublishoptions">JetStreamPublishOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#jetstreamack">JetStreamAck</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>subject</code>, <code>payload</code>, or <code>options</code> types.</li><li><code>RangeError</code> — when <code>options.timeoutMs</code> is outside <code>1..=300000</code>.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_CONFIG&quot;</code>, <code>&quot;VAEL_NATS_TIMEOUT&quot;</code>, <code>&quot;VAEL_NATS_SERVER&quot;</code>, <code>&quot;VAEL_NATS_NOT_FOUND&quot;</code>, <code>&quot;VAEL_NATS_LIMIT&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on publish or ack failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const js = nc.jetstream();
const ack = await js.publish("orders.new", JSON.stringify({ id: 7 }), {
  msgId: "order-7",
});
console.log(ack.stream, ack.seq, ack.duplicate);
```

#### JetStreamClient.streamInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>streamInfo(stream: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;</code></pre>

Retrieve JetStream stream metadata via `$JS.API.STREAM.INFO`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>stream</code> is not a string.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_CONFIG&quot;</code>, <code>&quot;VAEL_NATS_TIMEOUT&quot;</code>, <code>&quot;VAEL_NATS_SERVER&quot;</code>, <code>&quot;VAEL_NATS_NOT_FOUND&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const info = await nc.jetstream().streamInfo("ORDERS");
console.log(info.state);
```

#### JetStreamClient.createStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>createStream(config: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;</code></pre>

Create or update a JetStream stream via `$JS.API.STREAM.CREATE`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>config</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>config</code> is not a valid object.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_CONFIG&quot;</code>, <code>&quot;VAEL_NATS_TIMEOUT&quot;</code>, <code>&quot;VAEL_NATS_SERVER&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
await nc.jetstream().createStream({
  name: "ORDERS",
  subjects: ["orders.*"],
});
```

#### JetStreamClient.deleteStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>deleteStream(stream: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;</code></pre>

Delete a JetStream stream via `$JS.API.STREAM.DELETE`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>stream</code> is not a string.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_CONFIG&quot;</code>, <code>&quot;VAEL_NATS_TIMEOUT&quot;</code>, <code>&quot;VAEL_NATS_SERVER&quot;</code>, <code>&quot;VAEL_NATS_NOT_FOUND&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
await nc.jetstream().deleteStream("ORDERS");
```

#### JetStreamClient.createConsumer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>createConsumer(
  stream: <span class="vael-tok-kw">string</span>,
  config: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;</code></pre>

Create or update a JetStream durable/ephemeral consumer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>config</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>stream</code> is not a string or <code>config</code> is not a valid object.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_CONFIG&quot;</code>, <code>&quot;VAEL_NATS_TIMEOUT&quot;</code>, <code>&quot;VAEL_NATS_SERVER&quot;</code>, <code>&quot;VAEL_NATS_NOT_FOUND&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
await nc.jetstream().createConsumer("ORDERS", {
  durable_name: "worker",
  ack_policy: "explicit",
});
```

#### JetStreamClient.deleteConsumer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>deleteConsumer(stream: <span class="vael-tok-kw">string</span>, consumer: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;</code></pre>

Delete a JetStream consumer via `$JS.API.CONSUMER.DELETE`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>consumer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>stream</code> or <code>consumer</code> is not a string.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_CONFIG&quot;</code>, <code>&quot;VAEL_NATS_TIMEOUT&quot;</code>, <code>&quot;VAEL_NATS_SERVER&quot;</code>, <code>&quot;VAEL_NATS_NOT_FOUND&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
await nc.jetstream().deleteConsumer("ORDERS", "worker");
```

#### JetStreamClient.getMsg

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getMsg(stream: <span class="vael-tok-kw">string</span>, seq: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;</code></pre>

Fetch one JetStream message by sequence via `$JS.API.STREAM.MSG.GET`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>seq</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>stream</code> is not a string or <code>seq</code> is not a non-negative integer.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_CONFIG&quot;</code>, <code>&quot;VAEL_NATS_TIMEOUT&quot;</code>, <code>&quot;VAEL_NATS_SERVER&quot;</code>, <code>&quot;VAEL_NATS_NOT_FOUND&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const msg = await nc.jetstream().getMsg("ORDERS", 1);
console.log(msg);
```

#### JetStreamClient.consume

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>consume(stream: <span class="vael-tok-kw">string</span>, consumer: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#jetstreamconsumeoptions">JetStreamConsumeOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a>&gt;;</code></pre>

Pull-consume as an async iterator over repeated batches
(`for await (const msg of js.consume(...))`); breaking the loop
stops pulling without fetching further batches.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>consumer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#jetstreamconsumeoptions">JetStreamConsumeOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>stream</code>, <code>consumer</code>, or <code>options</code> types.</li><li><code>RangeError</code> — when <code>options.batchSize</code> is outside <code>1..=10000</code>.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_NOT_FOUND&quot;</code>, <code>&quot;VAEL_NATS_TIMEOUT&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
for await (const msg of nc.jetstream().consume("ORDERS", "worker", { max: 3 })) {
  console.log(msg.string());
  await msg.ack();
}
```

#### JetStreamClient.fetch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>fetch(
  stream: <span class="vael-tok-kw">string</span>,
  consumer: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#jetstreamfetchoptions">JetStreamFetchOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a>[]&gt;;</code></pre>

Pull up to `options.maxMessages` messages from a JetStream pull consumer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>consumer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#jetstreamfetchoptions">JetStreamFetchOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a>[]&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>stream</code>, <code>consumer</code>, or <code>options</code> types.</li><li><code>RangeError</code> — when <code>options.maxMessages</code> (<code>1..=10000</code>) or <code>options.expiresMs</code> (<code>1..=300000</code>) is out of range.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_CONFIG&quot;</code>, <code>&quot;VAEL_NATS_TIMEOUT&quot;</code>, <code>&quot;VAEL_NATS_SERVER&quot;</code>, <code>&quot;VAEL_NATS_NOT_FOUND&quot;</code>, <code>&quot;VAEL_NATS_LIMIT&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const batch = await nc.jetstream().fetch("ORDERS", "worker", {
  maxMessages: 10,
  expiresMs: 2_000,
});
for (const msg of batch) {
  console.log(msg.subject, msg.string());
  await msg.ack();
}
```

### NatsClient

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NatsClient {
  publish(
      subject: <span class="vael-tok-kw">string</span>,
      payload?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
      options?: <a class="vael-type-link" href="#natspublishoptions">NatsPublishOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  request(
      subject: <span class="vael-tok-kw">string</span>,
      payload?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
      options?: <a class="vael-type-link" href="#natsrequestoptions">NatsRequestOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a>&gt;;
  subscribe(subject: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#natssubscribeoptions">NatsSubscribeOptions</a>): <a class="vael-type-link" href="#natssubscription">NatsSubscription</a>;
  flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  jetstream(): <a class="vael-type-link" href="#jetstreamclient">JetStreamClient</a>;
  ping(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  consume(
      subject: <span class="vael-tok-kw">string</span>,
      onMessage: (
        message: <a class="vael-type-link" href="#natsmessage">NatsMessage</a>,
        handlerSub: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;<a class="vael-type-link" href="#natssubscription">NatsSubscription</a>, <span class="vael-tok-str">&quot;unsubscribe&quot;</span>&gt;,
      ) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;,
      options?: <a class="vael-type-link" href="#natssubscribeoptions">NatsSubscribeOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#natssubscription">NatsSubscription</a>&gt;;
  drain(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  closed(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  lastError(): <a class="vael-type-link" href="#natserror">NatsError</a> | <span class="vael-tok-kw">null</span>;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Connected async NATS client handle returned by `connect()`.

<div class="vael-api-sublabel">Methods</div>

#### NatsClient.publish

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>publish(
  subject: <span class="vael-tok-kw">string</span>,
  payload?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  options?: <a class="vael-type-link" href="#natspublishoptions">NatsPublishOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Publish `payload` to `subject`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>subject</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>payload</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#natspublishoptions">NatsPublishOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>subject</code>, <code>payload</code>, or <code>options</code> types.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_CONFIG&quot;</code>, <code>&quot;VAEL_NATS_LIMIT&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
await nc.publish("jobs.created", JSON.stringify({ id: 1 }), {
  headers: { "x-trace-id": "abc" },
});
```

#### NatsClient.request

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>request(
  subject: <span class="vael-tok-kw">string</span>,
  payload?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  options?: <a class="vael-type-link" href="#natsrequestoptions">NatsRequestOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a>&gt;;</code></pre>

Send a request to `subject` and await a single `NatsMessage` reply.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>subject</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>payload</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#natsrequestoptions">NatsRequestOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#natsmessage">NatsMessage</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>subject</code>, <code>payload</code>, or <code>options</code> types.</li><li><code>RangeError</code> — when <code>options.timeoutMs</code> is outside <code>1..=300000</code>.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_CONFIG&quot;</code>, <code>&quot;VAEL_NATS_TIMEOUT&quot;</code>, <code>&quot;VAEL_NATS_NOT_FOUND&quot;</code>, <code>&quot;VAEL_NATS_LIMIT&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const reply = await nc.request("auth.verify", "token-123", { timeoutMs: 2_000 });
console.log(reply.json());
```

#### NatsClient.subscribe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>subscribe(subject: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#natssubscribeoptions">NatsSubscribeOptions</a>): <a class="vael-type-link" href="#natssubscription">NatsSubscription</a>;</code></pre>

Synchronously create a subscription to `subject` (supporting `*` and `>` wildcards).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>subject</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#natssubscribeoptions">NatsSubscribeOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#natssubscription">NatsSubscription</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>subject</code> or <code>options</code> types.</li><li><code>RangeError</code> — when <code>options.max</code> is out of range.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_CONFIG&quot;</code>, <code>&quot;VAEL_NATS_LIMIT&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const sub = nc.subscribe("jobs.*", { queue: "workers" });
for await (const msg of sub) {
  console.log(msg.subject, msg.string());
}
```

#### NatsClient.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Send `PING` and await `PONG` round-trip to flush outbound frames.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_TIMEOUT&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
await nc.publish("audit.events", "boot");
await nc.flush();
```

#### NatsClient.jetstream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>jetstream(): <a class="vael-type-link" href="#jetstreamclient">JetStreamClient</a>;</code></pre>

Return a `JetStreamClient` bound to this NATS connection.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#jetstreamclient">JetStreamClient</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const js = nc.jetstream();
await js.publish("orders.paid", "order-1");
```

#### NatsClient.ping

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>ping(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flush pending frames (`PING`/`PONG` round-trip); alias of `flush()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_TIMEOUT&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
await nc.publish("heartbeat", "ok");
await nc.ping();
```

#### NatsClient.consume

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>consume(
  subject: <span class="vael-tok-kw">string</span>,
  onMessage: (
    message: <a class="vael-type-link" href="#natsmessage">NatsMessage</a>,
    handlerSub: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;<a class="vael-type-link" href="#natssubscription">NatsSubscription</a>, <span class="vael-tok-str">&quot;unsubscribe&quot;</span>&gt;,
  ) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;,
  options?: <a class="vael-type-link" href="#natssubscribeoptions">NatsSubscribeOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#natssubscription">NatsSubscription</a>&gt;;</code></pre>

Callback-consume from `subject`; handler errors terminate the
subscription and are recorded on `sub.lastError` / rejected from
`sub.closed` (never an unobserved rejection). Do not also poll
`sub.next()` while a callback consumer is running.

The handler is invoked as `onMessage(message, handlerSub)`. The
second argument is a deadlock-free self-unsubscribe handle: in
BOTH sync and async handlers (including after an `await` inside
the handler), call `await handlerSub.unsubscribe()` to stop the
subscription without awaiting the dispatch pump that is awaiting
the handler itself. External callers should instead await
`sub.unsubscribe()` on the returned subscription, which always
waits for any in-flight handler to finish; an async handler that
must self-unsubscribe after an `await` should call
`handlerSub.unsubscribe()` (or fire-and-forget
`void sub.unsubscribe()` on the outer handle) rather than awaiting
the outer handle inline, which would deadlock. By contrast,
`nc.close()` and `nc.drain()` ARE safe to await directly from
inside a handler (even after an `await`): they tear every
subscription down via its native unsubscribe without awaiting
the dispatch pump.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>subject</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>onMessage</code></td><td><code class="vael-type-inline">(
        message: <a class="vael-type-link" href="#natsmessage">NatsMessage</a>,
        handlerSub: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;<a class="vael-type-link" href="#natssubscription">NatsSubscription</a>, <span class="vael-tok-str">&quot;unsubscribe&quot;</span>&gt;,
      ) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#natssubscribeoptions">NatsSubscribeOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#natssubscription">NatsSubscription</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>onMessage</code> is not a function.</li><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_CONFIG&quot;</code>, <code>&quot;VAEL_NATS_LIMIT&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
const sub = await nc.consume("jobs.*", async (msg, handlerSub) => {
  console.log(msg.subject, msg.string());
  if (msg.string() === "stop") await handlerSub.unsubscribe();
});
await sub.unsubscribe();
```

#### NatsClient.drain

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>drain(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flush queued frames, then close. Equivalent to `flush()` + `close()`.

Safe to call from inside an active `consume()` handler (even
after an `await` in that handler): pending outbound messages
are flushed, every subscription is torn down via its native
unsubscribe (without awaiting the dispatch pump that is
awaiting the handler), and the native connection is closed
cleanly — no deadlock.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_TIMEOUT&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>) on flush failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

const nc = await connect({ host: "127.0.0.1" });
await nc.publish("audit.events", "shutdown");
await nc.drain();
```

#### NatsClient.closed

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>closed(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Wait for connection termination: resolves on clean `close()`/`drain()`,
rejects with the terminal `NatsError` on abnormal loss.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NatsError</code> — (<code>&quot;VAEL_NATS_CLOSED&quot;</code>, <code>&quot;VAEL_NATS_IO&quot;</code>, <code>&quot;VAEL_NATS_PROTOCOL&quot;</code>) when the connection died abnormally.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

const nc = await connect({ host: "127.0.0.1" });
try { await nc.closed(); } catch (e) { console.log("connection lost", e); }
```

#### NatsClient.lastError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>lastError(): <a class="vael-type-link" href="#natserror">NatsError</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the most recent asynchronous server/terminal error, or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#natserror">NatsError</a> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

const nc = await connect({ host: "127.0.0.1" });
await nc.publish("jobs.created", "x");
console.log(nc.lastError());
await nc.close();
```

#### NatsClient.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flush queued frames (bounded drain), then close the NATS connection. Idempotent.
Frames accepted by `publish()` before closing are written before the
writer stops; new publishes are refused once closing begins.

Safe to call from inside an active `consume()` handler (even
after an `await` in that handler): all subscriptions are
closed via their native unsubscribe — without awaiting the
dispatch pump that is awaiting the handler — and the native
connection is then closed, so this cannot deadlock.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

const nc = await connect({ host: "127.0.0.1" });
await nc.flush();
await nc.close();
```

#### NatsClient.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the connection asynchronously when disposed via `await using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:nats";

await using nc = await connect({ host: "127.0.0.1" });
await nc.publish("heartbeat", "ok");
```

## Type Aliases

### NatsErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> NatsErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_NATS_CONFIG&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_NATS_CONNECT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_NATS_TLS&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_NATS_AUTH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_NATS_TIMEOUT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_NATS_PROTOCOL&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_NATS_SERVER&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_NATS_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_NATS_CLOSED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_NATS_IO&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_NATS_NOT_FOUND&quot;</span>;</code></pre>

Stable screaming-snake-case error codes reported on `NatsError.code`.
