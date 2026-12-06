---
title: "node:diagnostics_channel"
description: "Node-compatible diagnostics channels for publishing and subscribing to named diagnostic message streams (`node:diagnostics_channel`)."
---

Node-compatible diagnostics channels for publishing and subscribing to named
diagnostic message streams (`node:diagnostics_channel`).

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:diagnostics_channel"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { channel, subscribe } from "node:diagnostics_channel";

subscribe("app:events", (message, name) => {
  console.log(name, message);
});
channel("app:events").publish({ ok: true });
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#channel"><div class="vael-api-toc-name"><code>channel</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Look up or create the shared <code>Channel</code> registered under <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#hassubscribers"><div class="vael-api-toc-name"><code>hasSubscribers</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if the named channel currently has any subscribers.</div></a>
<a class="vael-api-toc-item" href="#subscribe"><div class="vael-api-toc-name"><code>subscribe</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Subscribe <code>onMessage</code> to the channel named <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#unsubscribe"><div class="vael-api-toc-name"><code>unsubscribe</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Unsubscribe <code>onMessage</code> from the channel named <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#tracingchannel"><div class="vael-api-toc-name"><code>tracingChannel</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create or retrieve a <code>TracingChannel</code> for <code>nameOrChannels</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#channel-1"><div class="vael-api-toc-name"><code>Channel</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Named diagnostic channel supporting zero-overhead subscriber checks and synchronous message publishing.</div></a>
<a class="vael-api-toc-item" href="#tracingchannel-1"><div class="vael-api-toc-name"><code>TracingChannel</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Coordinated set of five diagnostic channels (<code>start</code>, <code>end</code>, <code>asyncStart</code>, <code>asyncEnd</code>, <code>error</code>) for tracing synchronous, promise, and cal...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#channelstore"><div class="vael-api-toc-name"><code>ChannelStore</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Store-binding interface compatible with <code>AsyncLocalStorage</code>.</div></a>
<a class="vael-api-toc-item" href="#tracingchannelcollection"><div class="vael-api-toc-name"><code>TracingChannelCollection</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Collection of five lifecycle channels backing a <code>TracingChannel</code>.</div></a>
<a class="vael-api-toc-item" href="#tracingchannelsubscribers"><div class="vael-api-toc-name"><code>TracingChannelSubscribers</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Subscriber callbacks accepted by <code>TracingChannel.subscribe()</code> and <code>TracingChannel.unsubscribe()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#channellistener"><div class="vael-api-toc-name"><code>ChannelListener</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Callback invoked whenever a message is published to a <code>Channel</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:diagnostics_channel</code> API.</div></a>
</div></div>
</div>

## Functions

### channel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> channel(name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <a class="vael-type-link" href="#channel-1">Channel</a>;</code></pre>

Look up or create the shared `Channel` registered under `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Channel name or symbol.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#channel-1">Channel</a></code> — The shared <code>Channel</code> instance for <code>name</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { channel } from "node:diagnostics_channel";

const ch = channel("cache:hit");
ch.publish({ key: "user:1" });
```

### hasSubscribers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hasSubscribers(name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the named channel currently has any subscribers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Channel name or symbol.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if subscribers exist, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { channel, hasSubscribers } from "node:diagnostics_channel";

if (hasSubscribers("cache:hit")) {
  channel("cache:hit").publish({ key: "user:1" });
}
```

### subscribe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> subscribe(name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, onMessage: <a class="vael-type-link" href="#channellistener">ChannelListener</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Subscribe `onMessage` to the channel named `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Channel name or symbol.</td></tr><tr><td><code>onMessage</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channellistener">ChannelListener</a></code></td><td>Subscriber callback.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { subscribe } from "node:diagnostics_channel";

subscribe("cache:hit", (message) => {
  console.log("cache hit:", message);
});
```

### unsubscribe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unsubscribe(name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, onMessage: <a class="vael-type-link" href="#channellistener">ChannelListener</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Unsubscribe `onMessage` from the channel named `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Channel name or symbol.</td></tr><tr><td><code>onMessage</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channellistener">ChannelListener</a></code></td><td>Subscriber callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if the listener was registered and removed, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { subscribe, unsubscribe } from "node:diagnostics_channel";

const onHit = (msg: unknown) => console.log(msg);
subscribe("cache:hit", onHit);
unsubscribe("cache:hit", onHit);
```

### tracingChannel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> tracingChannel&lt;ContextType = <span class="vael-tok-kw">unknown</span>&gt;(
  nameOrChannels: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#tracingchannelcollection">TracingChannelCollection</a>,
): <a class="vael-type-link" href="#tracingchannel-1">TracingChannel</a>&lt;ContextType&gt;;</code></pre>

Create or retrieve a `TracingChannel` for `nameOrChannels`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>nameOrChannels</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#tracingchannelcollection">TracingChannelCollection</a></code></td><td>Base channel name or existing <code>TracingChannelCollection</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#tracingchannel-1">TracingChannel</a>&lt;ContextType&gt;</code> — A <code>TracingChannel</code> instance.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { tracingChannel } from "node:diagnostics_channel";

const tc = tracingChannel<{ op: string }>("sql:query");
tc.subscribe({
  start(ctx) {
    console.log("start", ctx.op);
  },
});
```

## Classes

### Channel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Channel {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>;
  <span class="vael-tok-kw">readonly</span> hasSubscribers: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">constructor</span>(name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>);
  publish(message: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;
  subscribe(onMessage: <a class="vael-type-link" href="#channellistener">ChannelListener</a>): <span class="vael-tok-kw">void</span>;
  unsubscribe(onMessage: <a class="vael-type-link" href="#channellistener">ChannelListener</a>): <span class="vael-tok-kw">boolean</span>;
  bindStore&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(store: <a class="vael-type-link" href="#channelstore">ChannelStore</a>&lt;T&gt;, transform?: (context: <span class="vael-tok-kw">unknown</span>) =&gt; T): <span class="vael-tok-kw">void</span>;
  unbindStore(store: <a class="vael-type-link" href="#channelstore">ChannelStore</a>&lt;<span class="vael-tok-kw">any</span>&gt;): <span class="vael-tok-kw">boolean</span>;
  runStores&lt;R, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[]&gt;(
      context: <span class="vael-tok-kw">unknown</span>,
      fn: (...args: TArgs) =&gt; R,
      thisArg?: <span class="vael-tok-kw">unknown</span>,
      ...args: TArgs
    ): R;
}</code></pre>

Named diagnostic channel supporting zero-overhead subscriber checks and
synchronous message publishing.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>);</code></pre>

Construct a standalone `Channel` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Channel name or symbol.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Channel } from "node:diagnostics_channel";

const ch = new Channel("custom:metrics");
console.log(ch.name, ch.hasSubscribers);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Canonical name or symbol identifying this channel.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>hasSubscribers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when one or more subscribers are attached to this channel.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Channel.publish

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>publish(message: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Publish `message` synchronously to every current subscriber.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Payload delivered to subscribers.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { channel } from "node:diagnostics_channel";

const ch = channel("http:request");
if (ch.hasSubscribers) {
  ch.publish({ method: "GET", url: "/health" });
}
```

#### Channel.subscribe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>subscribe(onMessage: <a class="vael-type-link" href="#channellistener">ChannelListener</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Attach a listener function to this channel.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>onMessage</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channellistener">ChannelListener</a></code></td><td>Subscriber callback.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { channel } from "node:diagnostics_channel";

const ch = channel("db:query");
ch.subscribe((message, name) => {
  console.log(name, message);
});
```

#### Channel.unsubscribe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unsubscribe(onMessage: <a class="vael-type-link" href="#channellistener">ChannelListener</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Detach a previously subscribed listener function.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>onMessage</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channellistener">ChannelListener</a></code></td><td>Subscriber callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>onMessage</code> was registered and removed, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { channel } from "node:diagnostics_channel";

const ch = channel("db:query");
const listener = (msg: unknown) => console.log(msg);
ch.subscribe(listener);
console.log(ch.unsubscribe(listener)); // true
```

#### Channel.bindStore

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>bindStore&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(store: <a class="vael-type-link" href="#channelstore">ChannelStore</a>&lt;T&gt;, transform?: (context: <span class="vael-tok-kw">unknown</span>) =&gt; T): <span class="vael-tok-kw">void</span>;</code></pre>

Bind an `AsyncLocalStorage`-compatible store to run during `runStores()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>store</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channelstore">ChannelStore</a>&lt;T&gt;</code></td><td>Store instance to bind.</td></tr><tr><td><code>transform</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(context: <span class="vael-tok-kw">unknown</span>) =&gt; T</code></td><td>Optional context mapper <code>(context) =&gt; storeValue</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncLocalStorage } from "node:async_hooks";
import { channel } from "node:diagnostics_channel";

const als = new AsyncLocalStorage<string>();
const ch = channel("jobs:run");
ch.bindStore(als, (ctx) => (ctx as { jobId: string }).jobId);
```

#### Channel.unbindStore

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unbindStore(store: <a class="vael-type-link" href="#channelstore">ChannelStore</a>&lt;<span class="vael-tok-kw">any</span>&gt;): <span class="vael-tok-kw">boolean</span>;</code></pre>

Unbind a previously bound store from this channel.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>store</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channelstore">ChannelStore</a>&lt;<span class="vael-tok-kw">any</span>&gt;</code></td><td>Store instance to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>store</code> was bound and removed, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncLocalStorage } from "node:async_hooks";
import { channel } from "node:diagnostics_channel";

const als = new AsyncLocalStorage<string>();
const ch = channel("jobs:run");
ch.bindStore(als);
console.log(ch.unbindStore(als)); // true
```

#### Channel.runStores

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>runStores&lt;R, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[]&gt;(
  context: <span class="vael-tok-kw">unknown</span>,
  fn: (...args: TArgs) =&gt; R,
  thisArg?: <span class="vael-tok-kw">unknown</span>,
  ...args: TArgs
): R;</code></pre>

Publish `context` and invoke `fn` inside all bound stores.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>context</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Context payload published to subscribers and passed to bound stores.</td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">(...args: TArgs) =&gt; R</code></td><td>Function executed within bound stores.</td></tr><tr><td><code>thisArg</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional <code>this</code> binding for <code>fn</code>.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline">TArgs</code></td><td>Positional arguments forwarded to <code>fn</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">R</code> — Return value of <code>fn</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncLocalStorage } from "node:async_hooks";
import { channel } from "node:diagnostics_channel";

const als = new AsyncLocalStorage<{ id: number }>();
const ch = channel("jobs:run");
ch.bindStore(als);
const id = ch.runStores({ id: 7 }, () => als.getStore()?.id);
console.log(id); // 7
```

### TracingChannel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> TracingChannel&lt;ContextType = <span class="vael-tok-kw">unknown</span>&gt; {
  <span class="vael-tok-kw">readonly</span> start: <a class="vael-type-link" href="#channel-1">Channel</a>;
  <span class="vael-tok-kw">readonly</span> end: <a class="vael-type-link" href="#channel-1">Channel</a>;
  <span class="vael-tok-kw">readonly</span> asyncStart: <a class="vael-type-link" href="#channel-1">Channel</a>;
  <span class="vael-tok-kw">readonly</span> asyncEnd: <a class="vael-type-link" href="#channel-1">Channel</a>;
  <span class="vael-tok-kw">readonly</span> error: <a class="vael-type-link" href="#channel-1">Channel</a>;
  <span class="vael-tok-kw">readonly</span> hasSubscribers: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">constructor</span>(nameOrChannels: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#tracingchannelcollection">TracingChannelCollection</a>);
  subscribe(subscribers: <a class="vael-type-link" href="#tracingchannelsubscribers">TracingChannelSubscribers</a>&lt;ContextType&gt;): <span class="vael-tok-kw">void</span>;
  unsubscribe(subscribers: <a class="vael-type-link" href="#tracingchannelsubscribers">TracingChannelSubscribers</a>&lt;ContextType&gt;): <span class="vael-tok-kw">boolean</span>;
  traceSync&lt;T, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[], TThis = <span class="vael-tok-kw">unknown</span>&gt;(
      fn: (<span class="vael-tok-kw">this</span>: TThis, ...args: TArgs) =&gt; T,
      context?: ContextType,
      thisArg?: TThis,
      ...args: TArgs
    ): T;
  tracePromise&lt;T, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[], TThis = <span class="vael-tok-kw">unknown</span>&gt;(
      fn: (<span class="vael-tok-kw">this</span>: TThis, ...args: TArgs) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;,
      context?: ContextType,
      thisArg?: TThis,
      ...args: TArgs
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  traceCallback&lt;TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[], TThis = <span class="vael-tok-kw">unknown</span>&gt;(
      fn: (<span class="vael-tok-kw">this</span>: TThis, ...args: TArgs) =&gt; <span class="vael-tok-kw">unknown</span>,
      position?: <span class="vael-tok-kw">number</span>,
      context?: ContextType,
      thisArg?: TThis,
      ...args: TArgs
    ): <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Coordinated set of five diagnostic channels (`start`, `end`, `asyncStart`,
`asyncEnd`, `error`) for tracing synchronous, promise, and callback calls.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(nameOrChannels: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#tracingchannelcollection">TracingChannelCollection</a>);</code></pre>

Construct a `TracingChannel` from a base channel name or channel map.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>nameOrChannels</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#tracingchannelcollection">TracingChannelCollection</a></code></td><td>Base channel name or existing <code>TracingChannelCollection</code>.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { TracingChannel } from "node:diagnostics_channel";

const tc = new TracingChannel<{ op: string }>("app:db");
console.log(tc.start.name);
```

```ts
import { channel, TracingChannel } from "node:diagnostics_channel";

const tc = new TracingChannel({
  start: channel("app:start"),
  end: channel("app:end"),
  asyncStart: channel("app:asyncStart"),
  asyncEnd: channel("app:asyncEnd"),
  error: channel("app:error"),
});
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channel-1">Channel</a></code></td><td>Channel published when a traced call starts.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channel-1">Channel</a></code></td><td>Channel published when a traced call's synchronous frame ends.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>asyncStart</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channel-1">Channel</a></code></td><td>Channel published when a traced async continuation begins.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>asyncEnd</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channel-1">Channel</a></code></td><td>Channel published when a traced async continuation ends.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channel-1">Channel</a></code></td><td>Channel published when a traced call throws or rejects.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>hasSubscribers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> if any of the five constituent channels has subscribers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### TracingChannel.subscribe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>subscribe(subscribers: <a class="vael-type-link" href="#tracingchannelsubscribers">TracingChannelSubscribers</a>&lt;ContextType&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Subscribe handlers to the matching channels of this `TracingChannel`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>subscribers</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#tracingchannelsubscribers">TracingChannelSubscribers</a>&lt;ContextType&gt;</code></td><td>Map of channel callbacks to register.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { tracingChannel } from "node:diagnostics_channel";

const tc = tracingChannel<{ route: string }>("http:handler");
tc.subscribe({
  start(ctx) {
    console.log("starting:", ctx.route);
  },
  error(ctx) {
    console.error("failed:", ctx.route);
  },
});
```

#### TracingChannel.unsubscribe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unsubscribe(subscribers: <a class="vael-type-link" href="#tracingchannelsubscribers">TracingChannelSubscribers</a>&lt;ContextType&gt;): <span class="vael-tok-kw">boolean</span>;</code></pre>

Unsubscribe previously registered handlers from this `TracingChannel`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>subscribers</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#tracingchannelsubscribers">TracingChannelSubscribers</a>&lt;ContextType&gt;</code></td><td>Map of channel callbacks to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if all specified handlers were removed, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { tracingChannel } from "node:diagnostics_channel";

const tc = tracingChannel<{ route: string }>("http:handler");
const handlers = { start: (ctx: { route: string }) => console.log(ctx.route) };
tc.subscribe(handlers);
console.log(tc.unsubscribe(handlers)); // true
```

#### TracingChannel.traceSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>traceSync&lt;T, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[], TThis = <span class="vael-tok-kw">unknown</span>&gt;(
  fn: (<span class="vael-tok-kw">this</span>: TThis, ...args: TArgs) =&gt; T,
  context?: ContextType,
  thisArg?: TThis,
  ...args: TArgs
): T;</code></pre>

Trace a synchronous function invocation across `start`, `end`, and `error`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">this</span>: TThis, ...args: TArgs) =&gt; T</code></td><td>Synchronous function to execute.</td></tr><tr><td><code>context</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">ContextType</code></td><td>Context object passed to channel subscribers.</td></tr><tr><td><code>thisArg</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">TThis</code></td><td>Optional <code>this</code> binding for <code>fn</code>.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline">TArgs</code></td><td>Positional arguments forwarded to <code>fn</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code> — Return value of <code>fn</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { tracingChannel } from "node:diagnostics_channel";

const tc = tracingChannel<{ name: string }>("math:add");
const sum = tc.traceSync((a: number, b: number) => a + b, { name: "add" }, undefined, 2, 3);
console.log(sum); // 5
```

#### TracingChannel.tracePromise

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>tracePromise&lt;T, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[], TThis = <span class="vael-tok-kw">unknown</span>&gt;(
  fn: (<span class="vael-tok-kw">this</span>: TThis, ...args: TArgs) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;,
  context?: ContextType,
  thisArg?: TThis,
  ...args: TArgs
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Trace a promise-returning function across `start`, `end`, `asyncStart`,
`asyncEnd`, and `error`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">this</span>: TThis, ...args: TArgs) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code></td><td>Async or promise-returning function to execute.</td></tr><tr><td><code>context</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">ContextType</code></td><td>Context object passed to channel subscribers.</td></tr><tr><td><code>thisArg</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">TThis</code></td><td>Optional <code>this</code> binding for <code>fn</code>.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline">TArgs</code></td><td>Positional arguments forwarded to <code>fn</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise returned by <code>fn</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { tracingChannel } from "node:diagnostics_channel";

const tc = tracingChannel<{ url: string }>("http:json");
const data = await tc.tracePromise(async (u: string) => ({ ok: true, u }), { url: "/api" }, undefined, "/api");
console.log(data.ok);
```

#### TracingChannel.traceCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>traceCallback&lt;TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[], TThis = <span class="vael-tok-kw">unknown</span>&gt;(
  fn: (<span class="vael-tok-kw">this</span>: TThis, ...args: TArgs) =&gt; <span class="vael-tok-kw">unknown</span>,
  position?: <span class="vael-tok-kw">number</span>,
  context?: ContextType,
  thisArg?: TThis,
  ...args: TArgs
): <span class="vael-tok-kw">unknown</span>;</code></pre>

Trace a callback-style function across `start`, `end`, `asyncStart`,
`asyncEnd`, and `error`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">this</span>: TThis, ...args: TArgs) =&gt; <span class="vael-tok-kw">unknown</span></code></td><td>Callback-accepting function to execute.</td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zero-based or negative index of the callback parameter (default <code>-1</code>).</td></tr><tr><td><code>context</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">ContextType</code></td><td>Context object passed to channel subscribers.</td></tr><tr><td><code>thisArg</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">TThis</code></td><td>Optional <code>this</code> binding for <code>fn</code>.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline">TArgs</code></td><td>Positional arguments forwarded to <code>fn</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code> — Return value of <code>fn</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { tracingChannel } from "node:diagnostics_channel";

const tc = tracingChannel<{ task: string }>("io:read");
tc.traceCallback(
  (cb: (err: Error | null, val: string) => void) => cb(null, "done"),
  -1,
  { task: "read" },
  undefined,
  (_err: Error | null, val: string) => console.log(val),
);
```

## Interfaces

### ChannelStore

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ChannelStore&lt;T = <span class="vael-tok-kw">unknown</span>&gt; {
  run&lt;R, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[]&gt;(context: T, fn: (...args: TArgs) =&gt; R, ...args: TArgs): R;
}</code></pre>

Store-binding interface compatible with `AsyncLocalStorage`.

<div class="vael-api-sublabel">Methods</div>

#### ChannelStore.run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>run&lt;R, TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[] = <span class="vael-tok-kw">any</span>[]&gt;(context: T, fn: (...args: TArgs) =&gt; R, ...args: TArgs): R;</code></pre>

Run `fn` synchronously within the given store `context`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>context</code></td><td><code class="vael-type-inline">T</code></td><td>Context value to bind.</td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">(...args: TArgs) =&gt; R</code></td><td>Callback to invoke.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline">TArgs</code></td><td>Arguments forwarded to <code>fn</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">R</code> — Return value of <code>fn</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AsyncLocalStorage } from "node:async_hooks";
import type { ChannelStore } from "node:diagnostics_channel";

const store: ChannelStore<string> = new AsyncLocalStorage<string>();
const result = store.run("req-1", (prefix: string) => `${prefix}:ok`, "id");
console.log(result);
```

### TracingChannelCollection

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TracingChannelCollection {
  start: <a class="vael-type-link" href="#channel-1">Channel</a>;
  end: <a class="vael-type-link" href="#channel-1">Channel</a>;
  asyncStart: <a class="vael-type-link" href="#channel-1">Channel</a>;
  asyncEnd: <a class="vael-type-link" href="#channel-1">Channel</a>;
  error: <a class="vael-type-link" href="#channel-1">Channel</a>;
}</code></pre>

Collection of five lifecycle channels backing a `TracingChannel`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>start</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channel-1">Channel</a></code></td><td>Channel published when a traced operation begins.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>end</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channel-1">Channel</a></code></td><td>Channel published when the synchronous part of a traced operation ends.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>asyncStart</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channel-1">Channel</a></code></td><td>Channel published when the async continuation of a traced operation starts.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>asyncEnd</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channel-1">Channel</a></code></td><td>Channel published when the async continuation of a traced operation finishes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>error</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#channel-1">Channel</a></code></td><td>Channel published when a traced operation throws or rejects.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### TracingChannelSubscribers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TracingChannelSubscribers&lt;ContextType = <span class="vael-tok-kw">unknown</span>&gt; {
  start?: (message: ContextType) =&gt; <span class="vael-tok-kw">void</span>;
  end?: (message: ContextType) =&gt; <span class="vael-tok-kw">void</span>;
  asyncStart?: (message: ContextType) =&gt; <span class="vael-tok-kw">void</span>;
  asyncEnd?: (message: ContextType) =&gt; <span class="vael-tok-kw">void</span>;
  error?: (message: ContextType) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

Subscriber callbacks accepted by `TracingChannel.subscribe()` and
`TracingChannel.unsubscribe()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(message: ContextType) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Invoked on the <code>start</code> channel.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(message: ContextType) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Invoked on the <code>end</code> channel.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>asyncStart</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(message: ContextType) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Invoked on the <code>asyncStart</code> channel.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>asyncEnd</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(message: ContextType) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Invoked on the <code>asyncEnd</code> channel.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(message: ContextType) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Invoked on the <code>error</code> channel.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### ChannelListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ChannelListener = (message: <span class="vael-tok-kw">unknown</span>, name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Callback invoked whenever a message is published to a `Channel`.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** `Channel` constructor. @since 0.0.0-alpha.2 */</span>
  Channel: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#channel-1">Channel</a>;
  <span class="vael-tok-cmt">/** `TracingChannel` constructor. @since 0.0.0-alpha.2 */</span>
  TracingChannel: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#tracingchannel-1">TracingChannel</a>;
  <span class="vael-tok-cmt">/** Look up or create a shared channel. @since 0.0.0-alpha.2 */</span>
  channel: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#channel">channel</a>;
  <span class="vael-tok-cmt">/** Check whether a channel has subscribers. @since 0.0.0-alpha.2 */</span>
  hasSubscribers: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#hassubscribers">hasSubscribers</a>;
  <span class="vael-tok-cmt">/** Subscribe a listener to a named channel. @since 0.0.0-alpha.2 */</span>
  subscribe: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#subscribe">subscribe</a>;
  <span class="vael-tok-cmt">/** Unsubscribe a listener from a named channel. @since 0.0.0-alpha.2 */</span>
  unsubscribe: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#unsubscribe">unsubscribe</a>;
  <span class="vael-tok-cmt">/** Create a `TracingChannel`. @since 0.0.0-alpha.2 */</span>
  tracingChannel: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#tracingchannel">tracingChannel</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing the `node:diagnostics_channel` API.
