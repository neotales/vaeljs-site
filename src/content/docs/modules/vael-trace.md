---
title: "vael:trace"
description: "Spans and W3C trace-context propagation over an intrinsic async-context carrier that works identically on V8, QuickJS/Lite..."
---

Spans and W3C trace-context propagation over an intrinsic async-context
carrier that works identically on V8, QuickJS/Lite, `--no-node-compat`,
and `wasm32`. Includes strict `traceparent`/`tracestate` parsing,
`Symbol.dispose` span lifecycle, custom JS tracer providers,
`node:diagnostics_channel` TracingChannel auto-instrumentation,
named tracers (`getTracer`) whose identity lands in OTLP scope spans,
and bounded W3C baggage propagation.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:trace"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-trace</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Available on <code>vjs</code>, <code>vjs-lite</code>, and <code>wasm32</code>.</div>
</div>

## Example

```ts
import { withSpan, injectTraceHeaders, startSpan, getTracer, withBaggage, getBaggage } from "vael:trace";

await withSpan("http.downstream", { kind: "client" }, async (span) => {
  const headers = injectTraceHeaders({});
  span.setAttribute("http.host", "api.example");
});
{
  using span = startSpan("parse.manifest");
}
const tracer = getTracer("checkout", "2.4.1");
{
  using parent = tracer.startSpan("parent");
  using child = tracer.startSpan("ops1", { parent });
  child.addEvent("checkpoint", { processed: 50 });
}
await withBaggage({ tenant: "acme" }, async () => {
  console.log(getBaggage().tenant);
});
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (23)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#withspan"><div class="vael-api-toc-name"><code>withSpan</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Run <code>fn</code> inside a child span's async context; errors land on the span as escaped <code>exception</code> events.</div></a>
<a class="vael-api-toc-item" href="#startspan"><div class="vael-api-toc-name"><code>startSpan</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Start a span without running a callback; end it or use <code>using</code>. The default tracer scope is <code>{ name: &quot;vael:trace&quot; }</code>.</div></a>
<a class="vael-api-toc-item" href="#gettracer"><div class="vael-api-toc-name"><code>getTracer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Return the (cached) tracer for <code>name</code>/<code>version</code>. Spans created from it carry that scope into <code>SpanRecord.scope</code> and OTLP <code>ScopeSpans</code>.</div></a>
<a class="vael-api-toc-item" href="#withcontext"><div class="vael-api-toc-name"><code>withContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Run <code>fn</code> under an explicit trace context/span (<code>null</code> clears it), preserving any enclosing baggage. Propagates across <code>await</code>.</div></a>
<a class="vael-api-toc-item" href="#withbaggage"><div class="vael-api-toc-name"><code>withBaggage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Run <code>fn</code> with W3C baggage entries merged over the enclosing baggage (<code>null</code>/<code>undefined</code> values delete keys), preserving any enclosing spa...</div></a>
<a class="vael-api-toc-item" href="#getbaggage"><div class="vael-api-toc-name"><code>getBaggage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">The active baggage snapshot (frozen null-prototype record; empty when no baggage is bound).</div></a>
<a class="vael-api-toc-item" href="#getbaggageentry"><div class="vael-api-toc-name"><code>getBaggageEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">One active baggage entry by key, or <code>undefined</code>.</div></a>
<a class="vael-api-toc-item" href="#parsebaggage"><div class="vael-api-toc-name"><code>parseBaggage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Parse a W3C <code>baggage</code> header into a bounded (64 entries, 8192 bytes) frozen snapshot with control characters stripped and values percent-...</div></a>
<a class="vael-api-toc-item" href="#formatbaggage"><div class="vael-api-toc-name"><code>formatBaggage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Format baggage entries as a W3C <code>baggage</code> header value (percent-encoded, bounded to 64 entries / 8192 bytes total).</div></a>
<a class="vael-api-toc-item" href="#extractbaggage"><div class="vael-api-toc-name"><code>extractBaggage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Extract baggage from Headers-like, plain-object, Map, or pair-array carriers via their <code>baggage</code> header.</div></a>
<a class="vael-api-toc-item" href="#injectbaggageheader"><div class="vael-api-toc-name"><code>injectBaggageHeader</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Inject the <code>baggage</code> header (from <code>baggage</code>, or the active baggage when omitted) into <code>headers</code>, mutating in place and returning the same...</div></a>
<a class="vael-api-toc-item" href="#activecontext"><div class="vael-api-toc-name"><code>activeContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">The active trace context, or <code>null</code> outside any span.</div></a>
<a class="vael-api-toc-item" href="#getactivespan"><div class="vael-api-toc-name"><code>getActiveSpan</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">The active span, or <code>null</code> outside any span.</div></a>
<a class="vael-api-toc-item" href="#parsetraceparent"><div class="vael-api-toc-name"><code>parseTraceparent</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Strict W3C <code>traceparent</code> parser; <code>null</code> for any invalid header.</div></a>
<a class="vael-api-toc-item" href="#formattraceparent"><div class="vael-api-toc-name"><code>formatTraceparent</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Format a validated context as <code>00-&lt;traceId&gt;-&lt;spanId&gt;-&lt;flags&gt;</code>.</div></a>
<a class="vael-api-toc-item" href="#parsetracestate"><div class="vael-api-toc-name"><code>parseTracestate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Strict W3C <code>tracestate</code> parser; <code>null</code> when invalid or absent.</div></a>
<a class="vael-api-toc-item" href="#extracttracecontext"><div class="vael-api-toc-name"><code>extractTraceContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Extract a context from Headers-like, plain-object, Map, or pair-array headers.</div></a>
<a class="vael-api-toc-item" href="#injecttraceheaders"><div class="vael-api-toc-name"><code>injectTraceHeaders</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Inject W3C <code>traceparent</code> (and <code>tracestate</code> when present) for <code>ctx</code> (default: the active span).</div></a>
<a class="vael-api-toc-item" href="#settracerprovider"><div class="vael-api-toc-name"><code>setTracerProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Install the realm-wide tracer provider (honors <code>{ lock, veto }</code>).</div></a>
<a class="vael-api-toc-item" href="#gettracerprovider"><div class="vael-api-toc-name"><code>getTracerProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Return the realm-wide tracer provider. When the provider is locked, returns a frozen read-only facade rather than a mutable live instance.</div></a>
<a class="vael-api-toc-item" href="#definetracerprovider"><div class="vael-api-toc-name"><code>defineTracerProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Validate and brand a community tracer provider.</div></a>
<a class="vael-api-toc-item" href="#enableautoinstrumentation"><div class="vael-api-toc-name"><code>enableAutoInstrumentation</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Subscribe to TracingChannel channels and emit child spans automatically.</div></a>
<a class="vael-api-toc-item" href="#disableautoinstrumentation"><div class="vael-api-toc-name"><code>disableAutoInstrumentation</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Unsubscribe all active auto-instrumentation TracingChannel listeners.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#span"><div class="vael-api-toc-name"><code>Span</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A live span. <code>using span = startSpan(...)</code> ends it deterministically via <code>Symbol.dispose</code>; use <code>withSpan</code> (or <code>span.run(fn)</code>) to propagat...</div></a>
<a class="vael-api-toc-item" href="#tracer"><div class="vael-api-toc-name"><code>Tracer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A named tracer. Spans it creates carry <code>{ name, version? }</code> scope, which OTLP export groups into per-scope <code>ScopeSpans</code>.</div></a>
<a class="vael-api-toc-item" href="#consoletracerprovider"><div class="vael-api-toc-name"><code>ConsoleTracerProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#memorytracerprovider"><div class="vael-api-toc-name"><code>MemoryTracerProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#nooptracerprovider"><div class="vael-api-toc-name"><code>NoopTracerProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#tracecontext"><div class="vael-api-toc-name"><code>TraceContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">W3C trace context (<code>traceparent</code> fields).</div></a>
<a class="vael-api-toc-item" href="#spanstatus"><div class="vael-api-toc-name"><code>SpanStatus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#spanscope"><div class="vael-api-toc-name"><code>SpanScope</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Instrumentation scope (tracer identity) stamped on every span record. Top-level <code>startSpan</code>/<code>withSpan</code> use <code>{ name: &quot;vael:trace&quot; }</code>.</div></a>
<a class="vael-api-toc-item" href="#spanrecord"><div class="vael-api-toc-name"><code>SpanRecord</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#iflush"><div class="vael-api-toc-name"><code>IFlush</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Async flush contract implemented by every built-in tracer provider.</div></a>
<a class="vael-api-toc-item" href="#iflushsync"><div class="vael-api-toc-name"><code>IFlushSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Synchronous flush contract implemented by every built-in tracer provider.</div></a>
<a class="vael-api-toc-item" href="#tracerproviderlike"><div class="vael-api-toc-name"><code>TracerProviderLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Community tracer provider contract: any such plain object composes.</div></a>
<a class="vael-api-toc-item" href="#spanoptions"><div class="vael-api-toc-name"><code>SpanOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#recordexceptionoptions"><div class="vael-api-toc-name"><code>RecordExceptionOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for <code>span.recordException</code>.</div></a>
<a class="vael-api-toc-item" href="#setprovideroptions"><div class="vael-api-toc-name"><code>SetProviderOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#spanstatuscode"><div class="vael-api-toc-name"><code>SpanStatusCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
</div>

## Functions

### withSpan

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> withSpan&lt;T&gt;(name: <span class="vael-tok-kw">string</span>, fn: (span: <a class="vael-type-link" href="#span">Span</a>) =&gt; T): T;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> withSpan&lt;T&gt;(name: <span class="vael-tok-kw">string</span>, opts: <a class="vael-type-link" href="#spanoptions">SpanOptions</a>, fn: (span: <a class="vael-type-link" href="#span">Span</a>) =&gt; T): T;</code></pre>

Run `fn` inside a child span's async context; errors land on the span
as escaped `exception` events.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>withSpan(name, fn)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">(span: <a class="vael-type-link" href="#span">Span</a>) =&gt; T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>withSpan(name, opts, fn)</code></div><p>Run <code>fn</code> inside a child span's async context with explicit span options.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanoptions">SpanOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">(span: <a class="vael-type-link" href="#span">Span</a>) =&gt; T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { withSpan } from "vael:trace";

const total = await withSpan("checkout", async (span) => {
  span.setAttribute("items", 2);
  return 42;
});
```

```ts
import { withSpan } from "vael:trace";

await withSpan("rpc.call", { kind: "client" }, async (span) => {
  span.setAttribute("rpc.method", "GetUser");
});
```

### startSpan

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> startSpan(name: <span class="vael-tok-kw">string</span>, opts?: <a class="vael-type-link" href="#spanoptions">SpanOptions</a>): <a class="vael-type-link" href="#span">Span</a>;</code></pre>

Start a span without running a callback; end it or use `using`.
The default tracer scope is `{ name: "vael:trace" }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanoptions">SpanOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#span">Span</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startSpan } from "vael:trace";

using span = startSpan("config.load", { kind: "internal" });
span.setAttribute("source", "vael.jsonc");
```

### getTracer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getTracer(name: <span class="vael-tok-kw">string</span>, version?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#tracer">Tracer</a>;</code></pre>

Return the (cached) tracer for `name`/`version`. Spans created from it
carry that scope into `SpanRecord.scope` and OTLP `ScopeSpans`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>version</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#tracer">Tracer</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getTracer } from "vael:trace";

const tracer = getTracer("checkout", "2.4.1");
using span = tracer.startSpan("charge");
```

### withContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> withContext&lt;T&gt;(ctx: <a class="vael-type-link" href="#tracecontext">TraceContext</a> | <a class="vael-type-link" href="#span">Span</a> | <span class="vael-tok-kw">null</span>, fn: () =&gt; T): T;</code></pre>

Run `fn` under an explicit trace context/span (`null` clears it),
preserving any enclosing baggage. Propagates across `await`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ctx</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#tracecontext">TraceContext</a> | <a class="vael-type-link" href="#span">Span</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">() =&gt; T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { withContext, startSpan } from "vael:trace";

using parent = startSpan("parent");
await withContext(parent.context(), async () => {});
await withContext(null, async () => {});
```

### withBaggage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> withBaggage&lt;T&gt;(entries: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;, fn: () =&gt; T): T;</code></pre>

Run `fn` with W3C baggage entries merged over the enclosing baggage
(`null`/`undefined` values delete keys), preserving any enclosing
span/context. Propagates across `await`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>entries</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">() =&gt; T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { withBaggage, getBaggage } from "vael:trace";

await withBaggage({ tenant: "acme", traceparent: null }, async () => {
  console.log(getBaggage().tenant);
});
```

### getBaggage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getBaggage(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;</code></pre>

The active baggage snapshot (frozen null-prototype record; empty when
no baggage is bound).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { withBaggage, getBaggage } from "vael:trace";

withBaggage({ tenant: "acme" }, () => {
  console.log(getBaggage());
});
```

### getBaggageEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getBaggageEntry(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

One active baggage entry by key, or `undefined`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { withBaggage, getBaggageEntry } from "vael:trace";

withBaggage({ tenant: "acme" }, () => {
  console.log(getBaggageEntry("tenant"));
});
```

### parseBaggage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseBaggage(header: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;</code></pre>

Parse a W3C `baggage` header into a bounded (64 entries, 8192 bytes)
frozen snapshot with control characters stripped and values
percent-decoded.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>header</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseBaggage } from "vael:trace";

console.log(parseBaggage("tenant=acme,requestId=req-1"));
```

### formatBaggage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> formatBaggage(baggage: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;): <span class="vael-tok-kw">string</span>;</code></pre>

Format baggage entries as a W3C `baggage` header value (percent-encoded,
bounded to 64 entries / 8192 bytes total).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>baggage</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { formatBaggage } from "vael:trace";

console.log(formatBaggage({ tenant: "acme" }));
```

### extractBaggage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> extractBaggage(headers: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;</code></pre>

Extract baggage from Headers-like, plain-object, Map, or pair-array
carriers via their `baggage` header.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headers</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { extractBaggage } from "vael:trace";

console.log(extractBaggage({ baggage: "tenant=acme" }));
```

### injectBaggageHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> injectBaggageHeader&lt;T&gt;(headers: T, baggage?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;): T;</code></pre>

Inject the `baggage` header (from `baggage`, or the active baggage when
omitted) into `headers`, mutating in place and returning the same
reference.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headers</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>baggage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { withBaggage, injectBaggageHeader } from "vael:trace";

withBaggage({ tenant: "acme" }, () => {
  const headers: Record<string, string> = {};
  injectBaggageHeader(headers);
  console.log(headers.baggage);
});
```

### activeContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> activeContext(): <a class="vael-type-link" href="#tracecontext">TraceContext</a> | <span class="vael-tok-kw">null</span>;</code></pre>

The active trace context, or `null` outside any span.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#tracecontext">TraceContext</a> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { withSpan, activeContext } from "vael:trace";

withSpan("handler", () => {
  const ctx = activeContext();
  console.log(ctx?.traceId);
});
```

### getActiveSpan

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getActiveSpan(): <a class="vael-type-link" href="#span">Span</a> | <span class="vael-tok-kw">null</span>;</code></pre>

The active span, or `null` outside any span.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#span">Span</a> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { withSpan, getActiveSpan } from "vael:trace";

withSpan("handler", () => {
  getActiveSpan()?.addEvent("validated");
});
```

### parseTraceparent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseTraceparent(header: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>): <a class="vael-type-link" href="#tracecontext">TraceContext</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Strict W3C `traceparent` parser; `null` for any invalid header.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>header</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#tracecontext">TraceContext</a> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseTraceparent } from "vael:trace";

const ctx = parseTraceparent("00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01");
console.log(ctx?.traceId);
```

### formatTraceparent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> formatTraceparent(ctx: <a class="vael-type-link" href="#tracecontext">TraceContext</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Format a validated context as `00-<traceId>-<spanId>-<flags>`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ctx</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#tracecontext">TraceContext</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { withSpan, activeContext, formatTraceparent } from "vael:trace";

withSpan("outbound", () => {
  const ctx = activeContext();
  if (ctx) console.log(formatTraceparent(ctx));
});
```

### parseTracestate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseTracestate(header: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt; | <span class="vael-tok-kw">null</span>;</code></pre>

Strict W3C `tracestate` parser; `null` when invalid or absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>header</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt; | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseTracestate } from "vael:trace";

const state = parseTracestate("rojo=00f067aa0ba902b7,congo=t61rcWkgMzE");
console.log(state?.rojo);
```

### extractTraceContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> extractTraceContext(headers: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#tracecontext">TraceContext</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Extract a context from Headers-like, plain-object, Map, or pair-array headers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headers</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#tracecontext">TraceContext</a> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { extractTraceContext } from "vael:trace";

const ctx = extractTraceContext({
  traceparent: "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01",
});
console.log(ctx?.spanId);
```

### injectTraceHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> injectTraceHeaders&lt;T&gt;(headers: T, ctx?: <a class="vael-type-link" href="#tracecontext">TraceContext</a>): T;</code></pre>

Inject W3C `traceparent` (and `tracestate` when present) for `ctx`
(default: the active span).

**Mutation contract:** Mutates `headers` in place (supporting `Headers`,
`Map`, tuple arrays, and plain objects) and returns the same `headers`
reference.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headers</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>ctx</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#tracecontext">TraceContext</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { withSpan, injectTraceHeaders } from "vael:trace";

withSpan("http.client", () => {
  const headers: Record<string, string> = {};
  injectTraceHeaders(headers);
  console.log(headers.traceparent);
});
```

### setTracerProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setTracerProvider(provider: <a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a>, opts?: <a class="vael-type-link" href="#setprovideroptions">SetProviderOptions</a>): <a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a>;</code></pre>

Install the realm-wide tracer provider (honors `{ lock, veto }`).

**Provider lock contract:** Once locked (via `{ lock: true }` or host
`RuntimeOptions::with_telemetry_provider_lock(true)`), subsequent calls to
`setTracerProvider` throw `TelemetryError` with code
`VAEL_TELEMETRY_PROVIDER_LOCKED`, and `getTracerProvider()` returns a
frozen facade.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>provider</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#setprovideroptions">SetProviderOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleTracerProvider, setTracerProvider } from "vael:trace";

setTracerProvider(new ConsoleTracerProvider(), { lock: true });
```

### getTracerProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getTracerProvider(): <a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a>;</code></pre>

Return the realm-wide tracer provider. When the provider is locked,
returns a frozen read-only facade rather than a mutable live instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getTracerProvider } from "vael:trace";

console.log(getTracerProvider().name);
```

### defineTracerProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> defineTracerProvider(spec: <a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a>): <a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a>;</code></pre>

Validate and brand a community tracer provider.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>spec</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { defineTracerProvider, setTracerProvider, type SpanRecord } from "vael:trace";

const provider = defineTracerProvider({
  name: "custom-tracer",
  onEnd(record: SpanRecord) {
    console.log(record.name, record.durationMs);
  },
});
setTracerProvider(provider);
```

### enableAutoInstrumentation

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> enableAutoInstrumentation(opts?: { channels?: <span class="vael-tok-kw">string</span>[] }): { enabled: <span class="vael-tok-kw">boolean</span>; channels: <span class="vael-tok-kw">string</span>[]; disable(): <span class="vael-tok-kw">boolean</span> };</code></pre>

Subscribe to TracingChannel channels and emit child spans automatically.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ channels?: <span class="vael-tok-kw">string</span>[] }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ enabled: <span class="vael-tok-kw">boolean</span>; channels: <span class="vael-tok-kw">string</span>[]; disable(): <span class="vael-tok-kw">boolean</span> }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { enableAutoInstrumentation } from "vael:trace";

const handle = enableAutoInstrumentation({ channels: ["vael:fetch"] });
console.log(handle.enabled, handle.channels);
```

### disableAutoInstrumentation

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> disableAutoInstrumentation(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Unsubscribe all active auto-instrumentation TracingChannel listeners.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { enableAutoInstrumentation, disableAutoInstrumentation } from "vael:trace";

enableAutoInstrumentation();
disableAutoInstrumentation();
```

## Classes

### Span

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Span {
  context(): <a class="vael-type-link" href="#tracecontext">TraceContext</a>;
  setAttribute(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">this</span>;
  setAttributes(attributes: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;): <span class="vael-tok-kw">this</span>;
  addEvent(name: <span class="vael-tok-kw">string</span>, attributes?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;, timestamp?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>): <span class="vael-tok-kw">this</span>;
  setStatus(status: <a class="vael-type-link" href="#spanstatus">SpanStatus</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  recordException(error: <span class="vael-tok-kw">unknown</span>, opts?: <a class="vael-type-link" href="#recordexceptionoptions">RecordExceptionOptions</a>): <span class="vael-tok-kw">this</span>;
  startChild(name: <span class="vael-tok-kw">string</span>, opts?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<a class="vael-type-link" href="#spanoptions">SpanOptions</a>, <span class="vael-tok-str">&quot;parent&quot;</span>&gt;): <a class="vael-type-link" href="#span">Span</a>;
  run&lt;T&gt;(fn: () =&gt; T): T;
  end(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

A live span. `using span = startSpan(...)` ends it deterministically via
`Symbol.dispose`; use `withSpan` (or `span.run(fn)`) to propagate the
async context across `await` boundaries.

<div class="vael-api-sublabel">Methods</div>

#### Span.context

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>context(): <a class="vael-type-link" href="#tracecontext">TraceContext</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#tracecontext">TraceContext</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startSpan } from "vael:trace";

using span = startSpan("work");
const ctx = span.context();
console.log(ctx.traceId, ctx.spanId);
```

#### Span.setAttribute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>setAttribute(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">this</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startSpan } from "vael:trace";

using span = startSpan("db.query");
span.setAttribute("db.system", "sqlite");
```

#### Span.setAttributes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>setAttributes(attributes: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;): <span class="vael-tok-kw">this</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>attributes</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startSpan } from "vael:trace";

using span = startSpan("http.request");
span.setAttributes({ "http.method": "GET", "http.status_code": 200 });
```

#### Span.addEvent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addEvent(name: <span class="vael-tok-kw">string</span>, attributes?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;, timestamp?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>): <span class="vael-tok-kw">this</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>attributes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>timestamp</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startSpan } from "vael:trace";

using span = startSpan("job.run");
span.addEvent("checkpoint", { processed: 50 });
span.addEvent("milestone", {}, new Date());
```

#### Span.setStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>setStatus(status: <a class="vael-type-link" href="#spanstatus">SpanStatus</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>status</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanstatus">SpanStatus</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startSpan } from "vael:trace";

using span = startSpan("validate");
span.setStatus({ code: "ok" });
```

#### Span.recordException

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>recordException(error: <span class="vael-tok-kw">unknown</span>, opts?: <a class="vael-type-link" href="#recordexceptionoptions">RecordExceptionOptions</a>): <span class="vael-tok-kw">this</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#recordexceptionoptions">RecordExceptionOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startSpan } from "vael:trace";

using span = startSpan("parse");
span.recordException(new Error("invalid syntax"));
```

#### Span.startChild

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>startChild(name: <span class="vael-tok-kw">string</span>, opts?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<a class="vael-type-link" href="#spanoptions">SpanOptions</a>, <span class="vael-tok-str">&quot;parent&quot;</span>&gt;): <a class="vael-type-link" href="#span">Span</a>;</code></pre>

Start a child span inheriting this span as parent and tracer scope.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<a class="vael-type-link" href="#spanoptions">SpanOptions</a>, <span class="vael-tok-str">&quot;parent&quot;</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#span">Span</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startSpan } from "vael:trace";

using parent = startSpan("parent");
using child = parent.startChild("child", { kind: "internal" });
```

#### Span.run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>run&lt;T&gt;(fn: () =&gt; T): T;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">() =&gt; T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startSpan, getActiveSpan } from "vael:trace";

using span = startSpan("scoped");
span.run(() => {
  console.log(getActiveSpan()?.context().spanId);
});
```

#### Span.end

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>end(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startSpan } from "vael:trace";

const span = startSpan("manual");
span.end();
```

#### Span.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startSpan } from "vael:trace";

{
  using span = startSpan("auto-ended");
  span.setAttribute("step", 1);
}
```

### Tracer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Tracer {
  <span class="vael-tok-kw">constructor</span>(name: <span class="vael-tok-kw">string</span>, version?: <span class="vael-tok-kw">string</span>);
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> version?: <span class="vael-tok-kw">string</span>;
  startSpan(name: <span class="vael-tok-kw">string</span>, opts?: <a class="vael-type-link" href="#spanoptions">SpanOptions</a>): <a class="vael-type-link" href="#span">Span</a>;
  withSpan&lt;T&gt;(name: <span class="vael-tok-kw">string</span>, fn: (span: <a class="vael-type-link" href="#span">Span</a>) =&gt; T): T;
  withSpan&lt;T&gt;(name: <span class="vael-tok-kw">string</span>, opts: <a class="vael-type-link" href="#spanoptions">SpanOptions</a>, fn: (span: <a class="vael-type-link" href="#span">Span</a>) =&gt; T): T;
}</code></pre>

A named tracer. Spans it creates carry `{ name, version? }` scope,
which OTLP export groups into per-scope `ScopeSpans`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(name: <span class="vael-tok-kw">string</span>, version?: <span class="vael-tok-kw">string</span>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>version</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getTracer } from "vael:trace";

const tracer = getTracer("checkout", "2.4.1");
console.log(tracer.name, tracer.version);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>version</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Tracer.startSpan

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>startSpan(name: <span class="vael-tok-kw">string</span>, opts?: <a class="vael-type-link" href="#spanoptions">SpanOptions</a>): <a class="vael-type-link" href="#span">Span</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanoptions">SpanOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#span">Span</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getTracer } from "vael:trace";

const tracer = getTracer("checkout");
using parent = tracer.startSpan("parent");
using child = tracer.startSpan("ops1", { parent });
```

#### Tracer.withSpan

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>withSpan&lt;T&gt;(name: <span class="vael-tok-kw">string</span>, fn: (span: <a class="vael-type-link" href="#span">Span</a>) =&gt; T): T;
withSpan&lt;T&gt;(name: <span class="vael-tok-kw">string</span>, opts: <a class="vael-type-link" href="#spanoptions">SpanOptions</a>, fn: (span: <a class="vael-type-link" href="#span">Span</a>) =&gt; T): T;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>withSpan(name, fn)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">(span: <a class="vael-type-link" href="#span">Span</a>) =&gt; T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>withSpan(name, opts, fn)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanoptions">SpanOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">(span: <a class="vael-type-link" href="#span">Span</a>) =&gt; T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { getTracer } from "vael:trace";

const tracer = getTracer("checkout");
await tracer.withSpan("charge", async (span) => {
  span.setAttribute("amount", 42);
});
```

```ts
import { getTracer } from "vael:trace";

const tracer = getTracer("checkout");
await tracer.withSpan("rpc", { kind: "client" }, async () => {});
```

### ConsoleTracerProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ConsoleTracerProvider <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a> {
  <span class="vael-tok-kw">constructor</span>(opts?: { destination?: <span class="vael-tok-str">&quot;stderr&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | ((line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>) | { write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span> } });
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  onStart(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;
  onEnd(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;
  flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  flushSync(): <span class="vael-tok-kw">void</span>;
  shutdown(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(opts?: { destination?: <span class="vael-tok-str">&quot;stderr&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | ((line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>) | { write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span> } });</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ destination?: <span class="vael-tok-str">&quot;stderr&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | ((line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>) | { write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span> } }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleTracerProvider, setTracerProvider } from "vael:trace";

setTracerProvider(new ConsoleTracerProvider({ destination: "stderr" }));
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ConsoleTracerProvider.onStart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>onStart(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanrecord">SpanRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleTracerProvider, startSpan } from "vael:trace";

const provider = new ConsoleTracerProvider();
const span = startSpan("demo");
provider.onStart({
  name: "demo",
  kind: "internal",
  traceId: span.context().traceId,
  spanId: span.context().spanId,
  traceFlags: 1,
  status: { code: "unset" },
  attributes: {},
  events: [],
  startTime: new Date().toISOString(),
});
span.end();
```

#### ConsoleTracerProvider.onEnd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>onEnd(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanrecord">SpanRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleTracerProvider, setTracerProvider, withSpan } from "vael:trace";

const provider = new ConsoleTracerProvider();
setTracerProvider(provider);
withSpan("op", () => {});
```

#### ConsoleTracerProvider.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleTracerProvider } from "vael:trace";

await new ConsoleTracerProvider().flush();
```

#### ConsoleTracerProvider.flushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flushSync(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleTracerProvider } from "vael:trace";

new ConsoleTracerProvider().flushSync();
```

#### ConsoleTracerProvider.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleTracerProvider } from "vael:trace";

new ConsoleTracerProvider().shutdown();
```

#### ConsoleTracerProvider.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleTracerProvider } from "vael:trace";

{
  using provider = new ConsoleTracerProvider();
}
```

#### ConsoleTracerProvider.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleTracerProvider } from "vael:trace";

await using provider = new ConsoleTracerProvider();
```

### MemoryTracerProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> MemoryTracerProvider <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a> {
  <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  spans: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>[];
  onStart(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;
  onEnd(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;
  flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  flushSync(): <span class="vael-tok-kw">void</span>;
  shutdown(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryTracerProvider, setTracerProvider, withSpan } from "vael:trace";

const memory = new MemoryTracerProvider();
setTracerProvider(memory);
withSpan("unit.test", () => {});
console.log(memory.spans.length);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>spans</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanrecord">SpanRecord</a>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### MemoryTracerProvider.onStart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>onStart(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanrecord">SpanRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryTracerProvider, setTracerProvider, startSpan } from "vael:trace";

const memory = new MemoryTracerProvider();
setTracerProvider(memory);
using span = startSpan("started");
```

#### MemoryTracerProvider.onEnd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>onEnd(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanrecord">SpanRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryTracerProvider, setTracerProvider, withSpan } from "vael:trace";

const memory = new MemoryTracerProvider();
setTracerProvider(memory);
withSpan("recorded", () => {});
console.log(memory.spans[0]?.name);
```

#### MemoryTracerProvider.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryTracerProvider } from "vael:trace";

await new MemoryTracerProvider().flush();
```

#### MemoryTracerProvider.flushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flushSync(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryTracerProvider } from "vael:trace";

new MemoryTracerProvider().flushSync();
```

#### MemoryTracerProvider.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryTracerProvider } from "vael:trace";

new MemoryTracerProvider().shutdown();
```

#### MemoryTracerProvider.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryTracerProvider } from "vael:trace";

{
  using provider = new MemoryTracerProvider();
}
```

#### MemoryTracerProvider.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryTracerProvider } from "vael:trace";

await using provider = new MemoryTracerProvider();
```

### NoopTracerProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> NoopTracerProvider <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a> {
  <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  onStart(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;
  onEnd(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;
  flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  flushSync(): <span class="vael-tok-kw">void</span>;
  shutdown(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopTracerProvider, setTracerProvider } from "vael:trace";

setTracerProvider(new NoopTracerProvider());
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### NoopTracerProvider.onStart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>onStart(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanrecord">SpanRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopTracerProvider, setTracerProvider, startSpan } from "vael:trace";

setTracerProvider(new NoopTracerProvider());
using span = startSpan("noop");
```

#### NoopTracerProvider.onEnd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>onEnd(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanrecord">SpanRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopTracerProvider, setTracerProvider, withSpan } from "vael:trace";

setTracerProvider(new NoopTracerProvider());
withSpan("noop", () => {});
```

#### NoopTracerProvider.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopTracerProvider } from "vael:trace";

await new NoopTracerProvider().flush();
```

#### NoopTracerProvider.flushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flushSync(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopTracerProvider } from "vael:trace";

new NoopTracerProvider().flushSync();
```

#### NoopTracerProvider.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopTracerProvider } from "vael:trace";

new NoopTracerProvider().shutdown();
```

#### NoopTracerProvider.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopTracerProvider } from "vael:trace";

{
  using provider = new NoopTracerProvider();
}
```

#### NoopTracerProvider.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopTracerProvider } from "vael:trace";

await using provider = new NoopTracerProvider();
```

## Interfaces

### TraceContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TraceContext {
  traceId: <span class="vael-tok-kw">string</span>;
  spanId: <span class="vael-tok-kw">string</span>;
  traceFlags: <span class="vael-tok-kw">number</span>;
  sampled?: <span class="vael-tok-kw">boolean</span>;
  version?: <span class="vael-tok-kw">string</span>;
  tracestate?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
  parentSpanId?: <span class="vael-tok-kw">string</span>;
}</code></pre>

W3C trace context (`traceparent` fields).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>traceId</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>spanId</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>traceFlags</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>sampled</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>version</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>tracestate</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>parentSpanId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### SpanStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SpanStatus {
  code: <a class="vael-type-link" href="#spanstatuscode">SpanStatusCode</a>;
  message?: <span class="vael-tok-kw">string</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanstatuscode">SpanStatusCode</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### SpanScope

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SpanScope {
  name: <span class="vael-tok-kw">string</span>;
  version?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Instrumentation scope (tracer identity) stamped on every span record.
Top-level `startSpan`/`withSpan` use `{ name: "vael:trace" }`.

<div class="vael-api-sublabel">Example</div>

```ts
import { getTracer, MemoryTracerProvider, setTracerProvider } from "vael:trace";

const memory = new MemoryTracerProvider();
setTracerProvider(memory);
getTracer("checkout", "2.4.1").startSpan("op").end();
console.log(memory.spans[0]?.scope?.name);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>version</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### SpanRecord

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SpanRecord {
  name: <span class="vael-tok-kw">string</span>;
  kind: <span class="vael-tok-kw">string</span>;
  traceId: <span class="vael-tok-kw">string</span>;
  spanId: <span class="vael-tok-kw">string</span>;
  parentSpanId?: <span class="vael-tok-kw">string</span>;
  traceFlags: <span class="vael-tok-kw">number</span>;
  tracestate?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
  status: <a class="vael-type-link" href="#spanstatus">SpanStatus</a>;
  attributes: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  events: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;{ name: <span class="vael-tok-kw">string</span>; timestamp: <span class="vael-tok-kw">string</span>; attributes: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt; }&gt;;
  startTime: <span class="vael-tok-kw">string</span>;
  endTime?: <span class="vael-tok-kw">string</span>;
  durationMs?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  scope?: <a class="vael-type-link" href="#spanscope">SpanScope</a>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>kind</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>traceId</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>spanId</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>parentSpanId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>traceFlags</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>tracestate</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>status</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanstatus">SpanStatus</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>attributes</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>events</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;{ name: <span class="vael-tok-kw">string</span>; timestamp: <span class="vael-tok-kw">string</span>; attributes: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt; }&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>startTime</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>endTime</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>durationMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>scope</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanscope">SpanScope</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### IFlush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> IFlush {
  flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Async flush contract implemented by every built-in tracer provider.

<div class="vael-api-sublabel">Methods</div>

#### IFlush.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryTracerProvider } from "vael:trace";

await new MemoryTracerProvider().flush();
```

### IFlushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> IFlushSync {
  flushSync(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Synchronous flush contract implemented by every built-in tracer provider.

<div class="vael-api-sublabel">Methods</div>

#### IFlushSync.flushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flushSync(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryTracerProvider } from "vael:trace";

new MemoryTracerProvider().flushSync();
```

### TracerProviderLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TracerProviderLike {
  name?: <span class="vael-tok-kw">string</span>;
  onStart?(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;
  onEnd(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;
  flush?(): <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  flushSync?(): <span class="vael-tok-kw">void</span>;
  shutdown?(): <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Community tracer provider contract: any such plain object composes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### TracerProviderLike.onStart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>onStart?(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanrecord">SpanRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { defineTracerProvider, type SpanRecord } from "vael:trace";

const provider = defineTracerProvider({
  onStart(record: SpanRecord) {
    console.log("start", record.name);
  },
  onEnd(record: SpanRecord) {
    console.log("end", record.name, record.durationMs);
  },
});
```

#### TracerProviderLike.onEnd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>onEnd(record: <a class="vael-type-link" href="#spanrecord">SpanRecord</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#spanrecord">SpanRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { defineTracerProvider, type SpanRecord } from "vael:trace";

const provider = defineTracerProvider({
  onEnd(record: SpanRecord) {
    console.log(record.traceId, record.name);
  },
});
```

#### TracerProviderLike.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush?(): <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getTracerProvider } from "vael:trace";

await getTracerProvider().flush?.();
```

#### TracerProviderLike.flushSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flushSync?(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getTracerProvider } from "vael:trace";

getTracerProvider().flushSync?.();
```

#### TracerProviderLike.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown?(): <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getTracerProvider } from "vael:trace";

await getTracerProvider().shutdown?.();
```

### SpanOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SpanOptions {
  kind?: <span class="vael-tok-kw">string</span>;
  attributes?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  parent?: <a class="vael-type-link" href="#span">Span</a> | <a class="vael-type-link" href="#tracecontext">TraceContext</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  traceparent?: <span class="vael-tok-kw">string</span>;
  sampled?: <span class="vael-tok-kw">boolean</span>;
  tracestate?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>kind</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>attributes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>parent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#span">Span</a> | <a class="vael-type-link" href="#tracecontext">TraceContext</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>traceparent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>sampled</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>tracestate</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### RecordExceptionOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RecordExceptionOptions {
  attributes?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  timestamp?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;
  escaped?: <span class="vael-tok-kw">boolean</span>;
  setStatus?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options for `span.recordException`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>attributes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>timestamp</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>escaped</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>setStatus</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### SetProviderOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SetProviderOptions {
  lock?: <span class="vael-tok-kw">boolean</span>;
  veto?: (next: <a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a>, current: <a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a>) =&gt; <span class="vael-tok-kw">boolean</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>lock</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Lock the tracer provider so subsequent <code>setTracerProvider</code> calls throw <code>TelemetryError</code> (<code>VAEL_TELEMETRY_PROVIDER_LOCKED</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>veto</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(next: <a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a>, current: <a class="vael-type-link" href="#tracerproviderlike">TracerProviderLike</a>) =&gt; <span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

## Type Aliases

### SpanStatusCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SpanStatusCode = <span class="vael-tok-str">&quot;unset&quot;</span> | <span class="vael-tok-str">&quot;ok&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span>;</code></pre>
