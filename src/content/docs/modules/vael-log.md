---
title: "vael:log"
description: "Structured logging facade with pluggable providers, lazy level checks, dynamic (including function-valued) child bindings, two-stage secr..."
---

Structured logging facade with pluggable providers, lazy level checks,
dynamic (including function-valued) child bindings, two-stage secret
redaction, automatic correlation with the active `vael:trace` span,
W3C baggage propagation, level/category filters, and three call styles:
classic fields, lazy thunks, Go/slog-style variadic interleaving, and
.NET-style `{placeholder}` message templates. JSON/NDJSON and file sinks
live in `vael:log/json` and `vael:log/file`.

Available in both `vjs` (V8) and `vjs-lite` (QuickJS, zero-Tokio) and in
the `wasm32` playground runtime. `vael:console` is unaffected.

Pretty console output (`format: "pretty"`):

```text
2026-01-01T00:00:00.000Z INFO  session issued method=passkey userId=42
```

NDJSON output (`format: "ndjson"`, also the `vael:log/json` default):

```json
{"timestamp":"2026-01-01T00:00:00.000Z","level":"info","target":"auth.session","logger":"auth.session","message":"session issued","fields":{"method":"passkey","userId":42}}
```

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
log.info("this kid's shirt is ", { shirt: "blue" }, " and his ", { "shoe color": "green" });
log.info("User {userId} signed in from {ip}", { userId: 42, ip: "10.0.0.1" });
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (15)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#createlogger"><div class="vael-api-toc-name"><code>createLogger</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Create a logger; inherits the active span's trace correlation.</div></a>
<a class="vael-api-toc-item" href="#createjsonlogger"><div class="vael-api-toc-name"><code>createJsonLogger</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Create a logger writing compact (or pretty) JSON through a <code>JsonProvider</code>.</div></a>
<a class="vael-api-toc-item" href="#createfilelogger"><div class="vael-api-toc-name"><code>createFileLogger</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Create a logger writing to a bounded native log file.</div></a>
<a class="vael-api-toc-item" href="#setdefaultprovider"><div class="vael-api-toc-name"><code>setDefaultProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Install the realm-wide default provider (honors <code>{ lock, veto }</code>).</div></a>
<a class="vael-api-toc-item" href="#getdefaultprovider"><div class="vael-api-toc-name"><code>getDefaultProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Return the realm-wide default log provider. When the provider is locked, returns a frozen read-only facade rather than a mutable live ins...</div></a>
<a class="vael-api-toc-item" href="#resetdefaultprovider"><div class="vael-api-toc-name"><code>resetDefaultProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Reset to a fresh console provider. Throws <code>TelemetryError</code> (<code>VAEL_TELEMETRY_PROVIDER_LOCKED</code>) when the default provider is locked.</div></a>
<a class="vael-api-toc-item" href="#setgloballogger"><div class="vael-api-toc-name"><code>setGlobalLogger</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Install the realm-wide global logger (honors <code>{ lock, veto }</code> and the host telemetry lock). The default global logger is named <code>&quot;vael&quot;</code> a...</div></a>
<a class="vael-api-toc-item" href="#getgloballogger"><div class="vael-api-toc-name"><code>getGlobalLogger</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Return the realm-wide global logger (created lazily, named <code>&quot;vael&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#resetgloballogger"><div class="vael-api-toc-name"><code>resetGlobalLogger</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Reset the global logger to a fresh default (<code>&quot;vael&quot;</code>). Throws <code>TelemetryError</code> (<code>VAEL_TELEMETRY_PROVIDER_LOCKED</code>) when locked.</div></a>
<a class="vael-api-toc-item" href="#parselogfilter"><div class="vael-api-toc-name"><code>parseLogFilter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Parse a log filter specification into a branded <code>LogFilterInstance</code>. Directive strings...</div></a>
<a class="vael-api-toc-item" href="#createlogfilter"><div class="vael-api-toc-name"><code>createLogFilter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Alias of <code>parseLogFilter</code>.</div></a>
<a class="vael-api-toc-item" href="#setlogfilter"><div class="vael-api-toc-name"><code>setLogFilter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Install the realm-wide global log filter applied after logger- and provider-level checks. Throws <code>TelemetryError</code>...</div></a>
<a class="vael-api-toc-item" href="#getlogfilter"><div class="vael-api-toc-name"><code>getLogFilter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Return the realm-wide global log filter, or <code>null</code> when none is set. A <code>VAEL_LOG</code> value containing category directives installs one at bo...</div></a>
<a class="vael-api-toc-item" href="#resetlogfilter"><div class="vael-api-toc-name"><code>resetLogFilter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Clear the realm-wide global log filter. Throws <code>TelemetryError</code> (<code>VAEL_TELEMETRY_PROVIDER_LOCKED</code>) when telemetry is host/provider locked.</div></a>
<a class="vael-api-toc-item" href="#definelogprovider"><div class="vael-api-toc-name"><code>defineLogProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Validate and brand a community log provider <code>{ emit, flush?, shutdown? }</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#telemetryerror"><div class="vael-api-toc-name"><code>TelemetryError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Error type for provider lock/veto and entropy failures; <code>code</code> is stable.</div></a>
<a class="vael-api-toc-item" href="#consoleprovider"><div class="vael-api-toc-name"><code>ConsoleProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#memoryprovider"><div class="vael-api-toc-name"><code>MemoryProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#noopprovider"><div class="vael-api-toc-name"><code>NoopProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#jsonprovider"><div class="vael-api-toc-name"><code>JsonProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#fileprovider"><div class="vael-api-toc-name"><code>FileProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#secretredactor"><div class="vael-api-toc-name"><code>SecretRedactor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Registry of literal secret values scrubbed (longest-first) from output.</div></a>
<a class="vael-api-toc-item" href="#logger"><div class="vael-api-toc-name"><code>Logger</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#filelogger"><div class="vael-api-toc-name"><code>FileLogger</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Disposable logger returned by <code>createFileLogger</code> (<code>vael:log/file</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (17)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#logrecord"><div class="vael-api-toc-name"><code>LogRecord</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A structured log record handed to a provider's <code>emit</code>. <code>baggage</code> is present only when baggage inclusion produced entries; <code>template</code> is t...</div></a>
<a class="vael-api-toc-item" href="#logfilterinstance"><div class="vael-api-toc-name"><code>LogFilterInstance</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A parsed level/category filter. Created by <code>parseLogFilter</code> / <code>createLogFilter</code>; the same instance may be shared by loggers and providers...</div></a>
<a class="vael-api-toc-item" href="#tracecontextlike"><div class="vael-api-toc-name"><code>TraceContextLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Structural trace context accepted by <code>Logger.withContext</code> (mirrors <code>vael:trace</code>).</div></a>
<a class="vael-api-toc-item" href="#spanlike"><div class="vael-api-toc-name"><code>SpanLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Structural span accepted by <code>Logger.withContext</code> (mirrors <code>vael:trace</code> <code>Span</code>).</div></a>
<a class="vael-api-toc-item" href="#iflush"><div class="vael-api-toc-name"><code>IFlush</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Async flush contract implemented by every built-in log/trace provider.</div></a>
<a class="vael-api-toc-item" href="#iflushsync"><div class="vael-api-toc-name"><code>IFlushSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Synchronous flush contract implemented by every built-in log/trace provider.</div></a>
<a class="vael-api-toc-item" href="#logproviderlike"><div class="vael-api-toc-name"><code>LogProviderLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Any plain object with <code>emit(record)</code> works as a custom provider.</div></a>
<a class="vael-api-toc-item" href="#logproviderspec"><div class="vael-api-toc-name"><code>LogProviderSpec</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#consoleprovideroptions"><div class="vael-api-toc-name"><code>ConsoleProviderOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#memoryprovideroptions"><div class="vael-api-toc-name"><code>MemoryProviderOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#noopprovideroptions"><div class="vael-api-toc-name"><code>NoopProviderOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#jsonprovideroptions"><div class="vael-api-toc-name"><code>JsonProviderOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#fileprovideroptions"><div class="vael-api-toc-name"><code>FileProviderOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#loggeroptions"><div class="vael-api-toc-name"><code>LoggerOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#withbaggageoptions"><div class="vael-api-toc-name"><code>WithBaggageOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#setprovideroptions"><div class="vael-api-toc-name"><code>SetProviderOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#setloggeroptions"><div class="vael-api-toc-name"><code>SetLoggerOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#logfilter"><div class="vael-api-toc-name"><code>LogFilter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A log filter specification: a directive string (<code>&quot;info,auth=debug,auth.jwt=trace,http=warn,noisy=off&quot;</code>), a level map...</div></a>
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
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createLogger(opts?: <a class="vael-type-link" href="#loggeroptions">LoggerOptions</a>): <a class="vael-type-link" href="#logger">Logger</a>;</code></pre>

Create a logger; inherits the active span's trace correlation.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#loggeroptions">LoggerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logger">Logger</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogger } from "vael:log";

const log = createLogger({ name: "orders", bindings: { env: "prod" } });
log.info("order placed", { orderId: "ord-42" });
```

### createJsonLogger

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createJsonLogger(opts?: <a class="vael-type-link" href="#loggeroptions">LoggerOptions</a> &amp; <a class="vael-type-link" href="#jsonprovideroptions">JsonProviderOptions</a>): <a class="vael-type-link" href="#logger">Logger</a>;</code></pre>

Create a logger writing compact (or pretty) JSON through a `JsonProvider`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#loggeroptions">LoggerOptions</a> &amp; <a class="vael-type-link" href="#jsonprovideroptions">JsonProviderOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logger">Logger</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createJsonLogger } from "vael:log/json";

const log = createJsonLogger({ name: "svc", destination: (line) => console.log(line) });
log.info("ready");
```

### createFileLogger

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createFileLogger(opts: <a class="vael-type-link" href="#loggeroptions">LoggerOptions</a> &amp; <a class="vael-type-link" href="#fileprovideroptions">FileProviderOptions</a>): <a class="vael-type-link" href="#filelogger">FileLogger</a>;</code></pre>

Create a logger writing to a bounded native log file.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#loggeroptions">LoggerOptions</a> &amp; <a class="vael-type-link" href="#fileprovideroptions">FileProviderOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#filelogger">FileLogger</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createFileLogger } from "vael:log/file";

{
  using log = createFileLogger({ name: "svc", path: "svc.log" });
  log.info("ready");
}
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

### setGlobalLogger

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setGlobalLogger(logger: <a class="vael-type-link" href="#logger">Logger</a>, opts?: <a class="vael-type-link" href="#setloggeroptions">SetLoggerOptions</a>): <a class="vael-type-link" href="#logger">Logger</a>;</code></pre>

Install the realm-wide global logger (honors `{ lock, veto }` and the
host telemetry lock). The default global logger is named `"vael"` and
follows the default provider.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>logger</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logger">Logger</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#setloggeroptions">SetLoggerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logger">Logger</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogger, setGlobalLogger } from "vael:log";

setGlobalLogger(createLogger({ name: "svc" }), { lock: true });
```

### getGlobalLogger

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getGlobalLogger(): <a class="vael-type-link" href="#logger">Logger</a>;</code></pre>

Return the realm-wide global logger (created lazily, named `"vael"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logger">Logger</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getGlobalLogger } from "vael:log";

getGlobalLogger().info("hello from the global logger");
```

### resetGlobalLogger

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resetGlobalLogger(): <a class="vael-type-link" href="#logger">Logger</a>;</code></pre>

Reset the global logger to a fresh default (`"vael"`). Throws
`TelemetryError` (`VAEL_TELEMETRY_PROVIDER_LOCKED`) when locked.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logger">Logger</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resetGlobalLogger } from "vael:log";

console.log(resetGlobalLogger().name);
```

### parseLogFilter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseLogFilter(spec?: <a class="vael-type-link" href="#logfilter">LogFilter</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a>;</code></pre>

Parse a log filter specification into a branded `LogFilterInstance`.
Directive strings: `"info,auth=debug,auth.jwt=trace,http=warn,noisy=off"`
(longest matching prefix wins; `off`/`silent` suppresses). Maps and
predicates are accepted too; an existing instance returns itself.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>spec</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilter">LogFilter</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseLogFilter } from "vael:log";

const filter = parseLogFilter("info,auth=debug,auth.jwt=trace,noisy=off");
console.log(filter.test("auth.jwt", "trace"));
```

### createLogFilter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createLogFilter(spec?: <a class="vael-type-link" href="#logfilter">LogFilter</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a>;</code></pre>

Alias of `parseLogFilter`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>spec</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilter">LogFilter</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogFilter } from "vael:log";

const filter = createLogFilter({ default: "info", auth: "debug" });
console.log(filter.test("auth", "debug"));
```

### setLogFilter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setLogFilter(spec?: <a class="vael-type-link" href="#logfilter">LogFilter</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Install the realm-wide global log filter applied after logger- and
provider-level checks. Throws `TelemetryError`
(`VAEL_TELEMETRY_PROVIDER_LOCKED`) when telemetry is host/provider locked.
Passing `null`/`undefined` clears the filter.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>spec</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilter">LogFilter</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setLogFilter } from "vael:log";

setLogFilter("info,auth.jwt=trace,noisy=off");
```

### getLogFilter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getLogFilter(): <a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the realm-wide global log filter, or `null` when none is set.
A `VAEL_LOG` value containing category directives installs one at boot;
plain `VAEL_LOG=debug` only lowers the default console provider level.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getLogFilter } from "vael:log";

console.log(getLogFilter() !== null);
```

### resetLogFilter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resetLogFilter(): <span class="vael-tok-kw">null</span>;</code></pre>

Clear the realm-wide global log filter. Throws `TelemetryError`
(`VAEL_TELEMETRY_PROVIDER_LOCKED`) when telemetry is host/provider locked.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resetLogFilter } from "vael:log";

resetLogFilter();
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
  minLevel: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  filter: <a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a> | <span class="vael-tok-kw">null</span>;
  includeBaggage: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span>;
  emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;
  flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  flushSync(): <span class="vael-tok-kw">void</span>;
  shutdown(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>minLevel</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>filter</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeBaggage</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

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
<pre class="vael-sig"><code>flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleProvider } from "vael:log";

const provider = new ConsoleProvider();
await provider.flush();
```

#### ConsoleProvider.flushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flushSync(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleProvider } from "vael:log";

new ConsoleProvider().flushSync();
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

#### ConsoleProvider.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleProvider } from "vael:log";

{
  using provider = new ConsoleProvider();
}
```

#### ConsoleProvider.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleProvider } from "vael:log";

await using provider = new ConsoleProvider();
```

### MemoryProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> MemoryProvider <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a> {
  <span class="vael-tok-kw">constructor</span>(opts?: <a class="vael-type-link" href="#memoryprovideroptions">MemoryProviderOptions</a>);
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  minLevel: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  filter: <a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a> | <span class="vael-tok-kw">null</span>;
  includeBaggage: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span>;
  records: <a class="vael-type-link" href="#logrecord">LogRecord</a>[];
  emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;
  clear(): <span class="vael-tok-kw">void</span>;
  flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  flushSync(): <span class="vael-tok-kw">void</span>;
  shutdown(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(opts?: <a class="vael-type-link" href="#memoryprovideroptions">MemoryProviderOptions</a>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#memoryprovideroptions">MemoryProviderOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryProvider, createLogger } from "vael:log";

const memory = new MemoryProvider({ level: "debug" });
const log = createLogger({ name: "test", provider: memory });
log.info("captured");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>minLevel</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>filter</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeBaggage</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>records</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logrecord">LogRecord</a>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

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
<pre class="vael-sig"><code>flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryProvider } from "vael:log";

const memory = new MemoryProvider();
await memory.flush();
```

#### MemoryProvider.flushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flushSync(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryProvider } from "vael:log";

new MemoryProvider().flushSync();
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

#### MemoryProvider.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryProvider } from "vael:log";

{
  using provider = new MemoryProvider();
}
```

#### MemoryProvider.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryProvider } from "vael:log";

await using provider = new MemoryProvider();
```

### NoopProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> NoopProvider <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a> {
  <span class="vael-tok-kw">constructor</span>(opts?: <a class="vael-type-link" href="#noopprovideroptions">NoopProviderOptions</a>);
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  minLevel: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  filter: <a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a> | <span class="vael-tok-kw">null</span>;
  includeBaggage: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span>;
  emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;
  flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  flushSync(): <span class="vael-tok-kw">void</span>;
  shutdown(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(opts?: <a class="vael-type-link" href="#noopprovideroptions">NoopProviderOptions</a>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#noopprovideroptions">NoopProviderOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopProvider, createLogger } from "vael:log";

const log = createLogger({ provider: new NoopProvider() });
log.info("dropped");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>minLevel</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>filter</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeBaggage</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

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
<pre class="vael-sig"><code>flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopProvider } from "vael:log";

await new NoopProvider().flush();
```

#### NoopProvider.flushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flushSync(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopProvider } from "vael:log";

new NoopProvider().flushSync();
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

#### NoopProvider.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopProvider } from "vael:log";

{
  using provider = new NoopProvider();
}
```

#### NoopProvider.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopProvider } from "vael:log";

await using provider = new NoopProvider();
```

### JsonProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> JsonProvider <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a> {
  <span class="vael-tok-kw">constructor</span>(opts?: <a class="vael-type-link" href="#jsonprovideroptions">JsonProviderOptions</a>);
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  minLevel: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  filter: <a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a> | <span class="vael-tok-kw">null</span>;
  includeBaggage: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span>;
  emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;
  flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  flushSync(): <span class="vael-tok-kw">void</span>;
  shutdown(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(opts?: <a class="vael-type-link" href="#jsonprovideroptions">JsonProviderOptions</a>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#jsonprovideroptions">JsonProviderOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { JsonProvider, createJsonLogger } from "vael:log/json";

const log = createJsonLogger({ destination: (line) => console.log(line) });
log.info("ready", { port: 8080 });
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>minLevel</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>filter</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeBaggage</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### JsonProvider.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logrecord">LogRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { JsonProvider } from "vael:log/json";

const provider = new JsonProvider({ destination: (line) => console.log(line) });
provider.emit({
  timestamp: new Date().toISOString(),
  level: "info",
  target: "app",
  logger: "app",
  message: "ready",
  fields: {},
});
```

#### JsonProvider.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { JsonProvider } from "vael:log/json";

await new JsonProvider().flush();
```

#### JsonProvider.flushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flushSync(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { JsonProvider } from "vael:log/json";

new JsonProvider().flushSync();
```

#### JsonProvider.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { JsonProvider } from "vael:log/json";

new JsonProvider().shutdown();
```

#### JsonProvider.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { JsonProvider } from "vael:log/json";

{
  using provider = new JsonProvider();
}
```

#### JsonProvider.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { JsonProvider } from "vael:log/json";

await using provider = new JsonProvider();
```

### FileProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> FileProvider <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a> {
  <span class="vael-tok-kw">constructor</span>(opts: <a class="vael-type-link" href="#fileprovideroptions">FileProviderOptions</a>);
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  minLevel: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  filter: <a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a> | <span class="vael-tok-kw">null</span>;
  includeBaggage: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span>;
  emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;
  flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  flushSync(): <span class="vael-tok-kw">void</span>;
  shutdown(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  close(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(opts: <a class="vael-type-link" href="#fileprovideroptions">FileProviderOptions</a>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fileprovideroptions">FileProviderOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { FileProvider } from "vael:log/file";

const provider = new FileProvider({ path: "app.log", maxBytes: 1048576 });
provider.shutdown();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>minLevel</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>filter</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeBaggage</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### FileProvider.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logrecord">LogRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { FileProvider } from "vael:log/file";

const provider = new FileProvider({ path: "app.log" });
provider.emit({
  timestamp: new Date().toISOString(),
  level: "info",
  target: "app",
  logger: "app",
  message: "ready",
  fields: {},
});
provider.shutdown();
```

#### FileProvider.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { FileProvider } from "vael:log/file";

const provider = new FileProvider({ path: "app.log" });
await provider.flush();
provider.shutdown();
```

#### FileProvider.flushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flushSync(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { FileProvider } from "vael:log/file";

const provider = new FileProvider({ path: "app.log" });
provider.flushSync();
provider.shutdown();
```

#### FileProvider.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { FileProvider } from "vael:log/file";

const provider = new FileProvider({ path: "app.log" });
await provider.shutdown();
```

#### FileProvider.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { FileProvider } from "vael:log/file";

const provider = new FileProvider({ path: "app.log" });
provider.close();
```

#### FileProvider.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { FileProvider } from "vael:log/file";

{
  using provider = new FileProvider({ path: "app.log" });
}
```

#### FileProvider.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { FileProvider } from "vael:log/file";

await using provider = new FileProvider({ path: "app.log" });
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

### Logger

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Logger {
  <span class="vael-tok-kw">constructor</span>(opts?: <a class="vael-type-link" href="#loggeroptions">LoggerOptions</a>);
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  isLevelEnabled(level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;
  child(bindings?: <a class="vael-type-link" href="#logbindings">LogBindings</a>): <a class="vael-type-link" href="#logger">Logger</a>;
  withContext(ctx: <a class="vael-type-link" href="#tracecontextlike">TraceContextLike</a> | <a class="vael-type-link" href="#spanlike">SpanLike</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#logger">Logger</a>;
  withBaggage(baggage: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;, opts?: <a class="vael-type-link" href="#withbaggageoptions">WithBaggageOptions</a>): <a class="vael-type-link" href="#logger">Logger</a>;
  trace(message: <span class="vael-tok-kw">string</span>, fields?: <a class="vael-type-link" href="#logbindings">LogBindings</a>): <span class="vael-tok-kw">void</span>;
  trace(...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">void</span>;
  trace(thunk: () =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  debug(message: <span class="vael-tok-kw">string</span>, fields?: <a class="vael-type-link" href="#logbindings">LogBindings</a>): <span class="vael-tok-kw">void</span>;
  debug(...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">void</span>;
  debug(thunk: () =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  info(message: <span class="vael-tok-kw">string</span>, fields?: <a class="vael-type-link" href="#logbindings">LogBindings</a>): <span class="vael-tok-kw">void</span>;
  info(...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">void</span>;
  info(thunk: () =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  warn(message: <span class="vael-tok-kw">string</span>, fields?: <a class="vael-type-link" href="#logbindings">LogBindings</a>): <span class="vael-tok-kw">void</span>;
  warn(...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">void</span>;
  warn(thunk: () =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  error(message: <span class="vael-tok-kw">string</span>, fields?: <a class="vael-type-link" href="#logbindings">LogBindings</a>): <span class="vael-tok-kw">void</span>;
  error(...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">void</span>;
  error(thunk: () =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(opts?: <a class="vael-type-link" href="#loggeroptions">LoggerOptions</a>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#loggeroptions">LoggerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Logger, MemoryProvider } from "vael:log";

const log = new Logger({ name: "app", provider: new MemoryProvider() });
log.info("ready");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Logger.isLevelEnabled

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>isLevelEnabled(level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>level</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogger } from "vael:log";

const log = createLogger({ name: "worker" });
if (log.isLevelEnabled("debug")) {
  log.debug("expensive diagnostics");
}
```

#### Logger.child

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>child(bindings?: <a class="vael-type-link" href="#logbindings">LogBindings</a>): <a class="vael-type-link" href="#logger">Logger</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bindings</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logbindings">LogBindings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logger">Logger</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogger } from "vael:log";

const reqLog = createLogger({ name: "http" }).child({ requestId: "req-1" });
reqLog.info("handled");
```

#### Logger.withContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>withContext(ctx: <a class="vael-type-link" href="#tracecontextlike">TraceContextLike</a> | <a class="vael-type-link" href="#spanlike">SpanLike</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#logger">Logger</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ctx</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#tracecontextlike">TraceContextLike</a> | <a class="vael-type-link" href="#spanlike">SpanLike</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logger">Logger</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogger, MemoryProvider } from "vael:log";
import { startSpan } from "vael:trace";

const memory = new MemoryProvider();
const log = createLogger({ name: "db", provider: memory });
using span = startSpan("query");
log.withContext(span).info("query done");
```

#### Logger.withBaggage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>withBaggage(baggage: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;, opts?: <a class="vael-type-link" href="#withbaggageoptions">WithBaggageOptions</a>): <a class="vael-type-link" href="#logger">Logger</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>baggage</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#withbaggageoptions">WithBaggageOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#logger">Logger</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogger, MemoryProvider } from "vael:log";

const log = createLogger({ name: "http", provider: new MemoryProvider() });
log.withBaggage({ tenant: "acme" }).info("handled");
```

#### Logger.trace

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>trace(message: <span class="vael-tok-kw">string</span>, fields?: <a class="vael-type-link" href="#logbindings">LogBindings</a>): <span class="vael-tok-kw">void</span>;
trace(...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">void</span>;
trace(thunk: () =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>trace(message, fields?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fields</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logbindings">LogBindings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>trace(...args)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>trace(thunk)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>thunk</code></td><td><code class="vael-type-inline">() =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogger } from "vael:log";

const log = createLogger({ name: "parser", level: "trace" });
log.trace("token scanned", { offset: 12 });
```

#### Logger.debug

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>debug(message: <span class="vael-tok-kw">string</span>, fields?: <a class="vael-type-link" href="#logbindings">LogBindings</a>): <span class="vael-tok-kw">void</span>;
debug(...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">void</span>;
debug(thunk: () =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>debug(message, fields?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fields</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logbindings">LogBindings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>debug(...args)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>debug(thunk)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>thunk</code></td><td><code class="vael-type-inline">() =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogger } from "vael:log";

const log = createLogger({ name: "cache", level: "debug" });
log.debug(() => ["cache lookup", { hit: true }]);
```

#### Logger.info

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>info(message: <span class="vael-tok-kw">string</span>, fields?: <a class="vael-type-link" href="#logbindings">LogBindings</a>): <span class="vael-tok-kw">void</span>;
info(...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">void</span>;
info(thunk: () =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>info(message, fields?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fields</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logbindings">LogBindings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>info(...args)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>info(thunk)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>thunk</code></td><td><code class="vael-type-inline">() =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogger } from "vael:log";

const log = createLogger({ name: "server" });
log.info("listening", { port: 8080 });
log.info("this kid's shirt is ", { shirt: "blue" }, " and his ", { "shoe color": "green" });
log.info("User {userId} signed in from {ip}", { userId: 42, ip: "10.0.0.1" });
```

#### Logger.warn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>warn(message: <span class="vael-tok-kw">string</span>, fields?: <a class="vael-type-link" href="#logbindings">LogBindings</a>): <span class="vael-tok-kw">void</span>;
warn(...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">void</span>;
warn(thunk: () =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>warn(message, fields?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fields</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logbindings">LogBindings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>warn(...args)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>warn(thunk)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>thunk</code></td><td><code class="vael-type-inline">() =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogger } from "vael:log";

const log = createLogger({ name: "pool" });
log.warn("connection retry", { attempt: 2 });
```

#### Logger.error

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>error(message: <span class="vael-tok-kw">string</span>, fields?: <a class="vael-type-link" href="#logbindings">LogBindings</a>): <span class="vael-tok-kw">void</span>;
error(...args: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">void</span>;
error(thunk: () =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>error(message, fields?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fields</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logbindings">LogBindings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>error(...args)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#logbindings">LogBindings</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>error(thunk)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>thunk</code></td><td><code class="vael-type-inline">() =&gt; [<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#logbindings">LogBindings</a>?] | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogger } from "vael:log";

const log = createLogger({ name: "db" });
log.error("query failed", { code: "ECONNRESET" });
```

### FileLogger

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> FileLogger <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#logger">Logger</a> {
  <span class="vael-tok-kw">readonly</span> provider: <a class="vael-type-link" href="#fileprovider">FileProvider</a>;
  flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  flushSync(): <span class="vael-tok-kw">void</span>;
  close(): <span class="vael-tok-kw">void</span>;
  shutdown(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Disposable logger returned by `createFileLogger` (`vael:log/file`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>provider</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fileprovider">FileProvider</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### FileLogger.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createFileLogger } from "vael:log/file";

{
  using log = createFileLogger({ name: "svc", path: "svc.log" });
  log.info("ready");
}
```

```ts
import { createFileLogger } from "vael:log/file";

const log = createFileLogger({ name: "svc", path: "svc.log" });
await log.flush();
log.close();
```

#### FileLogger.flushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flushSync(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createFileLogger } from "vael:log/file";

const log = createFileLogger({ name: "svc", path: "svc.log" });
log.flushSync();
log.close();
```

#### FileLogger.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createFileLogger } from "vael:log/file";

const log = createFileLogger({ name: "svc", path: "svc.log" });
log.info("ready");
log.close();
```

#### FileLogger.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flush via the owned provider's `shutdown()` and close the file
handle; the handle is released even when flushing fails, and
that failure rejects the returned promise.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createFileLogger } from "vael:log/file";

const log = createFileLogger({ name: "svc", path: "svc.log" });
log.info("ready");
await log.shutdown();
```

#### FileLogger.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createFileLogger } from "vael:log/file";

{
  using log = createFileLogger({ name: "svc", path: "svc.log" });
  log.info("ready");
}
```

#### FileLogger.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createFileLogger } from "vael:log/file";

await using log = createFileLogger({ name: "svc", path: "svc.log" });
log.info("ready");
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
  baggage?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
  template?: <span class="vael-tok-kw">string</span>;
}</code></pre>

A structured log record handed to a provider's `emit`. `baggage` is
present only when baggage inclusion produced entries; `template` is
the scrubbed `{placeholder}` template when substitution occurred.

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogger, MemoryProvider } from "vael:log";

const memory = new MemoryProvider();
createLogger({ name: "app", provider: memory }).info("User {userId} in", { userId: 7 });
const record = memory.records[0];
console.log(record.template);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timestamp</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>target</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>logger</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>message</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>fields</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>trace_id</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>span_id</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>trace_flags</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>baggage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>template</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### LogFilterInstance

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LogFilterInstance {
  test(target: <span class="vael-tok-kw">string</span>, level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;
  enabled(target: <span class="vael-tok-kw">string</span>, level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

A parsed level/category filter. Created by `parseLogFilter` /
`createLogFilter`; the same instance may be shared by loggers and
providers. Directive aliases: bare levels set the default rank,
`prefix=level` matches the exact target and its `.`/`::`/`/` children
(longest prefix wins), and `off`/`silent` suppresses.

<div class="vael-api-sublabel">Example</div>

```ts
import { parseLogFilter } from "vael:log";

const filter = parseLogFilter("info,auth=debug,auth.jwt=trace,http=warn,noisy=off");
console.log(filter.test("auth.jwt", "trace"));
```

<div class="vael-api-sublabel">Methods</div>

#### LogFilterInstance.test

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>test(target: <span class="vael-tok-kw">string</span>, level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>level</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseLogFilter } from "vael:log";

const filter = parseLogFilter("info,auth=debug");
console.log(filter.test("auth", "debug"));
```

#### LogFilterInstance.enabled

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>enabled(target: <span class="vael-tok-kw">string</span>, level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>level</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseLogFilter } from "vael:log";

const filter = parseLogFilter("info,auth=debug");
console.log(filter.enabled("http", "info"));
```

### TraceContextLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TraceContextLike {
  traceId: <span class="vael-tok-kw">string</span>;
  spanId: <span class="vael-tok-kw">string</span>;
  traceFlags?: <span class="vael-tok-kw">number</span>;
  tracestate?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
  parentSpanId?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Structural trace context accepted by `Logger.withContext` (mirrors `vael:trace`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>traceId</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>spanId</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>traceFlags</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>tracestate</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>parentSpanId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### SpanLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SpanLike {
  context(): <a class="vael-type-link" href="#tracecontextlike">TraceContextLike</a>;
}</code></pre>

Structural span accepted by `Logger.withContext` (mirrors `vael:trace` `Span`).

<div class="vael-api-sublabel">Methods</div>

#### SpanLike.context

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>context(): <a class="vael-type-link" href="#tracecontextlike">TraceContextLike</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#tracecontextlike">TraceContextLike</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startSpan } from "vael:trace";

using span = startSpan("work");
console.log(span.context().traceId);
```

### IFlush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> IFlush {
  flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Async flush contract implemented by every built-in log/trace provider.

<div class="vael-api-sublabel">Methods</div>

#### IFlush.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryProvider } from "vael:log";

await new MemoryProvider().flush();
```

### IFlushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> IFlushSync {
  flushSync(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Synchronous flush contract implemented by every built-in log/trace provider.

<div class="vael-api-sublabel">Methods</div>

#### IFlushSync.flushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flushSync(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryProvider } from "vael:log";

new MemoryProvider().flushSync();
```

### LogProviderLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LogProviderLike {
  name?: <span class="vael-tok-kw">string</span>;
  level?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  minLevel?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  filter?: <a class="vael-type-link" href="#logfilter">LogFilter</a> | <span class="vael-tok-kw">null</span>;
  includeBaggage?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[];
  emit(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">void</span>;
  flush?(): <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  flushSync?(): <span class="vael-tok-kw">void</span>;
  shutdown?(): <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Any plain object with `emit(record)` works as a custom provider.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>minLevel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>filter</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilter">LogFilter</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeBaggage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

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

#### LogProviderLike.flushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flushSync?(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getDefaultProvider } from "vael:log";

getDefaultProvider().flushSync?.();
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
  minLevel?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  filter?: <a class="vael-type-link" href="#logfilter">LogFilter</a>;
  redactor?: <a class="vael-type-link" href="#secretredactor">SecretRedactor</a>;
  secrets?: <span class="vael-tok-kw">string</span>[];
  includeBaggage?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[];
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>format</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;auto&quot;</span> | <span class="vael-tok-str">&quot;json&quot;</span> | <span class="vael-tok-str">&quot;pretty&quot;</span> | <span class="vael-tok-str">&quot;ndjson&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>destination</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;stderr&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | <span class="vael-tok-str">&quot;split&quot;</span> | ((line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>)
      | { write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span> }</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>minLevel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>filter</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilter">LogFilter</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>redactor</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#secretredactor">SecretRedactor</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secrets</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeBaggage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### MemoryProviderOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MemoryProviderOptions {
  level?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  minLevel?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  filter?: <a class="vael-type-link" href="#logfilter">LogFilter</a>;
  redactor?: <a class="vael-type-link" href="#secretredactor">SecretRedactor</a>;
  secrets?: <span class="vael-tok-kw">string</span>[];
  includeBaggage?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[];
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>minLevel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>filter</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilter">LogFilter</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>redactor</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#secretredactor">SecretRedactor</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secrets</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeBaggage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### NoopProviderOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NoopProviderOptions {
  level?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  minLevel?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  filter?: <a class="vael-type-link" href="#logfilter">LogFilter</a>;
  includeBaggage?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[];
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>minLevel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>filter</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilter">LogFilter</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeBaggage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### JsonProviderOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> JsonProviderOptions {
  destination?: <span class="vael-tok-str">&quot;stderr&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | <span class="vael-tok-str">&quot;split&quot;</span> | ((line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>)
      | { write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span> };
  level?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  minLevel?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  filter?: <a class="vael-type-link" href="#logfilter">LogFilter</a>;
  redactor?: <a class="vael-type-link" href="#secretredactor">SecretRedactor</a>;
  secrets?: <span class="vael-tok-kw">string</span>[];
  includeBaggage?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[];
  pretty?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>destination</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;stderr&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | <span class="vael-tok-str">&quot;split&quot;</span> | ((line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>)
      | { write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span> }</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>minLevel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>filter</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilter">LogFilter</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>redactor</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#secretredactor">SecretRedactor</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secrets</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeBaggage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>pretty</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### FileProviderOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FileProviderOptions {
  path: <span class="vael-tok-kw">string</span>;
  format?: <span class="vael-tok-str">&quot;ndjson&quot;</span> | <span class="vael-tok-str">&quot;json&quot;</span> | <span class="vael-tok-str">&quot;pretty&quot;</span>;
  level?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  minLevel?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  filter?: <a class="vael-type-link" href="#logfilter">LogFilter</a>;
  redactor?: <a class="vael-type-link" href="#secretredactor">SecretRedactor</a>;
  secrets?: <span class="vael-tok-kw">string</span>[];
  includeBaggage?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[];
  maxBytes?: <span class="vael-tok-kw">number</span>;
  maxFiles?: <span class="vael-tok-kw">number</span>;
  append?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>path</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>format</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;ndjson&quot;</span> | <span class="vael-tok-str">&quot;json&quot;</span> | <span class="vael-tok-str">&quot;pretty&quot;</span></code></td><td><code>&quot;ndjson&quot;</code> | <code>&quot;json&quot;</code>: compact single-line JSON, one parseable object per record. <code>&quot;pretty&quot;</code>: human-readable text. Every emitted line (including <code>\n</code>) is at most 64 KiB.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>minLevel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>filter</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilter">LogFilter</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>redactor</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#secretredactor">SecretRedactor</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secrets</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeBaggage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>maxFiles</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>append</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### LoggerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LoggerOptions {
  name?: <span class="vael-tok-kw">string</span>;
  target?: <span class="vael-tok-kw">string</span>;
  bindings?: <a class="vael-type-link" href="#logbindings">LogBindings</a>;
  provider?: <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>;
  level?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  minLevel?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  filter?: <a class="vael-type-link" href="#logfilter">LogFilter</a>;
  redactor?: <a class="vael-type-link" href="#secretredactor">SecretRedactor</a>;
  secrets?: <span class="vael-tok-kw">string</span>[];
  includeBaggage?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[];
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>target</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>bindings</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logbindings">LogBindings</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>provider</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logproviderlike">LogProviderLike</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>minLevel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>filter</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilter">LogFilter</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>redactor</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#secretredactor">SecretRedactor</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secrets</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeBaggage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### WithBaggageOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WithBaggageOptions {
  includeBaggage?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[];
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>includeBaggage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### SetProviderOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SetProviderOptions {
  lock?: <span class="vael-tok-kw">boolean</span>;
  veto?: (next: <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>, current: <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>) =&gt; <span class="vael-tok-kw">boolean</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>lock</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Lock the default provider so subsequent <code>setDefaultProvider</code>/<code>resetDefaultProvider</code> calls throw <code>TelemetryError</code> (<code>VAEL_TELEMETRY_PROVIDER_LOCKED</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>veto</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(next: <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>, current: <a class="vael-type-link" href="#logproviderlike">LogProviderLike</a>) =&gt; <span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### SetLoggerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SetLoggerOptions {
  lock?: <span class="vael-tok-kw">boolean</span>;
  veto?: (next: <a class="vael-type-link" href="#logger">Logger</a>, current: <a class="vael-type-link" href="#logger">Logger</a>) =&gt; <span class="vael-tok-kw">boolean</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>lock</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Lock the global logger so subsequent <code>setGlobalLogger</code>/<code>resetGlobalLogger</code> calls throw <code>TelemetryError</code> (<code>VAEL_TELEMETRY_PROVIDER_LOCKED</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>veto</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(next: <a class="vael-type-link" href="#logger">Logger</a>, current: <a class="vael-type-link" href="#logger">Logger</a>) =&gt; <span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

## Type Aliases

### LogFilter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> LogFilter =
  | <span class="vael-tok-kw">string</span>
  | { <span class="vael-tok-kw">default</span>?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>; [category: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span> }
  | ((target: <span class="vael-tok-kw">string</span>, level: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">boolean</span>)
  | <a class="vael-type-link" href="#logfilterinstance">LogFilterInstance</a>;</code></pre>

A log filter specification: a directive string
(`"info,auth=debug,auth.jwt=trace,http=warn,noisy=off"`), a level map
(`{ default?: level, [category]: level }`), a predicate
`(target, level) => boolean`, or a parsed `LogFilterInstance`.

<div class="vael-api-sublabel">Example</div>

```ts
import { createLogger, MemoryProvider, type LogFilter } from "vael:log";

const filter: LogFilter = "debug,auth.jwt=off";
const log = createLogger({ name: "auth.jwt", provider: new MemoryProvider(), filter });
console.log(log.isLevelEnabled("info"));
```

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
