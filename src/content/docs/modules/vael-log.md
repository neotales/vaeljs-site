---
title: "vael:log"
description: "Structured logging facade with pluggable providers, lazy level checks, dynamic (including function-valued) child bindings, two-stage secr..."
---

Structured logging facade with pluggable providers, lazy level checks,
dynamic (including function-valued) child bindings, two-stage secret
redaction, and automatic correlation with the active `vael:trace` span.

Available in both `vjs` (V8) and `vjs-lite` (QuickJS, zero-Tokio) and in
the `wasm32` playground runtime. `vael:console` is unaffected.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:log"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-log</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Available on <code>vjs</code>, <code>vjs-lite</code>, and <code>wasm32</code>.</div>
</div>

## Example

```ts
import { createLogger, ConsoleProvider, setDefaultProvider } from "vael:log";

setDefaultProvider(new ConsoleProvider({ level: "info", format: "auto" }));
const log = createLogger({ name: "auth.session" });
log.debug(() => ["token cache state", { keys: 3 }]); // thunk skipped when disabled
log.child({ tenant: "acme" }).info("session issued", { method: "passkey" });
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#createlogger"><div class="vael-api-toc-name"><code>createLogger</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Create a logger facade; inherits the active span's trace correlation.</div></a>
<a class="vael-api-toc-item" href="#setdefaultprovider"><div class="vael-api-toc-name"><code>setDefaultProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Install the realm-wide default provider (honors <code>{ lock, veto }</code>).</div></a>
<a class="vael-api-toc-item" href="#getdefaultprovider"><div class="vael-api-toc-name"><code>getDefaultProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Return the realm-wide default log provider. When the provider is locked, returns a frozen read-only facade rather than a mutable live ins...</div></a>
<a class="vael-api-toc-item" href="#resetdefaultprovider"><div class="vael-api-toc-name"><code>resetDefaultProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Reset to a fresh console provider. Throws <code>TelemetryError</code> (<code>VAEL_TELEMETRY_PROVIDER_LOCKED</code>) when the default provider is locked.</div></a>
<a class="vael-api-toc-item" href="#definelogprovider"><div class="vael-api-toc-name"><code>defineLogProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Validate and brand a community log provider <code>{ emit, flush?, shutdown? }</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#telemetryerror"><div class="vael-api-toc-name"><code>TelemetryError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Error type for provider lock/veto and entropy failures; <code>code</code> is stable.</div></a>
<a class="vael-api-toc-item" href="#consoleprovider"><div class="vael-api-toc-name"><code>ConsoleProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#memoryprovider"><div class="vael-api-toc-name"><code>MemoryProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#noopprovider"><div class="vael-api-toc-name"><code>NoopProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#secretredactor"><div class="vael-api-toc-name"><code>SecretRedactor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Registry of literal secret values scrubbed (longest-first) from output.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#logrecord"><div class="vael-api-toc-name"><code>LogRecord</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A structured log record handed to a provider's <code>emit</code>.</div></a>
<a class="vael-api-toc-item" href="#logproviderlike"><div class="vael-api-toc-name"><code>LogProviderLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Any plain object with <code>emit(record)</code> works as a custom provider.</div></a>
<a class="vael-api-toc-item" href="#logproviderspec"><div class="vael-api-toc-name"><code>LogProviderSpec</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#consoleprovideroptions"><div class="vael-api-toc-name"><code>ConsoleProviderOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#loggeroptions"><div class="vael-api-toc-name"><code>LoggerOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#setprovideroptions"><div class="vael-api-toc-name"><code>SetProviderOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#logbindings"><div class="vael-api-toc-name"><code>LogBindings</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Static or lazy bindings; function values run only when the level is enabled.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#loglevel"><div class="vael-api-toc-name"><code>LogLevel</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Numeric severity ranks; higher is more severe.</div></a>
</div></div>
</div>

## Functions

### createLogger

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createLogger(opts?: <a class="vael-type-link" href="#loggeroptions">LoggerOptions</a>): Logger;</code></pre>

Create a logger facade; inherits the active span's trace correlation.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#loggeroptions">LoggerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">Logger</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogger } from "vael:log";

const log = createLogger({ name: "orders", bindings: { env: "prod" } });
log.info("order placed", { orderId: "ord-42" });
```

### setDefaultProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setDefaultProvider(provider: <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>, opts?: <a class="vael-type-link" href="#setprovideroptions">SetProviderOptions</a>): <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>;</code></pre>

Install the realm-wide default provider (honors `{ lock, veto }`).

**Provider lock contract:** Once locked (via `{ lock: true }` or host
`RuntimeOptions::with_telemetry_provider_lock(true)`), subsequent calls to
`setDefaultProvider` or `resetDefaultProvider` throw `TelemetryError` with
code `VAEL_TELEMETRY_PROVIDER_LOCKED`, and `getDefaultProvider()` returns a
frozen facade so guest code cannot mutate the active pipeline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>provider</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logproviderlike">LogProviderLike</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#setprovideroptions">SetProviderOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logproviderlike">LogProviderLike</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleProvider, setDefaultProvider } from "vael:log";

setDefaultProvider(new ConsoleProvider({ format: "ndjson", level: "info" }), { lock: true });
```

### getDefaultProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getDefaultProvider(): <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>;</code></pre>

Return the realm-wide default log provider. When the provider is locked,
returns a frozen read-only facade rather than a mutable live instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logproviderlike">LogProviderLike</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getDefaultProvider } from "vael:log";

const provider = getDefaultProvider();
console.log(provider.name);
```

### resetDefaultProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resetDefaultProvider(): <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>;</code></pre>

Reset to a fresh console provider. Throws `TelemetryError`
(`VAEL_TELEMETRY_PROVIDER_LOCKED`) when the default provider is locked.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logproviderlike">LogProviderLike</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resetDefaultProvider } from "vael:log";

const provider = resetDefaultProvider();
console.log(provider.name);
```

### defineLogProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> defineLogProvider(spec: <a class="vael-type-link" href="#logproviderspec">LogProviderSpec</a>): <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>;</code></pre>

Validate and brand a community log provider `{ emit, flush?, shutdown? }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>spec</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logproviderspec">LogProviderSpec</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logproviderlike">LogProviderLike</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { defineLogProvider, setDefaultProvider, type LogRecord } from "vael:log";

const sink = defineLogProvider({
  name: "custom",
  emit(record: LogRecord) {
    console.log(record.message);
  },
});
setDefaultProvider(sink);
```

## Classes

### TelemetryError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> TelemetryError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">constructor</span>(code: <span class="vael-tok-kw">string</span>, message?: <span class="vael-tok-kw">string</span>);
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-kw">string</span>;
}</code></pre>

Error type for provider lock/veto and entropy failures; `code` is stable.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <span class="vael-tok-kw">string</span>, message?: <span class="vael-tok-kw">string</span>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TelemetryError } from "vael:log";

const err = new TelemetryError("VAEL_TELEMETRY_PROVIDER_LOCKED", "provider is locked");
console.log(err.code);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### ConsoleProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ConsoleProvider <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a> {
  <span class="vael-tok-kw">constructor</span>(opts?: <a class="vael-type-link" href="#consoleprovideroptions">ConsoleProviderOptions</a>);
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;
  flush(): <span class="vael-tok-kw">void</span>;
  shutdown(): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(opts?: <a class="vael-type-link" href="#consoleprovideroptions">ConsoleProviderOptions</a>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#consoleprovideroptions">ConsoleProviderOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleProvider, setDefaultProvider } from "vael:log";

const provider = new ConsoleProvider({ format: "json", level: "info" });
setDefaultProvider(provider);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ConsoleProvider.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logrecord">LogRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleProvider } from "vael:log";

const provider = new ConsoleProvider({ format: "json" });
provider.emit({
  timestamp: new Date().toISOString(),
  level: "info",
  target: "app",
  logger: "app",
  message: "ready",
  fields: {},
});
```

#### ConsoleProvider.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleProvider } from "vael:log";

const provider = new ConsoleProvider();
provider.flush();
```

#### ConsoleProvider.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleProvider } from "vael:log";

const provider = new ConsoleProvider();
provider.shutdown();
```

### MemoryProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> MemoryProvider <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a> {
  <span class="vael-tok-kw">constructor</span>(opts?: { level?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> });
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  records: <a class="vael-type-link" href="#logrecord">LogRecord</a>[];
  emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;
  clear(): <span class="vael-tok-kw">void</span>;
  flush(): <span class="vael-tok-kw">void</span>;
  shutdown(): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(opts?: { level?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> });</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ level?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryProvider, createLogger } from "vael:log";

const memory = new MemoryProvider({ level: "debug" });
const log = createLogger({ name: "test", provider: memory });
log.info("captured");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>records</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logrecord">LogRecord</a>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### MemoryProvider.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logrecord">LogRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryProvider } from "vael:log";

const memory = new MemoryProvider();
memory.emit({
  timestamp: new Date().toISOString(),
  level: "info",
  target: "app",
  logger: "app",
  message: "ok",
  fields: {},
});
```

#### MemoryProvider.clear

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>clear(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryProvider } from "vael:log";

const memory = new MemoryProvider();
memory.clear();
```

#### MemoryProvider.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryProvider } from "vael:log";

const memory = new MemoryProvider();
memory.flush();
```

#### MemoryProvider.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryProvider } from "vael:log";

const memory = new MemoryProvider();
memory.shutdown();
```

### NoopProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> NoopProvider <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a> {
  <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;
  flush(): <span class="vael-tok-kw">void</span>;
  shutdown(): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopProvider, createLogger } from "vael:log";

const log = createLogger({ provider: new NoopProvider() });
log.info("dropped");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### NoopProvider.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logrecord">LogRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopProvider } from "vael:log";

const noop = new NoopProvider();
noop.emit({
  timestamp: new Date().toISOString(),
  level: "info",
  target: "app",
  logger: "app",
  message: "ignored",
  fields: {},
});
```

#### NoopProvider.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopProvider } from "vael:log";

new NoopProvider().flush();
```

#### NoopProvider.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopProvider } from "vael:log";

new NoopProvider().shutdown();
```

### SecretRedactor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> SecretRedactor {
  <span class="vael-tok-kw">constructor</span>(secrets?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]);
  register(secret: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  add(secret: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  redact(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  scrubValue&lt;T&gt;(value: T): T;
}</code></pre>

Registry of literal secret values scrubbed (longest-first) from output.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(secrets?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>secrets</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { SecretRedactor } from "vael:log";

const redactor = new SecretRedactor(["tok_live_123456"]);
console.log(redactor.redact("bearer tok_live_123456"));
```

<div class="vael-api-sublabel">Methods</div>

#### SecretRedactor.register

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>register(secret: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>secret</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { SecretRedactor } from "vael:log";

const redactor = new SecretRedactor();
redactor.register("sk_secret_value");
```

#### SecretRedactor.add

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>add(secret: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>secret</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { SecretRedactor } from "vael:log";

const redactor = new SecretRedactor();
redactor.add("api_key_987654");
```

#### SecretRedactor.redact

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>redact(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { SecretRedactor } from "vael:log";

const redactor = new SecretRedactor("s3cr3t");
const safe = redactor.redact("token=s3cr3t");
```

#### SecretRedactor.scrubValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>scrubValue&lt;T&gt;(value: T): T;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { SecretRedactor } from "vael:log";

const redactor = new SecretRedactor("s3cr3t");
const safeObj = redactor.scrubValue({ note: "uses s3cr3t" });
```

## Interfaces

### LogRecord

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LogRecord {
  timestamp: <span class="vael-tok-kw">string</span>;
  level: <span class="vael-tok-kw">string</span>;
  target: <span class="vael-tok-kw">string</span>;
  logger: <span class="vael-tok-kw">string</span>;
  message: <span class="vael-tok-kw">string</span>;
  fields: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  trace_id?: <span class="vael-tok-kw">string</span>;
  span_id?: <span class="vael-tok-kw">string</span>;
  trace_flags?: <span class="vael-tok-kw">number</span>;
}</code></pre>

A structured log record handed to a provider's `emit`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timestamp</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>target</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>logger</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>message</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>fields</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>trace_id</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>span_id</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>trace_flags</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### LogProviderLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LogProviderLike {
  name?: <span class="vael-tok-kw">string</span>;
  level?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;
  flush?(): <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  shutdown?(): <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Any plain object with `emit(record)` works as a custom provider.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### LogProviderLike.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logrecord">LogRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { defineLogProvider, type LogRecord } from "vael:log";

const provider = defineLogProvider({
  emit(record: LogRecord) {
    console.log(record.level, record.message);
  },
});
```

#### LogProviderLike.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush?(): <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getDefaultProvider } from "vael:log";

await getDefaultProvider().flush?.();
```

#### LogProviderLike.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown?(): <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getDefaultProvider } from "vael:log";

await getDefaultProvider().shutdown?.();
```

### LogProviderSpec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LogProviderSpec <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a> {
  emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Methods</div>

#### LogProviderSpec.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logrecord">LogRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { defineLogProvider, type LogRecord } from "vael:log";

const provider = defineLogProvider({
  name: "stdout-lines",
  emit(record: LogRecord) {
    console.log(JSON.stringify(record));
  },
});
```

### ConsoleProviderOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ConsoleProviderOptions {
  format?: <span class="vael-tok-str">&quot;auto&quot;</span> | <span class="vael-tok-str">&quot;json&quot;</span> | <span class="vael-tok-str">&quot;pretty&quot;</span> | <span class="vael-tok-str">&quot;ndjson&quot;</span>;
  destination?: <span class="vael-tok-str">&quot;stderr&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | <span class="vael-tok-str">&quot;split&quot;</span> | ((line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>)
      | { write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span> };
  level?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  redactor?: <a class="vael-type-link" href="#secretredactor">SecretRedactor</a>;
  secrets?: <span class="vael-tok-kw">string</span>[];
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>format</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;auto&quot;</span> | <span class="vael-tok-str">&quot;json&quot;</span> | <span class="vael-tok-str">&quot;pretty&quot;</span> | <span class="vael-tok-str">&quot;ndjson&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>destination</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;stderr&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | <span class="vael-tok-str">&quot;split&quot;</span> | ((line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>)
      | { write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span> }</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>redactor</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#secretredactor">SecretRedactor</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secrets</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### LoggerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LoggerOptions {
  name?: <span class="vael-tok-kw">string</span>;
  target?: <span class="vael-tok-kw">string</span>;
  bindings?: <a class="vael-type-link" href="#logbindings">LogBindings</a>;
  provider?: <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>;
  level?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>target</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>bindings</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logbindings">LogBindings</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>provider</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logproviderlike">LogProviderLike</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### SetProviderOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SetProviderOptions {
  lock?: <span class="vael-tok-kw">boolean</span>;
  veto?: (next: <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>, current: <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>) =&gt; <span class="vael-tok-kw">boolean</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>lock</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Lock the default provider so subsequent <code>setDefaultProvider</code>/<code>resetDefaultProvider</code> calls throw <code>TelemetryError</code> (<code>VAEL_TELEMETRY_PROVIDER_LOCKED</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>veto</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(next: <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>, current: <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>) =&gt; <span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

## Type Aliases

### LogBindings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> LogBindings = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, () =&gt; <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Static or lazy bindings; function values run only when the level is enabled.

## Constants

### LogLevel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> LogLevel: {
  <span class="vael-tok-kw">readonly</span> TRACE: <span class="vael-tok-str">&quot;trace&quot;</span>;
  <span class="vael-tok-kw">readonly</span> DEBUG: <span class="vael-tok-str">&quot;debug&quot;</span>;
  <span class="vael-tok-kw">readonly</span> INFO: <span class="vael-tok-str">&quot;info&quot;</span>;
  <span class="vael-tok-kw">readonly</span> WARN: <span class="vael-tok-str">&quot;warn&quot;</span>;
  <span class="vael-tok-kw">readonly</span> ERROR: <span class="vael-tok-str">&quot;error&quot;</span>;
  <span class="vael-tok-kw">readonly</span> SILENT: <span class="vael-tok-str">&quot;silent&quot;</span>;
};</code></pre>

Numeric severity ranks; higher is more severe.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>TRACE</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;trace&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>DEBUG</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;debug&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>INFO</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;info&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>WARN</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;warn&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>ERROR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;error&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>SILENT</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;silent&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>
