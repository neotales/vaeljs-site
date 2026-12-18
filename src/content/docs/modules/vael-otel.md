---
title: "vael:otel"
description: "Opt-in native OTLP/HTTP exporter for logs, traces, and metrics."
---

Opt-in native OTLP/HTTP exporter for logs, traces, and metrics.

Available only in native `vjs` and `vjs-lite` binaries built with the opt-in
`vael-otel` Cargo feature. Importing this module or setting environment
variables never transmits anything; data moves only after `configureOtel` or
`createOtlpExporter` creates an exporter and telemetry is emitted or flushed.

Endpoint prerequisite: an enabled exporter needs a trusted HTTPS endpoint.
Supply `endpoint` or `endpoints` in the options, or set
`OTEL_EXPORTER_OTLP_ENDPOINT` (base URL; `/v1/logs`, `/v1/traces`,
`/v1/metrics` are appended) or the per-signal
`OTEL_EXPORTER_OTLP_LOGS_ENDPOINT` / `OTEL_EXPORTER_OTLP_TRACES_ENDPOINT` /
`OTEL_EXPORTER_OTLP_METRICS_ENDPOINT` variables before creation. There is no
implicit `localhost` or external fallback; missing endpoints fail with
`VAEL_OTEL_CONFIG`. Non-loopback destinations must use HTTPS and resolve only
to public addresses. Loopback (`127.0.0.1`, `::1`, `localhost`) requires an
explicit port plus both `allowLoopback: true` and (for `http://`)
`allowInsecureLoopback: true`; loopback is denied by default.

Lifecycle contract: `flush(timeoutMs)` waits for already accepted telemetry
within a default 5000 ms timeout; overlapping flush calls reject with
`VAEL_OTEL_BUSY`, and timeout/loss does not roll back records already
accepted. `shutdown(timeoutMs)` stops accepting new records, drains accepted
work within its timeout, and is idempotent (repeated calls return the same
promise). On an exporter handle, synchronous `[Symbol.dispose]()` aborts
immediately without draining: pending data is discarded, outstanding
lifecycle promises reject with `VAEL_OTEL_CLOSED`, and native cleanup
continues in the background. Prefer `await exporter.shutdown()` (or
`await exporter[Symbol.asyncDispose]()`) for a graceful drain.

All OTLP providers (`OtlpLogProvider`, `OtlpTracerProvider`,
`OtlpMeterProvider`, and the composite providers installed by
`configureOtel`) share one whole exporter: calling `shutdown()` or `flush()`
through any of them addresses the shared exporter for all three signals, not
just that provider's signal. Only one owner should shut a shared exporter
down. Record hooks (`emit`, `onEnd`) are bounded, scrubbed to a detached
copy, and never throw into application code; dropped or malformed records
increment bounded counters in `stats()`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:otel"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-otel</code> (opt-in in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>, disabled by default)</div>
  <div class="vael-api-note">Opt-in native OTLP/HTTP exporter for logs, traces, and metrics; native <code>vjs</code> and <code>vjs-lite</code> only, not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { configureOtel } from "vael:otel";
import { createLogger } from "vael:log";

// Configure an endpoint explicitly (or set OTEL_EXPORTER_OTLP_ENDPOINT
// to the trusted HTTPS base before starting).
const exporter = configureOtel({
  endpoint: "https://collector.example:4318",
  serviceName: "checkout",
});
try {
  createLogger({ name: "checkout" }).info("ready");
  await exporter.flush(5000);
} finally {
  await exporter.shutdown(5000);
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#configureotel"><div class="vael-api-toc-name"><code>configureOtel</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Configures one exporter for all three signals and installs composite log, trace, and metric providers that retain the prior providers and...</div></a>
<a class="vael-api-toc-item" href="#createotlpexporter"><div class="vael-api-toc-name"><code>createOtlpExporter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Creates a detached exporter without mutating any installed provider. Requires an endpoint from options or environment unless...</div></a>
<a class="vael-api-toc-item" href="#flush"><div class="vael-api-toc-name"><code>flush</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Flushes only the exporter currently installed by <code>configureOtel</code>, if one exists. Detached exporters and unrelated providers are untouched...</div></a>
<a class="vael-api-toc-item" href="#shutdown"><div class="vael-api-toc-name"><code>shutdown</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Shuts down only the exporter currently installed by <code>configureOtel</code>, if one exists, draining all three signals within the default 5000 ms...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#otelerror"><div class="vael-api-toc-name"><code>OtelError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Error type carrying a stable <code>VAEL_OTEL_*</code> code and safe metadata.</div></a>
<a class="vael-api-toc-item" href="#otlpexporter"><div class="vael-api-toc-name"><code>OtlpExporter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Owner of one native OTLP/HTTP exporter worker. Detached construction does not inspect or mutate application providers. Calling <code>shutdown</code>...</div></a>
<a class="vael-api-toc-item" href="#otlplogprovider"><div class="vael-api-toc-name"><code>OtlpLogProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Log provider that forwards scrubbed records to one exporter. Its <code>flush</code>/<code>shutdown</code> methods address the whole shared exporter for all sig...</div></a>
<a class="vael-api-toc-item" href="#otlptracerprovider"><div class="vael-api-toc-name"><code>OtlpTracerProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Tracer provider that exports ended sampled spans to one exporter. Its <code>flush</code>/<code>shutdown</code> methods address the whole shared exporter for al...</div></a>
<a class="vael-api-toc-item" href="#otlpmeterprovider"><div class="vael-api-toc-name"><code>OtlpMeterProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Meter provider that exposes snapshots and attaches the bounded rotating metric reader to one exporter. Its <code>flush</code>/<code>shutdown</code> methods add...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#oteloptions"><div class="vael-api-toc-name"><code>OtelOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Programmatic OTLP options. Omitted values inherit from allowlisted <code>OTEL_EXPORTER_OTLP_*</code> environment variables; programmatic values take...</div></a>
<a class="vael-api-toc-item" href="#otelsignalstats"><div class="vael-api-toc-name"><code>OtelSignalStats</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Detached saturated counters for one signal.</div></a>
<a class="vael-api-toc-item" href="#otelstats"><div class="vael-api-toc-name"><code>OtelStats</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Detached frozen exporter statistics snapshot.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#otelsignal"><div class="vael-api-toc-name"><code>OtelSignal</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Exported signal name: <code>&quot;logs&quot;</code>, <code>&quot;traces&quot;</code>, or <code>&quot;metrics&quot;</code>.</div></a>
<a class="vael-api-toc-item" href="#otellevel"><div class="vael-api-toc-name"><code>OtelLevel</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Log severity threshold for the OTLP log provider.</div></a>
<a class="vael-api-toc-item" href="#otelsampler"><div class="vael-api-toc-name"><code>OtelSampler</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Trace sampler selection. Parent-based modes honor a valid parent's sampled bit; root/no-parent spans use the selected policy....</div></a>
<a class="vael-api-toc-item" href="#otelerrorcode"><div class="vael-api-toc-name"><code>OtelErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Stable OTLP error codes. <code>VAEL_OTEL_CONFIG</code> marks invalid options or endpoint syntax, <code>VAEL_OTEL_POLICY</code> policy rejections (for example l...</div></a>
</div></div>
</div>

## Functions

### configureOtel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> configureOtel(options?: <a class="vael-type-link" href="#oteloptions">OtelOptions</a>): <a class="vael-type-link" href="#otlpexporter">OtlpExporter</a>;</code></pre>

Configures one exporter for all three signals and installs composite log,
trace, and metric providers that retain the prior providers and fan out to
both. Requires an endpoint from options or the `OTEL_EXPORTER_OTLP_*`
environment variables unless `disabled: true`. Rejects atomically with
`VAEL_TELEMETRY_PROVIDER_LOCKED` or `VAEL_TELEMETRY_PROVIDER_VETOED` before
starting the worker or changing providers, and throws
`VAEL_OTEL_ALREADY_CONFIGURED` while an enabled/configured exporter is
active. A disabled call does not occupy the singleton slot. The composite
providers share one whole exporter: flushing through any provider or
through module `flush()` drains all three signals without closing the
exporter; shutting down through any provider or through module
`shutdown()` closes the shared exporter for all three signals. Closing
restores the prior providers when policy allows. Only one owner should
close it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#oteloptions">OtelOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#otlpexporter">OtlpExporter</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { configureOtel } from "vael:otel";
import { createLogger } from "vael:log";

// Explicit endpoint; in a clean environment this is required (or set
// OTEL_EXPORTER_OTLP_ENDPOINT before creation).
const exporter = configureOtel({
  endpoint: "https://collector.example:4318",
  serviceName: "checkout",
});
try {
  createLogger({ name: "checkout" }).info("ready");
  await exporter.flush(5000);
} finally {
  await exporter.shutdown(5000);
}
```

### createOtlpExporter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createOtlpExporter(options?: <a class="vael-type-link" href="#oteloptions">OtelOptions</a>): <a class="vael-type-link" href="#otlpexporter">OtlpExporter</a>;</code></pre>

Creates a detached exporter without mutating any installed provider.
Requires an endpoint from options or environment unless `disabled: true`;
throws the same synchronous configuration/policy/availability errors as
`OtlpExporter`. Lifecycle calls on the returned handle address only this
exporter; no module-level singleton is installed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#oteloptions">OtelOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#otlpexporter">OtlpExporter</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createOtlpExporter } from "vael:otel";

const exporter = createOtlpExporter({ disabled: true });
console.log(exporter.enabled);
```

### flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> flush(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flushes only the exporter currently installed by `configureOtel`, if one
exists. Detached exporters and unrelated providers are untouched. Resolves
immediately when there is no configured handle; rejects with an invalid
timeout (`VAEL_OTEL_CONFIG`) or the configured exporter's lifecycle error
(`VAEL_OTEL_BUSY`, `VAEL_OTEL_CLOSED`, `VAEL_OTEL_TIMEOUT`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { flush } from "vael:otel";

await flush(1000);
```

### shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> shutdown(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Shuts down only the exporter currently installed by `configureOtel`, if
one exists, draining all three signals within the default 5000 ms timeout.
Resolves immediately when there is no configured handle. Once settlement
completes the configured slot is cleared so a new configuration can be
installed; detached exporters are untouched.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { shutdown } from "vael:otel";

await shutdown(1000);
```

## Classes

### OtelError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> OtelError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#otelerrorcode">OtelErrorCode</a>, message?: <span class="vael-tok-kw">string</span>);
  <span class="vael-tok-kw">readonly</span> code: <a class="vael-type-link" href="#otelerrorcode">OtelErrorCode</a>;
  <span class="vael-tok-kw">readonly</span> signal?: <a class="vael-type-link" href="#otelsignal">OtelSignal</a>;
  <span class="vael-tok-kw">readonly</span> status?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> rejected?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Error type carrying a stable `VAEL_OTEL_*` code and safe metadata.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#otelerrorcode">OtelErrorCode</a>, message?: <span class="vael-tok-kw">string</span>);</code></pre>

Constructs an OTLP error with a known `VAEL_OTEL_*` code and an optional
safe human-readable message. Unknown codes throw `TypeError`; callers
must not place credentials or raw endpoints in `message`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#otelerrorcode">OtelErrorCode</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtelError } from "vael:otel";

const err = new OtelError("VAEL_OTEL_CONFIG", "invalid OTLP configuration");
console.log(err.code);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#otelerrorcode">OtelErrorCode</a></code></td><td>Non-writable stable error code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#otelsignal">OtelSignal</a></code></td><td>Signal associated with the failure, when applicable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Collector HTTP status for <code>VAEL_OTEL_HTTP</code>, when available.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>rejected</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Collector-reported rejected item count for partial responses.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr></tbody></table></div>

### OtlpExporter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> OtlpExporter {
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#oteloptions">OtelOptions</a>);
  <span class="vael-tok-kw">readonly</span> enabled: <span class="vael-tok-kw">boolean</span>;
  stats(): <a class="vael-type-link" href="#otelstats">OtelStats</a>;
  flush(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  shutdown(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Owner of one native OTLP/HTTP exporter worker. Detached construction does
not inspect or mutate application providers. Calling `shutdown` or
`flush` addresses the entire exporter (all three signals), not one signal.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#oteloptions">OtelOptions</a>);</code></pre>

Creates a detached exporter from options. Throws synchronously with
`VAEL_OTEL_CONFIG` for invalid options, `VAEL_OTEL_POLICY` for endpoint
policy rejection, `VAEL_TELEMETRY_PROVIDER_LOCKED` when the host locked
telemetry providers, and `VAEL_OTEL_UNAVAILABLE` for slot/worker limits.
The endpoint prerequisite described in the module documentation applies.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#oteloptions">OtelOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtlpExporter } from "vael:otel";

const exporter = new OtlpExporter({ disabled: true });
exporter[Symbol.dispose]();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>enabled</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> only while the exporter is enabled and accepting records.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### OtlpExporter.stats

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>stats(): <a class="vael-type-link" href="#otelstats">OtelStats</a>;</code></pre>

Returns a detached deeply frozen statistics snapshot. Counters saturate
at `Number.MAX_SAFE_INTEGER` and never wrap; the final snapshot remains
available after the exporter closes. Does not transmit telemetry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#otelstats">OtelStats</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createOtlpExporter } from "vael:otel";

const exporter = createOtlpExporter({ disabled: true });
console.log(exporter.stats().state);
```

#### OtlpExporter.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>flush(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Seals the current accepted prefix, collects current metrics once
immediately, and waits for that prefix to be sent within `timeoutMs`
(default `5000`, `1`..`600000`). Rejects with `VAEL_OTEL_BUSY` for an
overlapping flush, `VAEL_OTEL_CONFIG` for an invalid timeout,
`VAEL_OTEL_CLOSED` when closing/closed or disposed, and `VAEL_OTEL_TIMEOUT`
when the budget expires. Timeout or collector failure rejects but does
not undo accepted queue entries; records enqueued after the call are not
part of its cut. A disabled exporter resolves immediately.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createOtlpExporter } from "vael:otel";

const exporter = createOtlpExporter({ disabled: true });
await exporter.flush(1000);
```

#### OtlpExporter.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>shutdown(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Stops accepting records, detaches this exporter's provider branch,
collects metrics once immediately, and drains already accepted telemetry
within `timeoutMs` (default `5000`, `1`..`600000`). Provider
`shutdown()` calls address the whole shared exporter for all signals.
Idempotent: repeated calls while closing/closed return the same promise.
Rejects with `VAEL_OTEL_TIMEOUT` if the drain budget expires (native
teardown continues in the background) or an earlier terminal lifecycle
error. Use `[Symbol.dispose]()` only when aborting without a drain is
intended.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createOtlpExporter } from "vael:otel";

const exporter = createOtlpExporter({ disabled: true });
await exporter.shutdown(1000);
```

#### OtlpExporter.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Async-disposal alias for `shutdown()` with the default 5000 ms drain
timeout. Prefer this (or an explicit `await shutdown`) for graceful exit.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createOtlpExporter } from "vael:otel";

const exporter = createOtlpExporter({ disabled: true });
await exporter[Symbol.asyncDispose]();
```

#### OtlpExporter.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously aborts the exporter without draining or waiting: stops
the metric timer and scheduled work, cancels the native worker, discards
queued unacknowledged telemetry, detaches configured providers, and
rejects outstanding `flush`/`shutdown` promises with `VAEL_OTEL_CLOSED`.
Native cleanup completes in the background reaper. Idempotent and never
throws; prefer `await shutdown()` when pending data must be delivered.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createOtlpExporter } from "vael:otel";

const exporter = createOtlpExporter({ disabled: true });
exporter[Symbol.dispose]();
```

### OtlpLogProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> OtlpLogProvider <span class="vael-tok-kw">implements</span> LogProviderLike {
  <span class="vael-tok-kw">constructor</span>(exporter: <a class="vael-type-link" href="#otlpexporter">OtlpExporter</a>);
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-str">&quot;otlp-log&quot;</span>;
  <span class="vael-tok-kw">readonly</span> level: <a class="vael-type-link" href="#otellevel">OtelLevel</a>;
  emit(record: LogRecord): <span class="vael-tok-kw">void</span>;
  flush(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  shutdown(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Log provider that forwards scrubbed records to one exporter. Its
`flush`/`shutdown` methods address the whole shared exporter for all
signals, not just logs.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(exporter: <a class="vael-type-link" href="#otlpexporter">OtlpExporter</a>);</code></pre>

Wraps an existing exporter; rejects non-`OtlpExporter` receivers with
`TypeError`. The provider does not own a separate exporter or timer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>exporter</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#otlpexporter">OtlpExporter</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtlpLogProvider, createOtlpExporter } from "vael:otel";
import { createLogger } from "vael:log";

const exporter = createOtlpExporter({ disabled: true });
const log = createLogger({ name: "app", provider: new OtlpLogProvider(exporter) });
log.info("ready");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;otlp-log&quot;</span></code></td><td>Stable provider name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#otellevel">OtelLevel</a></code></td><td>Configured log severity threshold (<code>logLevel</code>, default <code>&quot;info&quot;</code>). Records below this threshold are not forwarded.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### OtlpLogProvider.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>emit(record: LogRecord): <span class="vael-tok-kw">void</span>;</code></pre>

Forwards one log record if its level meets `level`. The record is copied
with own-data reads only, scrubbed for sensitive keys/URLs/secrets, and
bounded before encoding. Never throws; malformed or oversized records
increment `dropped`. Requires an active shared exporter.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline">LogRecord</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtlpLogProvider, createOtlpExporter } from "vael:otel";

const exporter = createOtlpExporter({ disabled: true });
const provider = new OtlpLogProvider(exporter);
provider.emit({
  timestamp: new Date().toISOString(),
  level: "info",
  target: "app",
  logger: "app",
  message: "ready",
  fields: {},
});
```

#### OtlpLogProvider.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>flush(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flushes the shared exporter for all signals within `timeoutMs` (default
`5000`). Same busy/closed/timeout semantics as `OtlpExporter.flush`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtlpLogProvider, createOtlpExporter } from "vael:otel";

const provider = new OtlpLogProvider(createOtlpExporter({ disabled: true }));
await provider.flush(1000);
```

#### OtlpLogProvider.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>shutdown(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Shuts down the shared exporter for all signals within `timeoutMs`
(default `5000`), draining accepted logs, traces, and metrics together.
Idempotent; other signal providers backed by the same exporter become
non-accepting as well.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtlpLogProvider, createOtlpExporter } from "vael:otel";

const provider = new OtlpLogProvider(createOtlpExporter({ disabled: true }));
await provider.shutdown(1000);
```

### OtlpTracerProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> OtlpTracerProvider <span class="vael-tok-kw">implements</span> TracerProviderLike {
  <span class="vael-tok-kw">constructor</span>(exporter: <a class="vael-type-link" href="#otlpexporter">OtlpExporter</a>);
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-str">&quot;otlp-trace&quot;</span>;
  onStart(record: SpanRecord): <span class="vael-tok-kw">void</span>;
  onEnd(record: SpanRecord): <span class="vael-tok-kw">void</span>;
  flush(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  shutdown(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Tracer provider that exports ended sampled spans to one exporter. Its
`flush`/`shutdown` methods address the whole shared exporter for all
signals, not just traces.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(exporter: <a class="vael-type-link" href="#otlpexporter">OtlpExporter</a>);</code></pre>

Wraps an existing exporter and registers its private sampler binding
when enabled; rejects non-`OtlpExporter` receivers with `TypeError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>exporter</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#otlpexporter">OtlpExporter</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtlpTracerProvider, createOtlpExporter } from "vael:otel";
import { setTracerProvider } from "vael:trace";

const exporter = createOtlpExporter({ disabled: true });
setTracerProvider(new OtlpTracerProvider(exporter));
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;otlp-trace&quot;</span></code></td><td>Stable provider name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### OtlpTracerProvider.onStart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>onStart(record: SpanRecord): <span class="vael-tok-kw">void</span>;</code></pre>

No-op start hook satisfying the tracer provider contract. Sampling is
consulted through the provider's private sampler binding when spans
start, not by exporting in `onStart`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline">SpanRecord</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtlpTracerProvider, createOtlpExporter } from "vael:otel";

const provider = new OtlpTracerProvider(createOtlpExporter({ disabled: true }));
provider.onStart({
  name: "work",
  kind: "internal",
  traceId: "0102030405060708090a0b0c0d0e0f10",
  spanId: "1112131415161718",
  traceFlags: 1,
  attributes: {},
  startTime: new Date().toISOString(),
});
```

#### OtlpTracerProvider.onEnd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>onEnd(record: SpanRecord): <span class="vael-tok-kw">void</span>;</code></pre>

Validates and forwards one ended span. Spans without the sampled low bit
increment `sampledOut` and are not sent; malformed records increment
`dropped`. The copied record is scrubbed and bounded; never throws.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline">SpanRecord</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtlpTracerProvider, createOtlpExporter } from "vael:otel";

const provider = new OtlpTracerProvider(createOtlpExporter({ disabled: true }));
const now = new Date().toISOString();
provider.onEnd({
  name: "work",
  kind: "internal",
  traceId: "0102030405060708090a0b0c0d0e0f10",
  spanId: "1112131415161718",
  traceFlags: 1,
  attributes: {},
  events: [],
  status: { code: "unset" },
  startTime: now,
  endTime: now,
  durationMs: 0,
});
```

#### OtlpTracerProvider.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>flush(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flushes the shared exporter for all signals within `timeoutMs` (default
`5000`). Same busy/closed/timeout semantics as `OtlpExporter.flush`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtlpTracerProvider, createOtlpExporter } from "vael:otel";

const provider = new OtlpTracerProvider(createOtlpExporter({ disabled: true }));
await provider.flush(1000);
```

#### OtlpTracerProvider.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>shutdown(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Shuts down the shared exporter for all signals within `timeoutMs`
(default `5000`), draining accepted logs, traces, and metrics together.
Idempotent; other signal providers backed by the same exporter become
non-accepting as well.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtlpTracerProvider, createOtlpExporter } from "vael:otel";

const provider = new OtlpTracerProvider(createOtlpExporter({ disabled: true }));
await provider.shutdown(1000);
```

### OtlpMeterProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> OtlpMeterProvider <span class="vael-tok-kw">implements</span> MeterProviderLike {
  <span class="vael-tok-kw">constructor</span>(exporter: <a class="vael-type-link" href="#otlpexporter">OtlpExporter</a>);
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-str">&quot;otlp-metrics&quot;</span>;
  snapshot(): MetricsSnapshot;
  flush(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  shutdown(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Meter provider that exposes snapshots and attaches the bounded rotating
metric reader to one exporter. Its `flush`/`shutdown` methods address the
whole shared exporter for all signals, not just metrics.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(exporter: <a class="vael-type-link" href="#otlpexporter">OtlpExporter</a>);</code></pre>

Wraps an existing exporter and attaches its periodic metric reader when
enabled; rejects non-`OtlpExporter` receivers with `TypeError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>exporter</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#otlpexporter">OtlpExporter</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtlpMeterProvider, createOtlpExporter } from "vael:otel";
import { setMeterProvider } from "vael:metrics";

const exporter = createOtlpExporter({ disabled: true });
setMeterProvider(new OtlpMeterProvider(exporter));
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;otlp-metrics&quot;</span></code></td><td>Stable provider name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### OtlpMeterProvider.snapshot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>snapshot(): MetricsSnapshot;</code></pre>

Returns a detached frozen `snapshotMetrics()` introspection value for
the shared metrics registry. Taking a snapshot does not transmit or
reset series. Export collection is bounded to 512 points per pass and
resumes on the next tick.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">MetricsSnapshot</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtlpMeterProvider, createOtlpExporter } from "vael:otel";

const provider = new OtlpMeterProvider(createOtlpExporter({ disabled: true }));
console.log(provider.snapshot().instruments.length);
```

#### OtlpMeterProvider.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>flush(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Collects current metric points once and flushes the shared exporter for
all signals within `timeoutMs` (default `5000`). Same busy/closed/timeout
semantics as `OtlpExporter.flush`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtlpMeterProvider, createOtlpExporter } from "vael:otel";

const provider = new OtlpMeterProvider(createOtlpExporter({ disabled: true }));
await provider.flush(1000);
```

#### OtlpMeterProvider.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>shutdown(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Stops the periodic metric reader and shuts down the shared exporter for
all signals within `timeoutMs` (default `5000`), draining accepted logs,
traces, and metrics together. Idempotent; other signal providers backed
by the same exporter become non-accepting as well.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { OtlpMeterProvider, createOtlpExporter } from "vael:otel";

const provider = new OtlpMeterProvider(createOtlpExporter({ disabled: true }));
await provider.shutdown(1000);
```

## Interfaces

### OtelOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> OtelOptions {
  disabled?: <span class="vael-tok-kw">boolean</span>;
  endpoint?: <span class="vael-tok-kw">string</span>;
  endpoints?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<a class="vael-type-link" href="#otelsignal">OtelSignal</a>, <span class="vael-tok-kw">string</span>&gt;&gt;&gt;;
  protocol?: <span class="vael-tok-str">&quot;http/protobuf&quot;</span> | <span class="vael-tok-str">&quot;http/json&quot;</span>;
  compression?: <span class="vael-tok-str">&quot;gzip&quot;</span> | <span class="vael-tok-str">&quot;none&quot;</span>;
  headers?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  timeoutMs?: <span class="vael-tok-kw">number</span>;
  allowLoopback?: <span class="vael-tok-kw">boolean</span>;
  allowInsecureLoopback?: <span class="vael-tok-kw">boolean</span>;
  serviceName?: <span class="vael-tok-kw">string</span>;
  resourceAttributes?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span>&gt;&gt;;
  sampler?: <a class="vael-type-link" href="#otelsampler">OtelSampler</a>;
  samplerArg?: <span class="vael-tok-kw">number</span>;
  logLevel?: <a class="vael-type-link" href="#otellevel">OtelLevel</a>;
  maxQueueSize?: <span class="vael-tok-kw">number</span>;
  maxBatchSize?: <span class="vael-tok-kw">number</span>;
  scheduleDelayMs?: <span class="vael-tok-kw">number</span>;
  metricIntervalMs?: <span class="vael-tok-kw">number</span>;
  metricTimeoutMs?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Programmatic OTLP options. Omitted values inherit from allowlisted
`OTEL_EXPORTER_OTLP_*` environment variables; programmatic values take
precedence. Options are copied on creation: proxies, inherited values,
getters/accessors, symbols, `null` values, unknown keys, and invalid
scalar types or ranges fail synchronously with `VAEL_OTEL_CONFIG`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>disabled</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>When <code>true</code>, skip endpoint validation, environment reads, worker creation, and all transmission; the returned handle has <code>enabled === false</code>, <code>stats().state === &quot;disabled&quot;</code>, and no-op lifecycle methods. Default <code>false</code>; inherits <code>OTEL_SDK_DISABLED</code> when omitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>endpoint</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Base endpoint URL for all signals. Retains its path prefix (trailing <code>/</code> trimmed) and appends exactly <code>/v1/traces</code>, <code>/v1/logs</code>, and <code>/v1/metrics</code>. Must be absolute HTTPS unless it is canonical loopback with explicit port and both loopback opt-ins. Mutually overridden by <code>endpoints</code> per signal; when omitted, per-signal and base <code>OTEL_EXPORTER_OTLP_*_ENDPOINT</code> variables are consulted. Missing endpoints fail <code>VAEL_OTEL_CONFIG</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>endpoints</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<a class="vael-type-link" href="#otelsignal">OtelSignal</a>, <span class="vael-tok-kw">string</span>&gt;&gt;&gt;</code></td><td>Exact per-signal endpoint URLs (any omitted signal falls back to <code>endpoint</code> or the matching environment variable). Exact URLs are used as-is without appending a path. Subject to the same HTTPS/loopback and public-address policy as <code>endpoint</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>protocol</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;http/protobuf&quot;</span> | <span class="vael-tok-str">&quot;http/json&quot;</span></code></td><td>OTLP HTTP encoding: <code>&quot;http/protobuf&quot;</code> (default) or <code>&quot;http/json&quot;</code>. Inherits <code>OTEL_EXPORTER_OTLP_PROTOCOL</code>; unsupported values such as <code>&quot;grpc&quot;</code> fail <code>VAEL_OTEL_CONFIG</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>compression</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;gzip&quot;</span> | <span class="vael-tok-str">&quot;none&quot;</span></code></td><td>Request encoding: <code>&quot;gzip&quot;</code> (default, <code>Content-Encoding: gzip</code>) or <code>&quot;none&quot;</code> (uncompressed, no <code>Content-Encoding</code>). Inherits <code>OTEL_EXPORTER_OTLP_COMPRESSION</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Custom request headers as a whole-map replacement (<code>{}</code> clears any environment headers). When any effective endpoint is programmatic, <code>OTEL_EXPORTER_OTLP_HEADERS</code> is ignored unless <code>headers</code> is supplied. A non-empty map must target exactly one normalized origin, is rejected on cleartext endpoints, reserves framing/routing headers, and its values are scrubbed from exported records and never returned by diagnostics.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Hard per-request budget in whole milliseconds, <code>1</code>..<code>600000</code> (default <code>10000</code>), covering DNS, connect, TLS, writes, response reads, and retry waits. Inherits <code>OTEL_EXPORTER_OTLP_TIMEOUT</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>allowLoopback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Permit canonical loopback destinations (<code>127.0.0.1</code>, <code>::1</code>, <code>localhost</code>, requiring an explicit port). Default <code>false</code>; programmatic only (no environment escape hatch). Loopback also requires HTTPS or <code>allowInsecureLoopback</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>allowInsecureLoopback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Permit cleartext <code>http://</code> only on an opted-in loopback endpoint. Default <code>false</code>; requires <code>allowLoopback: true</code>; programmatic only. Applicable only when <code>allowLoopback</code> is also set.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>serviceName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Value for the <code>service.name</code> resource attribute. Must be nonblank and at most 256 bytes. When omitted, <code>OTEL_SERVICE_NAME</code>, then <code>resourceAttributes[&quot;service.name&quot;]</code>, then the default <code>&quot;unknown_service:vaeljs&quot;</code> apply.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>resourceAttributes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span>&gt;&gt;</code></td><td>Additional resource attributes (<code>string</code>, finite <code>number</code>, or <code>boolean</code> values; max 64 keys, 256-byte keys, 4096-byte string values, 16 KiB total). Overlaid over <code>OTEL_RESOURCE_ATTRIBUTES</code>; sensitive keys and URLs are scrubbed. <code>serviceName</code> wins for <code>service.name</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>sampler</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#otelsampler">OtelSampler</a></code></td><td>Trace sampling policy. Default <code>&quot;parentbased_always_on&quot;</code>; inherits <code>OTEL_TRACES_SAMPLER</code>. Parent-based modes inherit a valid parent's sampled bit; root spans use the selected root policy.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>samplerArg</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Ratio sampler argument in <code>[0, 1]</code> for ratio samplers, default <code>1</code>. Only valid when <code>sampler</code>/<code>OTEL_TRACES_SAMPLER</code> selects <code>traceidratio</code> or <code>parentbased_traceidratio</code>; rejects with <code>VAEL_OTEL_CONFIG</code> for non-ratio samplers or out-of-range values.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>logLevel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#otellevel">OtelLevel</a></code></td><td>Minimum log severity forwarded by the OTLP log provider. Default <code>&quot;info&quot;</code>; <code>&quot;silent&quot;</code> drops all records. Inherits <code>VAEL_OTEL_LOG_LEVEL</code> (case-insensitive); independent of <code>VAEL_LOG</code> and <code>RUST_LOG</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>maxQueueSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Combined queued item limit for logs, traces, and metric points: <code>1</code>..<code>8192</code>, default <code>2048</code>. Inherits <code>OTEL_BSP_MAX_QUEUE_SIZE</code>. Queue pressure drops newest records and increments <code>dropped</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>maxBatchSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum records per HTTP POST: <code>1</code>..<code>min(1024, maxQueueSize)</code>, default <code>min(512, maxQueueSize)</code>. Inherits <code>OTEL_BSP_MAX_EXPORT_BATCH_SIZE</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>scheduleDelayMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Batch scheduling delay in whole milliseconds: <code>1</code>..<code>600000</code>, default <code>5000</code>. Inherits <code>OTEL_BSP_SCHEDULE_DELAY</code>. Explicit <code>flush</code> and <code>shutdown</code> cut earlier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>metricIntervalMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Periodic metric collection interval in milliseconds: <code>100</code>..<code>3600000</code>, default <code>60000</code>. Inherits <code>OTEL_METRIC_EXPORT_INTERVAL</code>. The timer is unrefed so it does not keep the host runtime alive on its own.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>metricTimeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Metric collection budget in milliseconds: <code>1</code>..<code>600000</code>, default <code>30000</code>. Inherits <code>OTEL_METRIC_EXPORT_TIMEOUT</code>. Collection windows are paged (at most 512 points per pass) and mark <code>overflow</code> when more remain.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr></tbody></table></div>

### OtelSignalStats

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> OtelSignalStats {
  <span class="vael-tok-kw">readonly</span> queued: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> inFlight: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> accepted: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> sent: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> dropped: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> failed: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> rejected: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> retries: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> warnings: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> sampledOut: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> lastErrorCode?: <a class="vael-type-link" href="#otelerrorcode">OtelErrorCode</a>;
}</code></pre>

Detached saturated counters for one signal.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>queued</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Items waiting in the local queue on the owner thread's view.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>inFlight</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Items currently being encoded or sent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>accepted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Items admitted after validation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>sent</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Items acknowledged by the collector.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>dropped</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Local admission/abort losses (queue overflow, encoding loss, disposal).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>failed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Terminal transport or encoding failures.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>rejected</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Items explicitly rejected by a partial collector response.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>retries</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Extra POST attempts across retries (not item count).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>warnings</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zero-count partial warnings or observable collection warnings.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>sampledOut</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Ended spans skipped by sampling (not log-level filtering).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>lastErrorCode</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#otelerrorcode">OtelErrorCode</a></code></td><td>Last safe <code>VAEL_OTEL_*</code> error code observed for this signal, if any.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr></tbody></table></div>

### OtelStats

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> OtelStats {
  <span class="vael-tok-kw">readonly</span> state: <span class="vael-tok-str">&quot;disabled&quot;</span> | <span class="vael-tok-str">&quot;running&quot;</span> | <span class="vael-tok-str">&quot;closing&quot;</span> | <span class="vael-tok-str">&quot;closed&quot;</span>;
  <span class="vael-tok-kw">readonly</span> logs: <a class="vael-type-link" href="#otelsignalstats">OtelSignalStats</a>;
  <span class="vael-tok-kw">readonly</span> traces: <a class="vael-type-link" href="#otelsignalstats">OtelSignalStats</a>;
  <span class="vael-tok-kw">readonly</span> metrics: <a class="vael-type-link" href="#otelsignalstats">OtelSignalStats</a>;
}</code></pre>

Detached frozen exporter statistics snapshot.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>state</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;disabled&quot;</span> | <span class="vael-tok-str">&quot;running&quot;</span> | <span class="vael-tok-str">&quot;closing&quot;</span> | <span class="vael-tok-str">&quot;closed&quot;</span></code></td><td>Exporter lifecycle state: <code>&quot;disabled&quot;</code> for an inert handle, <code>&quot;running&quot;</code> while accepting, <code>&quot;closing&quot;</code> during abortive teardown, or <code>&quot;closed&quot;</code> after the worker stops. The final snapshot is retained after closing.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>logs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#otelsignalstats">OtelSignalStats</a></code></td><td>Log signal counters.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>traces</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#otelsignalstats">OtelSignalStats</a></code></td><td>Trace signal counters.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>metrics</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#otelsignalstats">OtelSignalStats</a></code></td><td>Metric signal counters.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr></tbody></table></div>

## Type Aliases

### OtelSignal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> OtelSignal = <span class="vael-tok-str">&quot;logs&quot;</span> | <span class="vael-tok-str">&quot;traces&quot;</span> | <span class="vael-tok-str">&quot;metrics&quot;</span>;</code></pre>

Exported signal name: `"logs"`, `"traces"`, or `"metrics"`.

### OtelLevel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> OtelLevel = <span class="vael-tok-str">&quot;trace&quot;</span> | <span class="vael-tok-str">&quot;debug&quot;</span> | <span class="vael-tok-str">&quot;info&quot;</span> | <span class="vael-tok-str">&quot;warn&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-str">&quot;silent&quot;</span>;</code></pre>

Log severity threshold for the OTLP log provider.

### OtelSampler

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> OtelSampler = <span class="vael-tok-str">&quot;parentbased_always_on&quot;</span> | <span class="vael-tok-str">&quot;parentbased_always_off&quot;</span>
  | <span class="vael-tok-str">&quot;parentbased_traceidratio&quot;</span> | <span class="vael-tok-str">&quot;always_on&quot;</span> | <span class="vael-tok-str">&quot;always_off&quot;</span> | <span class="vael-tok-str">&quot;traceidratio&quot;</span>;</code></pre>

Trace sampler selection. Parent-based modes honor a valid parent's sampled
bit; root/no-parent spans use the selected policy. `traceidratio` and
`parentbased_traceidratio` use `samplerArg` (`0`..`1`, default `1`).

### OtelErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> OtelErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_OTEL_CONFIG&quot;</span> | <span class="vael-tok-str">&quot;VAEL_OTEL_POLICY&quot;</span> | <span class="vael-tok-str">&quot;VAEL_OTEL_UNAVAILABLE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_OTEL_ALREADY_CONFIGURED&quot;</span> | <span class="vael-tok-str">&quot;VAEL_OTEL_BUSY&quot;</span> | <span class="vael-tok-str">&quot;VAEL_OTEL_CLOSED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_OTEL_OVERFLOW&quot;</span> | <span class="vael-tok-str">&quot;VAEL_OTEL_ENCODING&quot;</span> | <span class="vael-tok-str">&quot;VAEL_OTEL_TIMEOUT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_OTEL_NETWORK&quot;</span> | <span class="vael-tok-str">&quot;VAEL_OTEL_TLS&quot;</span> | <span class="vael-tok-str">&quot;VAEL_OTEL_HTTP&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_OTEL_RESPONSE&quot;</span> | <span class="vael-tok-str">&quot;VAEL_OTEL_PARTIAL&quot;</span> | <span class="vael-tok-str">&quot;VAEL_OTEL_INTERNAL&quot;</span>;</code></pre>

Stable OTLP error codes. `VAEL_OTEL_CONFIG` marks invalid options or
endpoint syntax, `VAEL_OTEL_POLICY` policy rejections (for example
loopback without opt-in), `VAEL_OTEL_UNAVAILABLE` missing host capability,
`VAEL_OTEL_ALREADY_CONFIGURED` duplicate configuration, `VAEL_OTEL_BUSY`
overlapping controls, `VAEL_OTEL_CLOSED` use after close, `VAEL_OTEL_OVERFLOW`
local capacity loss, `VAEL_OTEL_ENCODING` malformed records, `VAEL_OTEL_TIMEOUT`
expired budget, `VAEL_OTEL_NETWORK` DNS/connect/I/O failure, `VAEL_OTEL_TLS`
verification failure, `VAEL_OTEL_HTTP` terminal collector status,
`VAEL_OTEL_RESPONSE` invalid acknowledgement, `VAEL_OTEL_PARTIAL` partial
rejection, and `VAEL_OTEL_INTERNAL` invariant failure.
