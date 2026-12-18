---
title: "vael:redis"
description: "Async Redis client, commands, and Pub/Sub subscriptions (`vael:redis`)."
---

Async Redis client, commands, and Pub/Sub subscriptions (`vael:redis`).

Available in the `vjs` (`vaeljs`) runtime only when built with the opt-in
`vael-redis` (or `vael-messaging`) Cargo feature; absent in default builds
and in `vjs-lite`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:redis"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-redis</code> / <code>vael-messaging</code> (opt-in in <code>vaeljs-core</code>, disabled by default; absent in <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { connect } from "vael:redis";

const client = await connect({ host: "127.0.0.1", port: 6379 });
try {
  await client.set("greeting", "hello", { ex: 60 });
  console.log(await client.get("greeting"));
} finally {
  await client.close();
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#connect"><div class="vael-api-toc-name"><code>connect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Connect asynchronously to a Redis server (<code>vael-redis</code> feature required).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#rediserror"><div class="vael-api-toc-name"><code>RedisError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Redacted Redis client error carrying a stable <code>RedisErrorCode</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#redisconnectoptions"><div class="vael-api-toc-name"><code>RedisConnectOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Connection configuration accepted by <code>connect(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#redissetoptions"><div class="vael-api-toc-name"><code>RedisSetOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>RedisClient.set()</code>.</div></a>
<a class="vael-api-toc-item" href="#redisexpireoptions"><div class="vael-api-toc-name"><code>RedisExpireOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>RedisClient.expire()</code>.</div></a>
<a class="vael-api-toc-item" href="#redissubscription"><div class="vael-api-toc-name"><code>RedisSubscription</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Active Redis Pub/Sub subscription handle returned by <code>subscribe()</code>.</div></a>
<a class="vael-api-toc-item" href="#redisclient"><div class="vael-api-toc-name"><code>RedisClient</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Connected async Redis client handle returned by <code>connect()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#rediserrorcode"><div class="vael-api-toc-name"><code>RedisErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Stable screaming-snake-case error codes reported on <code>RedisError.code</code>.</div></a>
<a class="vael-api-toc-item" href="#rediskey"><div class="vael-api-toc-name"><code>RedisKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Redis key/field argument accepted by helpers (binary-safe).</div></a>
<a class="vael-api-toc-item" href="#redisvalue"><div class="vael-api-toc-name"><code>RedisValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Value decoded from a RESP bulk/simple string or numeric reply.</div></a>
</div></div>
</div>

## Functions

### connect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connect(options: <a class="vael-type-link" href="#redisconnectoptions">RedisConnectOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#redisclient">RedisClient</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> connect(url: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#redisclient">RedisClient</a>&gt;;</code></pre>

Connect asynchronously to a Redis server (`vael-redis` feature required).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>connect(options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#redisconnectoptions">RedisConnectOptions</a></code></td><td>Redis connection configuration.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#redisclient">RedisClient</a>&gt;</code> — Promise resolving to a connected <code>RedisClient</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>connect(url)</code></div><p>Connect via a <code>redis://</code> / <code>rediss://</code> URL (<code>redis://user:pass@host:6379/0</code>); <code>rediss</code> enables TLS and defaults to port <code>6380</code>. Credentials in the URL are never echoed in errors.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Redis connection URL.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#redisclient">RedisClient</a>&gt;</code> — Promise resolving to a connected <code>RedisClient</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument or option types.<br><br>on an invalid URL.</li><li><code>RangeError</code> — when <code>port</code>, <code>db</code>, <code>maxConnections</code>, <code>connectTimeoutMs</code>, or <code>commandTimeoutMs</code> is out of range.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CONFIG&quot;</code>, <code>&quot;VAEL_REDIS_CONNECT&quot;</code>, <code>&quot;VAEL_REDIS_TLS&quot;</code>, <code>&quot;VAEL_REDIS_AUTH&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on connection or handshake failures.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1", port: 6379 });
await client.set("greeting", "hello", { ex: 60 });
console.log(await client.get("greeting"));
```

```ts
import { connect } from "vael:redis";

await using client = await connect({
  host: "redis.example.internal",
  port: 6380,
  tls: true,
  username: "worker",
  password: "secret",
  protocol: 3,
  commandTimeoutMs: 5_000,
});
console.log(await client.ping());
```

```ts
import { connect } from "vael:redis";

await using client = await connect("redis://127.0.0.1:6379/0");
console.log(await client.ping());
```

## Classes

### RedisError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> RedisError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;RedisError&quot;</span>;
  code: <a class="vael-type-link" href="#rediserrorcode">RedisErrorCode</a>;
  <span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#rediserrorcode">RedisErrorCode</a>, message: <span class="vael-tok-kw">string</span>);
}</code></pre>

Redacted Redis client error carrying a stable `RedisErrorCode`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#rediserrorcode">RedisErrorCode</a>, message: <span class="vael-tok-kw">string</span>);</code></pre>

Construct a `RedisError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediserrorcode">RedisErrorCode</a></code></td><td>Machine-readable <code>RedisErrorCode</code>.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable redacted error description.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { RedisError } from "vael:redis";

const err = new RedisError("VAEL_REDIS_TIMEOUT", "Command timed out");
console.log(err.name, err.code, err.message);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;RedisError&quot;</span></code></td><td>Error name (<code>&quot;RedisError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>code</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediserrorcode">RedisErrorCode</a></code></td><td>Machine-readable Redis error code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Interfaces

### RedisConnectOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RedisConnectOptions {
  host: <span class="vael-tok-kw">string</span>;
  port?: <span class="vael-tok-kw">number</span>;
  username?: <span class="vael-tok-kw">string</span>;
  password?: <span class="vael-tok-kw">string</span>;
  user?: <span class="vael-tok-kw">string</span>;
  pass?: <span class="vael-tok-kw">string</span>;
  clientName?: <span class="vael-tok-kw">string</span>;
  ca?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  caCerts?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  cert?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  clientCert?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  key?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  clientKey?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  serverName?: <span class="vael-tok-kw">string</span>;
  signal?: AbortSignal;
  db?: <span class="vael-tok-kw">number</span>;
  tls?: <span class="vael-tok-kw">boolean</span>;
  protocol?: <span class="vael-tok-num">2</span> | <span class="vael-tok-num">3</span>;
  maxConnections?: <span class="vael-tok-kw">number</span>;
  connectTimeoutMs?: <span class="vael-tok-kw">number</span>;
  commandTimeoutMs?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Connection configuration accepted by `connect(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>host</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Server hostname or IP address (required).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Server TCP port (<code>1..=65535</code>, default <code>6379</code>, or <code>6380</code> when <code>tls: true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>username</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional ACL username for <code>AUTH</code> / <code>HELLO</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>password</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional password for <code>AUTH</code> / <code>HELLO</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>user</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Alias of <code>username</code> accepted for cross-client consistency; <code>username</code> wins when both are set.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>pass</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Alias of <code>password</code> accepted for cross-client consistency; <code>password</code> wins when both are set.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>clientName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional <code>CLIENT SETNAME</code> name sent during handshake.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ca</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Extra CA certificates (PEM string or DER bytes) added to the bundled webpki roots. Verification remains fail-closed; there is deliberately no option to disable it.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>caCerts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Alias of <code>ca</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cert</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Client certificate (PEM string or DER bytes) for mTLS; requires <code>key</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>clientCert</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Alias of <code>cert</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Client private key (PEM string or DER bytes) for mTLS; requires <code>cert</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>clientKey</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Alias of <code>key</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>serverName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>TLS SNI / verification name overriding <code>host</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td>AbortSignal raced against the connect attempt (JS wrapper only).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>db</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Logical database index (<code>0..=65535</code>, default <code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>tls</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable fail-closed rustls TLS transport (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>protocol</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">2</span> | <span class="vael-tok-num">3</span></code></td><td>RESP protocol version (<code>2</code> or <code>3</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxConnections</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum pooled connections (<code>1..=128</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>connectTimeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>TCP/TLS connect timeout in milliseconds (<code>1..=300000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>commandTimeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Per-command execution timeout in milliseconds (<code>1..=300000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### RedisSetOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RedisSetOptions {
  ex?: <span class="vael-tok-kw">number</span>;
  px?: <span class="vael-tok-kw">number</span>;
  nx?: <span class="vael-tok-kw">boolean</span>;
  xx?: <span class="vael-tok-kw">boolean</span>;
  keepTtl?: <span class="vael-tok-kw">boolean</span>;
  get?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `RedisClient.set()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>ex</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Expiration time in seconds (<code>EX</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>px</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Expiration time in milliseconds (<code>PX</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>nx</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Only set the key if it does not already exist (<code>NX</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>xx</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Only set the key if it already exists (<code>XX</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>keepTtl</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Retain existing time-to-live associated with <code>key</code> (<code>KEEPTTL</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>get</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Return the previous value stored at <code>key</code>, or <code>null</code> (<code>GET</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### RedisExpireOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RedisExpireOptions {
  nx?: <span class="vael-tok-kw">boolean</span>;
  xx?: <span class="vael-tok-kw">boolean</span>;
  gt?: <span class="vael-tok-kw">boolean</span>;
  lt?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `RedisClient.expire()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>nx</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Only set timeout if key has no timeout (<code>NX</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>xx</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Only set timeout if key has a timeout (<code>XX</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>gt</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Only set timeout if new expiry is greater than current (<code>GT</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>lt</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Only set timeout if new expiry is less than current (<code>LT</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### RedisSubscription

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RedisSubscription {
  unsubscribe(...channels: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  <span class="vael-tok-kw">readonly</span> closed: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  <span class="vael-tok-kw">readonly</span> lastError: <span class="vael-tok-kw">unknown</span>;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Active Redis Pub/Sub subscription handle returned by `subscribe()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Resolves on clean unsubscribe/close; rejects with the termination reason (<code>RedisError</code>, e.g. <code>VAEL_REDIS_LIMIT</code> on slow-consumer overflow) on abnormal end or a throwing <code>onMessage</code> handler.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>lastError</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Termination error recorded by the subscription pump, or <code>null</code> while healthy.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### RedisSubscription.unsubscribe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unsubscribe(...channels: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Unsubscribe from specific channels, or close the subscription if no channels are provided.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...channels</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any channel argument is not a string.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on transport or protocol failures.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const sub = await client.subscribe(["events:a", "events:b"], (msg) => console.log(msg));
await sub.unsubscribe("events:a");
await sub.unsubscribe();
```

#### RedisSubscription.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the Pub/Sub subscription and release its dedicated connection.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const sub = await client.subscribe("jobs", (msg) => console.log(msg));
await sub.close();
```

#### RedisSubscription.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the subscription asynchronously when disposed via `await using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
await using sub = await client.subscribe("jobs", (msg) => console.log(msg));
console.log(typeof sub.close);
```

### RedisClient

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RedisClient {
  command&lt;T = <a class="vael-type-link" href="#redisvalue">RedisValue</a>&gt;(cmd: <span class="vael-tok-kw">string</span>, ...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  command&lt;T = <a class="vael-type-link" href="#redisvalue">RedisValue</a>&gt;(
      cmd: <span class="vael-tok-kw">string</span>,
      ...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  command&lt;T = <a class="vael-type-link" href="#redisvalue">RedisValue</a>&gt;(
      cmd: <span class="vael-tok-kw">string</span>,
      args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;,
      options?: { signal?: AbortSignal },
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  command&lt;T = <a class="vael-type-link" href="#redisvalue">RedisValue</a>&gt;(
      args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;,
      options?: { signal?: AbortSignal },
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  ping(message?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  get(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;
  set(
      key: <a class="vael-type-link" href="#rediskey">RedisKey</a>,
      value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
      options?: <a class="vael-type-link" href="#redissetoptions">RedisSetOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;
  del(...keys: <a class="vael-type-link" href="#rediskey">RedisKey</a>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  exists(...keys: <a class="vael-type-link" href="#rediskey">RedisKey</a>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  expire(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, seconds: <span class="vael-tok-kw">number</span>, options?: <a class="vael-type-link" href="#redisexpireoptions">RedisExpireOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;
  incr(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;
  hget(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, field: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;
  hset(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, field: <a class="vael-type-link" href="#rediskey">RedisKey</a>, value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  hset(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, fields: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  hgetall(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" target="_blank" rel="noopener">Map</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;;
  lpush(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, ...values: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  rpush(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, ...values: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  lpop(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;
  rpop(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;
  lrange(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, start: <span class="vael-tok-kw">number</span>, stop: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;;
  publish(channel: <a class="vael-type-link" href="#rediskey">RedisKey</a>, message: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  subscribe(
      channels: <a class="vael-type-link" href="#rediskey">RedisKey</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#rediskey">RedisKey</a>[],
      onMessage: (message: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, channel: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#redissubscription">RedisSubscription</a>&gt;;
  psubscribe(
      patterns: <a class="vael-type-link" href="#rediskey">RedisKey</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#rediskey">RedisKey</a>[],
      onMessage: (message: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, channel: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#redissubscription">RedisSubscription</a>&gt;;
  pipeline(
      commands: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;,
      options?: { signal?: AbortSignal },
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#redisvalue">RedisValue</a> | <a class="vael-type-link" href="#rediserror">RedisError</a>&gt;&gt;;
  blockingCommand&lt;T = <a class="vael-type-link" href="#redisvalue">RedisValue</a>&gt;(cmd: <span class="vael-tok-kw">string</span>, ...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  transaction(
      commands: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;,
      options?: { signal?: AbortSignal },
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#redisvalue">RedisValue</a> | <a class="vael-type-link" href="#rediserror">RedisError</a>&gt; | <span class="vael-tok-kw">null</span>&gt;;
  mget(...keys: <a class="vael-type-link" href="#rediskey">RedisKey</a>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;&gt;;
  mset(values: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  sadd(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, ...members: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  smembers(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;;
  srem(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, ...members: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  hdel(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, ...fields: <a class="vael-type-link" href="#rediskey">RedisKey</a>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  hmget(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, ...fields: <a class="vael-type-link" href="#rediskey">RedisKey</a>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;&gt;;
  hincrby(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, field: <a class="vael-type-link" href="#rediskey">RedisKey</a>, delta: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;
  ttl(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;
  persist(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  expireat(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, unixSeconds: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  incrby(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, delta: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;
  decr(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;
  decrby(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, delta: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Connected async Redis client handle returned by `connect()`.

<div class="vael-api-sublabel">Methods</div>

#### RedisClient.command

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>command&lt;T = <a class="vael-type-link" href="#redisvalue">RedisValue</a>&gt;(cmd: <span class="vael-tok-kw">string</span>, ...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
command&lt;T = <a class="vael-type-link" href="#redisvalue">RedisValue</a>&gt;(
  cmd: <span class="vael-tok-kw">string</span>,
  ...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
command&lt;T = <a class="vael-type-link" href="#redisvalue">RedisValue</a>&gt;(
  cmd: <span class="vael-tok-kw">string</span>,
  args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;,
  options?: { signal?: AbortSignal },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
command&lt;T = <a class="vael-type-link" href="#redisvalue">RedisValue</a>&gt;(
  args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;,
  options?: { signal?: AbortSignal },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Execute an arbitrary Redis command with raw arguments.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>command(cmd, ...args)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>cmd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>command(cmd, ...args)</code></div><p>Execute a command with an explicit argument array and optional <code>AbortSignal</code>.<br><br>Stateful commands (<code>MULTI</code>, <code>EXEC</code>, <code>WATCH</code>, <code>SELECT</code>, <code>CLIENT</code>, <code>AUTH</code>, <code>HELLO</code>, subscription commands) are rejected with <code>TypeError</code> because pooled connections cannot guarantee affinity: use <code>transaction()</code>/<code>pipeline()</code> for transactions and <code>connect()</code> credentials for <code>AUTH</code>. Blocking commands (<code>BLPOP</code>, <code>BRPOP</code>, <code>XREAD BLOCK</code>, …) hold a pool permit for the whole block; use <code>blockingCommand()</code> for long polls instead.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>cmd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>command(cmd, args, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>cmd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ signal?: AbortSignal }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>command(args, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>args</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ signal?: AbortSignal }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>cmd</code> is not a non-empty string or arguments have unsupported types.<br><br>when <code>cmd</code> is a rejected stateful command or arguments have unsupported types.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on client or server failure.<br><br>(<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const added = await client.command<number>("SADD", "tags", "ts", "rust");
console.log(added);
```

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const added = await client.command<number>(["SADD", "tags", "ts"], { signal: AbortSignal.timeout(1000) });
console.log(added);
```

#### RedisClient.ping

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>ping(message?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Send `PING` with an optional message and return the server reply.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>message</code> is provided and not a string.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.ping()); // "PONG"
console.log(await client.ping("hello")); // "hello"
```

#### RedisClient.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>get(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Get string/binary value for `key`, or `null` if absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const value = await client.get("session:42");
console.log(value ?? "missing");
```

#### RedisClient.set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>set(
  key: <a class="vael-type-link" href="#rediskey">RedisKey</a>,
  value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  options?: <a class="vael-type-link" href="#redissetoptions">RedisSetOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Set `key` to `value` with optional expiration/condition flags.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#redissetoptions">RedisSetOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>key</code>, <code>value</code>, or <code>options</code> types.</li><li><code>RangeError</code> — when <code>options.ex</code> or <code>options.px</code> is outside valid integer bounds.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_CONFIG&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
await client.set("lock:job", "worker-1", { ex: 30, nx: true });
```

#### RedisClient.del

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>del(...keys: <a class="vael-type-link" href="#rediskey">RedisKey</a>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Delete one or more keys and return the number of keys removed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...keys</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when no keys are provided or any key is not a string.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const removed = await client.del("cache:a", "cache:b");
console.log(removed);
```

#### RedisClient.exists

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>exists(...keys: <a class="vael-type-link" href="#rediskey">RedisKey</a>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Count how many of the specified keys exist.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...keys</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when no keys are provided or any key is not a string.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const present = await client.exists("cache:a", "cache:b");
console.log(present);
```

#### RedisClient.expire

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>expire(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, seconds: <span class="vael-tok-kw">number</span>, options?: <a class="vael-type-link" href="#redisexpireoptions">RedisExpireOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;</code></pre>

Set a timeout on `key` in seconds (`1` if timeout was set, `0` otherwise).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>seconds</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#redisexpireoptions">RedisExpireOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string or <code>seconds</code> is not a number.</li><li><code>RangeError</code> — when <code>seconds</code> is not a finite integer.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
await client.set("temp", "1");
const ok = await client.expire("temp", 120);
console.log(ok);
```

#### RedisClient.incr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>incr(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;</code></pre>

Atomically increment integer key by `1`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const visits = await client.incr("page:visits");
console.log(visits);
```

#### RedisClient.hget

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>hget(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, field: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Get field value from hash `key`, or `null` if missing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>field</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> or <code>field</code> is not a string.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const role = await client.hget("user:1", "role");
console.log(role);
```

#### RedisClient.hset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>hset(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, field: <a class="vael-type-link" href="#rediskey">RedisKey</a>, value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
hset(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, fields: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Set `field` in hash `key` to `value`, returning number of new fields added.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>hset(key, field, value)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>field</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>hset(key, fields)</code></div><p>Set multiple fields in hash <code>key</code> from a record, returning new-field count.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fields</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>key</code>, <code>field</code>, or <code>value</code> types.<br><br>on invalid <code>key</code> or <code>fields</code> types.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.<br><br>(<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
await client.hset("user:1", "role", "admin");
```

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
await client.hset("user:1", { role: "admin", active: "1" });
```

#### RedisClient.hgetall

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>hgetall(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" target="_blank" rel="noopener">Map</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;;</code></pre>

Return all fields and values of hash `key`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" target="_blank" rel="noopener">Map</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const user = await client.hgetall("user:1");
console.log(user);
```

#### RedisClient.lpush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>lpush(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, ...values: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Prepend values to list `key`, returning resulting list length.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...values</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string or no values are provided.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const len = await client.lpush("queue:high", "job-2", "job-1");
console.log(len);
```

#### RedisClient.rpush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>rpush(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, ...values: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Append values to list `key`, returning resulting list length.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...values</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string or no values are provided.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const len = await client.rpush("queue:jobs", "job-1", "job-2");
console.log(len);
```

#### RedisClient.lpop

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>lpop(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Remove and return the first element of list `key`, or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const next = await client.lpop("queue:jobs");
console.log(next);
```

#### RedisClient.rpop

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>rpop(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Remove and return the last element of list `key`, or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const last = await client.rpop("queue:jobs");
console.log(last);
```

#### RedisClient.lrange

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>lrange(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, start: <span class="vael-tok-kw">number</span>, stop: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;;</code></pre>

Return elements `[start, stop]` from list `key`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>start</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>stop</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string or <code>start</code>/<code>stop</code> are not numbers.</li><li><code>RangeError</code> — when <code>start</code> or <code>stop</code> is not a safe integer.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const items = await client.lrange("queue:jobs", 0, -1);
console.log(items);
```

#### RedisClient.publish

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>publish(channel: <a class="vael-type-link" href="#rediskey">RedisKey</a>, message: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Publish `message` to `channel`, returning subscriber delivery count.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>channel</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>channel</code> is not a string or <code>message</code> has an invalid type.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const delivered = await client.publish("notifications", JSON.stringify({ id: 1 }));
console.log(delivered);
```

#### RedisClient.subscribe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>subscribe(
  channels: <a class="vael-type-link" href="#rediskey">RedisKey</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#rediskey">RedisKey</a>[],
  onMessage: (message: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, channel: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#redissubscription">RedisSubscription</a>&gt;;</code></pre>

Subscribe to one or more Pub/Sub channels with an async/sync message handler.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>channels</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#rediskey">RedisKey</a>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>onMessage</code></td><td><code class="vael-type-inline">(message: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, channel: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#redissubscription">RedisSubscription</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>channels</code> is invalid or <code>onMessage</code> is not a function.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_CONFIG&quot;</code>, <code>&quot;VAEL_REDIS_CONNECT&quot;</code>, <code>&quot;VAEL_REDIS_TLS&quot;</code>, <code>&quot;VAEL_REDIS_AUTH&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
await using sub = await client.subscribe("notifications", (message, channel) => {
  console.log(channel, message);
});
```

#### RedisClient.psubscribe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>psubscribe(
  patterns: <a class="vael-type-link" href="#rediskey">RedisKey</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#rediskey">RedisKey</a>[],
  onMessage: (message: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, channel: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#redissubscription">RedisSubscription</a>&gt;;</code></pre>

Pattern-subscribe (`PSUBSCRIBE`) with an async/sync message handler.
A throwing handler terminates the subscription: the error is recorded
on `sub.lastError` and rejects `sub.closed` instead of becoming an
unobserved rejection, while later messages are no longer delivered.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>patterns</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#rediskey">RedisKey</a>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>onMessage</code></td><td><code class="vael-type-inline">(message: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, channel: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#redissubscription">RedisSubscription</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>patterns</code> is invalid or <code>onMessage</code> is not a function.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_CONFIG&quot;</code>, <code>&quot;VAEL_REDIS_CONNECT&quot;</code>, <code>&quot;VAEL_REDIS_TLS&quot;</code>, <code>&quot;VAEL_REDIS_AUTH&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
await using sub = await client.psubscribe("events:*", (msg, ch) => {
  console.log(ch, msg);
});
```

#### RedisClient.pipeline

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pipeline(
  commands: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;,
  options?: { signal?: AbortSignal },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#redisvalue">RedisValue</a> | <a class="vael-type-link" href="#rediserror">RedisError</a>&gt;&gt;;</code></pre>

Execute a batch of commands in a single pipeline round-trip.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>commands</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ signal?: AbortSignal }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#redisvalue">RedisValue</a> | <a class="vael-type-link" href="#rediserror">RedisError</a>&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>commands</code> is not an array of command tuples.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on transport or framing failure (per-command server errors are returned as <code>RedisError</code> values in the result array).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const replies = await client.pipeline([
  ["SET", "k1", "v1"],
  ["INCR", "counter"],
  ["GET", "k1"],
]);
console.log(replies);
```

#### RedisClient.blockingCommand

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>blockingCommand&lt;T = <a class="vael-type-link" href="#redisvalue">RedisValue</a>&gt;(cmd: <span class="vael-tok-kw">string</span>, ...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Execute a command on a dedicated non-pooled connection (for blocking
commands such as `BLPOP` so they cannot starve the pool).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>cmd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>cmd</code> is a rejected stateful command.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const job = await client.blockingCommand("BLPOP", "jobs", 5);
console.log(job);
```

#### RedisClient.transaction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>transaction(
  commands: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;,
  options?: { signal?: AbortSignal },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#redisvalue">RedisValue</a> | <a class="vael-type-link" href="#rediserror">RedisError</a>&gt; | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Run commands atomically inside `MULTI`…`EXEC` on one pinned
connection and return the `EXEC` reply array (or `null` on `WATCH`
abort). Per-command server errors inside the `EXEC` array are
`RedisError` values; the batch itself does not throw for them.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>commands</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ signal?: AbortSignal }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#redisvalue">RedisValue</a> | <a class="vael-type-link" href="#rediserror">RedisError</a>&gt; | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>commands</code> is not an array of command tuples.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_LIMIT&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on transport or framing failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
const replies = await client.transaction([["SET", "k", "v"], ["INCR", "n"]]);
console.log(replies);
```

#### RedisClient.mget

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>mget(...keys: <a class="vael-type-link" href="#rediskey">RedisKey</a>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;&gt;;</code></pre>

Get values for multiple keys (`MGET`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...keys</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when no keys are provided.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.mget("a", "b"));
```

#### RedisClient.mset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>mset(values: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Set multiple keys from a record (`MSET`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>values</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>values</code> is not a non-empty object.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
await client.mset({ a: "1", b: "2" });
```

#### RedisClient.sadd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>sadd(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, ...members: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Add members to a set (`SADD`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...members</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when no members are provided.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.sadd("tags", "ts", "rust"));
```

#### RedisClient.smembers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>smembers(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;;</code></pre>

Return all members of a set (`SMEMBERS`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.smembers("tags"));
```

#### RedisClient.srem

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>srem(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, ...members: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Remove members from a set (`SREM`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...members</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when no members are provided.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.srem("tags", "ts"));
```

#### RedisClient.hdel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>hdel(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, ...fields: <a class="vael-type-link" href="#rediskey">RedisKey</a>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Delete hash fields (`HDEL`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...fields</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when no fields are provided.</li><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.hdel("user:1", "role"));
```

#### RedisClient.hmget

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>hmget(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, ...fields: <a class="vael-type-link" href="#rediskey">RedisKey</a>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;&gt;;</code></pre>

Get multiple hash field values (`HMGET`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...fields</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.hmget("user:1", "role", "active"));
```

#### RedisClient.hincrby

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>hincrby(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, field: <a class="vael-type-link" href="#rediskey">RedisKey</a>, delta: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;</code></pre>

Increment a hash field by `delta` (`HINCRBY`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>field</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>delta</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.hincrby("metrics", "hits", 1));
```

#### RedisClient.ttl

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>ttl(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;</code></pre>

Return remaining TTL in seconds (`TTL`; `-1` no expire, `-2` missing).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.ttl("session:42"));
```

#### RedisClient.persist

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>persist(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Remove a key's timeout (`PERSIST`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.persist("session:42"));
```

#### RedisClient.expireat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>expireat(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, unixSeconds: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Set expiry at a Unix timestamp in seconds (`EXPIREAT`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>unixSeconds</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.expireat("session:42", 1893456000));
```

#### RedisClient.incrby

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>incrby(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, delta: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;</code></pre>

Increment integer key by `delta` (`INCRBY`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>delta</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.incrby("page:visits", 5));
```

#### RedisClient.decr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>decr(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;</code></pre>

Decrement integer key by `1` (`DECR`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.decr("quota"));
```

#### RedisClient.decrby

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>decrby(key: <a class="vael-type-link" href="#rediskey">RedisKey</a>, delta: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;</code></pre>

Decrement integer key by `delta` (`DECRBY`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rediskey">RedisKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>delta</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RedisError</code> — (<code>&quot;VAEL_REDIS_CLOSED&quot;</code>, <code>&quot;VAEL_REDIS_TIMEOUT&quot;</code>, <code>&quot;VAEL_REDIS_SERVER&quot;</code>, <code>&quot;VAEL_REDIS_PROTOCOL&quot;</code>, <code>&quot;VAEL_REDIS_IO&quot;</code>) on failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.decrby("quota", 2));
```

#### RedisClient.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the Redis client connection pool. Idempotent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

const client = await connect({ host: "127.0.0.1" });
await client.ping();
await client.close();
```

#### RedisClient.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the client asynchronously when disposed via `await using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { connect } from "vael:redis";

await using client = await connect({ host: "127.0.0.1" });
console.log(await client.ping());
```

## Type Aliases

### RedisErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RedisErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_REDIS_CONFIG&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_REDIS_CONNECT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_REDIS_TLS&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_REDIS_AUTH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_REDIS_TIMEOUT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_REDIS_PROTOCOL&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_REDIS_SERVER&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_REDIS_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_REDIS_CLOSED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_REDIS_IO&quot;</span>;</code></pre>

Stable screaming-snake-case error codes reported on `RedisError.code`.

### RedisKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RedisKey = <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Redis key/field argument accepted by helpers (binary-safe).

### RedisValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RedisValue =
  | <span class="vael-tok-kw">string</span>
  | <span class="vael-tok-kw">number</span>
  | <span class="vael-tok-kw">bigint</span>
  | <span class="vael-tok-kw">boolean</span>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
  | <span class="vael-tok-kw">null</span>
  | <a class="vael-type-link" href="#redisvalue">RedisValue</a>[]
  | { [key: <span class="vael-tok-kw">string</span>]: <a class="vael-type-link" href="#redisvalue">RedisValue</a> }
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" target="_blank" rel="noopener">Map</a>&lt;<a class="vael-type-link" href="#redisvalue">RedisValue</a>, <a class="vael-type-link" href="#redisvalue">RedisValue</a>&gt;;</code></pre>

Value decoded from a RESP bulk/simple string or numeric reply.

Integers within the JS safe range decode to `number`, larger integers
and RESP3 `BigNumber` values that fit in 64 bits decode to `bigint`,
and only arbitrary-precision big numbers beyond 64 bits stay strings.
Hash replies without binary keys are null-prototype records; replies
containing binary or non-string keys decode to a `Map` instead.
