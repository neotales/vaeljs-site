---
title: "vael:metrics"
description: "Bounded typed metric instruments (counter, up-down counter, gauge, histogram, observable gauge) over a cardinality-guarded registry, with..."
---

Bounded typed metric instruments (counter, up-down counter, gauge,
histogram, observable gauge) over a cardinality-guarded registry, with
deterministic Prometheus 0.0.4 text and console-summary renderers plus
custom JS meter providers.

Hard bounds: 2048 instruments per registry, 512 series per instrument
(overflow folds into `{ __overflow: "true" }`), 16 labels per series,
64-byte label keys and 256-byte label values.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:metrics"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-metrics</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Available on <code>vjs</code>, <code>vjs-lite</code>, and <code>wasm32</code>.</div>
</div>

## Example

```ts
import { createMeter, renderPrometheus } from "vael:metrics";

const meter = createMeter("app");
const requests = meter.counter("http_requests_total", { description: "Requests" });
requests.add(1, { method: "GET", status: "2xx" });
const latency = meter.histogram("http_request_duration_seconds");
latency.record(0.042, { route: "/api" });
console.log(renderPrometheus());
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (8)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#createmeter"><div class="vael-api-toc-name"><code>createMeter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Create a meter bound to the default registry.</div></a>
<a class="vael-api-toc-item" href="#getmeter"><div class="vael-api-toc-name"><code>getMeter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Get-or-create the named meter on the default registry.</div></a>
<a class="vael-api-toc-item" href="#setmeterprovider"><div class="vael-api-toc-name"><code>setMeterProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Install the realm-wide meter provider (honors <code>{ lock, veto }</code>).</div></a>
<a class="vael-api-toc-item" href="#getmeterprovider"><div class="vael-api-toc-name"><code>getMeterProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Return the realm-wide meter provider. When the provider is locked, returns a frozen read-only facade rather than a mutable live instance.</div></a>
<a class="vael-api-toc-item" href="#definemeterprovider"><div class="vael-api-toc-name"><code>defineMeterProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Validate and brand a community meter provider.</div></a>
<a class="vael-api-toc-item" href="#renderprometheus"><div class="vael-api-toc-name"><code>renderPrometheus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Deterministic Prometheus 0.0.4 text exposition.</div></a>
<a class="vael-api-toc-item" href="#snapshotmetrics"><div class="vael-api-toc-name"><code>snapshotMetrics</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Structured snapshot of every instrument and series.</div></a>
<a class="vael-api-toc-item" href="#renderconsolesummary"><div class="vael-api-toc-name"><code>renderConsoleSummary</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Pretty table (default) or single-line NDJSON metrics summary.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#consolemeterprovider"><div class="vael-api-toc-name"><code>ConsoleMeterProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#memorymeterprovider"><div class="vael-api-toc-name"><code>MemoryMeterProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#noopmeterprovider"><div class="vael-api-toc-name"><code>NoopMeterProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#instrumentoptions"><div class="vael-api-toc-name"><code>InstrumentOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#instrument"><div class="vael-api-toc-name"><code>Instrument</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#observableobserver"><div class="vael-api-toc-name"><code>ObservableObserver</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#meter"><div class="vael-api-toc-name"><code>Meter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#metricsample"><div class="vael-api-toc-name"><code>MetricSample</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#meterproviderlike"><div class="vael-api-toc-name"><code>MeterProviderLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Community meter provider contract: any such plain object composes.</div></a>
<a class="vael-api-toc-item" href="#metricseriessnapshot"><div class="vael-api-toc-name"><code>MetricSeriesSnapshot</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#metricinstrumentsnapshot"><div class="vael-api-toc-name"><code>MetricInstrumentSnapshot</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#metricssnapshot"><div class="vael-api-toc-name"><code>MetricsSnapshot</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#setprovideroptions"><div class="vael-api-toc-name"><code>SetProviderOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#metriclabels"><div class="vael-api-toc-name"><code>MetricLabels</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
</div>

## Functions

### createMeter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createMeter(name?: <span class="vael-tok-kw">string</span>, opts?: { description?: <span class="vael-tok-kw">string</span>; version?: <span class="vael-tok-kw">string</span> }): <a class="vael-type-link" href="#meter">Meter</a>;</code></pre>

Create a meter bound to the default registry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ description?: <span class="vael-tok-kw">string</span>; version?: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#meter">Meter</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createMeter } from "vael:metrics";

const meter = createMeter("billing", { version: "1.0.0" });
meter.counter("invoices_total").add(1);
```

### getMeter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getMeter(name?: <span class="vael-tok-kw">string</span>, opts?: { description?: <span class="vael-tok-kw">string</span>; version?: <span class="vael-tok-kw">string</span> }): <a class="vael-type-link" href="#meter">Meter</a>;</code></pre>

Get-or-create the named meter on the default registry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ description?: <span class="vael-tok-kw">string</span>; version?: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#meter">Meter</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getMeter } from "vael:metrics";

const meter = getMeter("billing");
meter.counter("invoices_total").add(1);
```

### setMeterProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setMeterProvider(provider: <a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a>, opts?: <a class="vael-type-link" href="#setprovideroptions">SetProviderOptions</a>): <a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a>;</code></pre>

Install the realm-wide meter provider (honors `{ lock, veto }`).

**Provider lock contract:** Once locked (via `{ lock: true }` or host
`RuntimeOptions::with_telemetry_provider_lock(true)`), subsequent calls to
`setMeterProvider` throw `TelemetryError` with code
`VAEL_TELEMETRY_PROVIDER_LOCKED`, and `getMeterProvider()` returns a
frozen facade.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>provider</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#setprovideroptions">SetProviderOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleMeterProvider, setMeterProvider } from "vael:metrics";

setMeterProvider(new ConsoleMeterProvider(), { lock: true });
```

### getMeterProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getMeterProvider(): <a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a>;</code></pre>

Return the realm-wide meter provider. When the provider is locked,
returns a frozen read-only facade rather than a mutable live instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getMeterProvider } from "vael:metrics";

console.log(getMeterProvider().name);
```

### defineMeterProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> defineMeterProvider(spec: <a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a>): <a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a>;</code></pre>

Validate and brand a community meter provider.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>spec</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { defineMeterProvider, setMeterProvider, type MetricSample } from "vael:metrics";

const provider = defineMeterProvider({
  name: "custom-meter",
  onRecord(sample: MetricSample) {
    console.log(sample.name, sample.value);
  },
});
setMeterProvider(provider);
```

### renderPrometheus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> renderPrometheus(registry?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Deterministic Prometheus 0.0.4 text exposition.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>registry</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createMeter, renderPrometheus } from "vael:metrics";

createMeter("app").counter("requests_total").add(1);
const body = renderPrometheus();
```

### snapshotMetrics

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> snapshotMetrics(registry?: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#metricssnapshot">MetricsSnapshot</a>;</code></pre>

Structured snapshot of every instrument and series.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>registry</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#metricssnapshot">MetricsSnapshot</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { snapshotMetrics } from "vael:metrics";

const snap = snapshotMetrics();
console.log(snap.overflow.cardinality);
```

### renderConsoleSummary

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> renderConsoleSummary(registry?: <span class="vael-tok-kw">unknown</span>, opts?: { format?: <span class="vael-tok-str">&quot;pretty&quot;</span> | <span class="vael-tok-str">&quot;json&quot;</span> | <span class="vael-tok-str">&quot;ndjson&quot;</span> }): <span class="vael-tok-kw">string</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> renderConsoleSummary(opts?: { format?: <span class="vael-tok-str">&quot;pretty&quot;</span> | <span class="vael-tok-str">&quot;json&quot;</span> | <span class="vael-tok-str">&quot;ndjson&quot;</span> }): <span class="vael-tok-kw">string</span>;</code></pre>

Pretty table (default) or single-line NDJSON metrics summary.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>renderConsoleSummary(registry?, opts?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>registry</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ format?: <span class="vael-tok-str">&quot;pretty&quot;</span> | <span class="vael-tok-str">&quot;json&quot;</span> | <span class="vael-tok-str">&quot;ndjson&quot;</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>renderConsoleSummary(opts?)</code></div><p>Pretty table (default) or single-line NDJSON metrics summary for the default registry.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ format?: <span class="vael-tok-str">&quot;pretty&quot;</span> | <span class="vael-tok-str">&quot;json&quot;</span> | <span class="vael-tok-str">&quot;ndjson&quot;</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { renderConsoleSummary } from "vael:metrics";

console.log(renderConsoleSummary(undefined, { format: "pretty" }));
```

```ts
import { renderConsoleSummary } from "vael:metrics";

console.log(renderConsoleSummary({ format: "ndjson" }));
```

## Classes

### ConsoleMeterProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ConsoleMeterProvider <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a> {
  <span class="vael-tok-kw">constructor</span>(opts?: { destination?: <span class="vael-tok-str">&quot;stderr&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | ((line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>) | { write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span> } });
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  onRecord(sample: <a class="vael-type-link" href="#metricsample">MetricSample</a>): <span class="vael-tok-kw">void</span>;
  snapshot(): <a class="vael-type-link" href="#metricssnapshot">MetricsSnapshot</a>;
  flush(): <span class="vael-tok-kw">void</span>;
  shutdown(): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(opts?: { destination?: <span class="vael-tok-str">&quot;stderr&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | ((line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>) | { write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span> } });</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ destination?: <span class="vael-tok-str">&quot;stderr&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | ((line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>) | { write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span> } }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleMeterProvider, setMeterProvider } from "vael:metrics";

setMeterProvider(new ConsoleMeterProvider({ destination: "stderr" }));
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ConsoleMeterProvider.onRecord

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>onRecord(sample: <a class="vael-type-link" href="#metricsample">MetricSample</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sample</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#metricsample">MetricSample</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleMeterProvider, setMeterProvider, createMeter } from "vael:metrics";

setMeterProvider(new ConsoleMeterProvider());
createMeter("app").counter("events_total").add(1);
```

#### ConsoleMeterProvider.snapshot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>snapshot(): <a class="vael-type-link" href="#metricssnapshot">MetricsSnapshot</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#metricssnapshot">MetricsSnapshot</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleMeterProvider } from "vael:metrics";

const snap = new ConsoleMeterProvider().snapshot();
console.log(snap.instruments.length);
```

#### ConsoleMeterProvider.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleMeterProvider } from "vael:metrics";

new ConsoleMeterProvider().flush();
```

#### ConsoleMeterProvider.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConsoleMeterProvider } from "vael:metrics";

new ConsoleMeterProvider().shutdown();
```

### MemoryMeterProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> MemoryMeterProvider <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a> {
  <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  samples: <a class="vael-type-link" href="#metricsample">MetricSample</a>[];
  onRecord(sample: <a class="vael-type-link" href="#metricsample">MetricSample</a>): <span class="vael-tok-kw">void</span>;
  snapshot(): <a class="vael-type-link" href="#metricssnapshot">MetricsSnapshot</a>;
  clear(): <span class="vael-tok-kw">void</span>;
  flush(): <span class="vael-tok-kw">void</span>;
  shutdown(): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryMeterProvider, setMeterProvider, createMeter } from "vael:metrics";

const memory = new MemoryMeterProvider();
setMeterProvider(memory);
createMeter("test").counter("jobs_total").add(1);
console.log(memory.samples.length);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>samples</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#metricsample">MetricSample</a>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### MemoryMeterProvider.onRecord

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>onRecord(sample: <a class="vael-type-link" href="#metricsample">MetricSample</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sample</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#metricsample">MetricSample</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryMeterProvider, setMeterProvider, createMeter } from "vael:metrics";

const memory = new MemoryMeterProvider();
setMeterProvider(memory);
createMeter("test").counter("ticks").add(1);
```

#### MemoryMeterProvider.snapshot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>snapshot(): <a class="vael-type-link" href="#metricssnapshot">MetricsSnapshot</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#metricssnapshot">MetricsSnapshot</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryMeterProvider } from "vael:metrics";

const snap = new MemoryMeterProvider().snapshot();
console.log(snap.timestamp);
```

#### MemoryMeterProvider.clear

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>clear(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryMeterProvider } from "vael:metrics";

const memory = new MemoryMeterProvider();
memory.clear();
```

#### MemoryMeterProvider.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryMeterProvider } from "vael:metrics";

new MemoryMeterProvider().flush();
```

#### MemoryMeterProvider.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { MemoryMeterProvider } from "vael:metrics";

new MemoryMeterProvider().shutdown();
```

### NoopMeterProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> NoopMeterProvider <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a> {
  <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  onRecord(sample: <a class="vael-type-link" href="#metricsample">MetricSample</a>): <span class="vael-tok-kw">void</span>;
  snapshot(): <a class="vael-type-link" href="#metricssnapshot">MetricsSnapshot</a>;
  flush(): <span class="vael-tok-kw">void</span>;
  shutdown(): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopMeterProvider, setMeterProvider } from "vael:metrics";

setMeterProvider(new NoopMeterProvider());
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### NoopMeterProvider.onRecord

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>onRecord(sample: <a class="vael-type-link" href="#metricsample">MetricSample</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sample</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#metricsample">MetricSample</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopMeterProvider, setMeterProvider, createMeter } from "vael:metrics";

setMeterProvider(new NoopMeterProvider());
createMeter("app").counter("dropped_total").add(1);
```

#### NoopMeterProvider.snapshot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>snapshot(): <a class="vael-type-link" href="#metricssnapshot">MetricsSnapshot</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#metricssnapshot">MetricsSnapshot</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopMeterProvider } from "vael:metrics";

const snap = new NoopMeterProvider().snapshot();
console.log(snap.instruments.length);
```

#### NoopMeterProvider.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopMeterProvider } from "vael:metrics";

new NoopMeterProvider().flush();
```

#### NoopMeterProvider.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NoopMeterProvider } from "vael:metrics";

new NoopMeterProvider().shutdown();
```

## Interfaces

### InstrumentOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> InstrumentOptions {
  description?: <span class="vael-tok-kw">string</span>;
  unit?: <span class="vael-tok-kw">string</span>;
  buckets?: <span class="vael-tok-kw">number</span>[];
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>description</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>unit</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>buckets</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### Instrument

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Instrument {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> meter: <span class="vael-tok-kw">string</span>;
  add(value: <span class="vael-tok-kw">number</span>, attrs?: <a class="vael-type-link" href="#metriclabels">MetricLabels</a>): <span class="vael-tok-kw">unknown</span>;
  record(value: <span class="vael-tok-kw">number</span>, attrs?: <a class="vael-type-link" href="#metriclabels">MetricLabels</a>): <span class="vael-tok-kw">unknown</span>;
  observe(value: <span class="vael-tok-kw">number</span>, attrs?: <a class="vael-type-link" href="#metriclabels">MetricLabels</a>): <span class="vael-tok-kw">unknown</span>;
  bind(attrs?: <a class="vael-type-link" href="#metriclabels">MetricLabels</a>): {
      add(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
      record(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
      observe(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
    };
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>meter</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Instrument.add

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>add(value: <span class="vael-tok-kw">number</span>, attrs?: <a class="vael-type-link" href="#metriclabels">MetricLabels</a>): <span class="vael-tok-kw">unknown</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>attrs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#metriclabels">MetricLabels</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createMeter } from "vael:metrics";

const hits = createMeter("cache").counter("cache_hits_total");
hits.add(1, { tier: "l1" });
```

#### Instrument.record

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>record(value: <span class="vael-tok-kw">number</span>, attrs?: <a class="vael-type-link" href="#metriclabels">MetricLabels</a>): <span class="vael-tok-kw">unknown</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>attrs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#metriclabels">MetricLabels</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createMeter } from "vael:metrics";

const latency = createMeter("http").histogram("http_duration_seconds");
latency.record(0.015, { route: "/health" });
```

#### Instrument.observe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>observe(value: <span class="vael-tok-kw">number</span>, attrs?: <a class="vael-type-link" href="#metriclabels">MetricLabels</a>): <span class="vael-tok-kw">unknown</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>attrs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#metriclabels">MetricLabels</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createMeter } from "vael:metrics";

const depth = createMeter("queue").gauge("queue_depth");
depth.observe(12, { queue: "jobs" });
```

#### Instrument.bind

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>bind(attrs?: <a class="vael-type-link" href="#metriclabels">MetricLabels</a>): {
  add(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  record(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  observe(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
};</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>attrs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#metriclabels">MetricLabels</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{
      add(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
      record(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
      observe(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
    }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createMeter } from "vael:metrics";

const counter = createMeter("http").counter("http_requests_total");
const ok = counter.bind({ status: "200" });
ok.add(1);
```

### ObservableObserver

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ObservableObserver {
  record(value: <span class="vael-tok-kw">number</span>, attrs?: <a class="vael-type-link" href="#metriclabels">MetricLabels</a>): <span class="vael-tok-kw">void</span>;
  observe(value: <span class="vael-tok-kw">number</span>, attrs?: <a class="vael-type-link" href="#metriclabels">MetricLabels</a>): <span class="vael-tok-kw">void</span>;
  add(value: <span class="vael-tok-kw">number</span>, attrs?: <a class="vael-type-link" href="#metriclabels">MetricLabels</a>): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Methods</div>

#### ObservableObserver.record

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>record(value: <span class="vael-tok-kw">number</span>, attrs?: <a class="vael-type-link" href="#metriclabels">MetricLabels</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>attrs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#metriclabels">MetricLabels</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createMeter } from "vael:metrics";

createMeter("sys").observableGauge("open_handles", (obs) => {
  obs.record(7, { kind: "socket" });
});
```

#### ObservableObserver.observe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>observe(value: <span class="vael-tok-kw">number</span>, attrs?: <a class="vael-type-link" href="#metriclabels">MetricLabels</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>attrs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#metriclabels">MetricLabels</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createMeter } from "vael:metrics";

createMeter("sys").observableGauge("pool_idle", (obs) => {
  obs.observe(4, { pool: "primary" });
});
```

#### ObservableObserver.add

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>add(value: <span class="vael-tok-kw">number</span>, attrs?: <a class="vael-type-link" href="#metriclabels">MetricLabels</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>attrs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#metriclabels">MetricLabels</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createMeter } from "vael:metrics";

createMeter("sys").observableGauge("workers_active", (obs) => {
  obs.add(2, { role: "io" });
});
```

### Meter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Meter {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  counter(name: <span class="vael-tok-kw">string</span>, opts?: <a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a>): <a class="vael-type-link" href="#instrument">Instrument</a>;
  upDownCounter(name: <span class="vael-tok-kw">string</span>, opts?: <a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a>): <a class="vael-type-link" href="#instrument">Instrument</a>;
  gauge(name: <span class="vael-tok-kw">string</span>, opts?: <a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a>): <a class="vael-type-link" href="#instrument">Instrument</a>;
  histogram(name: <span class="vael-tok-kw">string</span>, opts?: <a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a>): <a class="vael-type-link" href="#instrument">Instrument</a>;
  observableGauge(
      name: <span class="vael-tok-kw">string</span>,
      callback: (observer: <a class="vael-type-link" href="#observableobserver">ObservableObserver</a>) =&gt; <span class="vael-tok-kw">void</span>,
      opts?: <a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a>,
    ): <a class="vael-type-link" href="#instrument">Instrument</a>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Meter.counter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>counter(name: <span class="vael-tok-kw">string</span>, opts?: <a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a>): <a class="vael-type-link" href="#instrument">Instrument</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#instrument">Instrument</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createMeter } from "vael:metrics";

const requests = createMeter("api").counter("api_requests_total");
requests.add(1, { method: "POST" });
```

#### Meter.upDownCounter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>upDownCounter(name: <span class="vael-tok-kw">string</span>, opts?: <a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a>): <a class="vael-type-link" href="#instrument">Instrument</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#instrument">Instrument</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createMeter } from "vael:metrics";

const inflight = createMeter("api").upDownCounter("api_inflight");
inflight.add(1);
inflight.add(-1);
```

#### Meter.gauge

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>gauge(name: <span class="vael-tok-kw">string</span>, opts?: <a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a>): <a class="vael-type-link" href="#instrument">Instrument</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#instrument">Instrument</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createMeter } from "vael:metrics";

const temp = createMeter("sensor").gauge("cpu_temp_celsius");
temp.record(54.2);
```

#### Meter.histogram

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>histogram(name: <span class="vael-tok-kw">string</span>, opts?: <a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a>): <a class="vael-type-link" href="#instrument">Instrument</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#instrument">Instrument</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createMeter } from "vael:metrics";

const dur = createMeter("db").histogram("db_query_seconds", { buckets: [0.01, 0.1, 1] });
dur.record(0.032, { op: "select" });
```

#### Meter.observableGauge

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>observableGauge(
  name: <span class="vael-tok-kw">string</span>,
  callback: (observer: <a class="vael-type-link" href="#observableobserver">ObservableObserver</a>) =&gt; <span class="vael-tok-kw">void</span>,
  opts?: <a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a>,
): <a class="vael-type-link" href="#instrument">Instrument</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(observer: <a class="vael-type-link" href="#observableobserver">ObservableObserver</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#instrumentoptions">InstrumentOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#instrument">Instrument</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createMeter } from "vael:metrics";

createMeter("runtime").observableGauge("queue_size", (obs) => {
  obs.observe(3);
});
```

### MetricSample

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MetricSample {
  meter: <span class="vael-tok-kw">string</span>;
  name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>;
  labels: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
  value: <span class="vael-tok-kw">number</span>;
  timestamp: <span class="vael-tok-kw">string</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>meter</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>type</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>labels</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>value</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>timestamp</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### MeterProviderLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MeterProviderLike {
  name?: <span class="vael-tok-kw">string</span>;
  onRecord?(sample: <a class="vael-type-link" href="#metricsample">MetricSample</a>): <span class="vael-tok-kw">void</span>;
  snapshot?(): <span class="vael-tok-kw">unknown</span>;
  flush?(): <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  shutdown?(): <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Community meter provider contract: any such plain object composes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### MeterProviderLike.onRecord

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>onRecord?(sample: <a class="vael-type-link" href="#metricsample">MetricSample</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sample</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#metricsample">MetricSample</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { defineMeterProvider, type MetricSample } from "vael:metrics";

const provider = defineMeterProvider({
  onRecord(sample: MetricSample) {
    console.log(sample.name, sample.value);
  },
});
```

#### MeterProviderLike.snapshot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>snapshot?(): <span class="vael-tok-kw">unknown</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getMeterProvider } from "vael:metrics";

const snap = getMeterProvider().snapshot?.();
```

#### MeterProviderLike.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush?(): <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getMeterProvider } from "vael:metrics";

await getMeterProvider().flush?.();
```

#### MeterProviderLike.shutdown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>shutdown?(): <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getMeterProvider } from "vael:metrics";

await getMeterProvider().shutdown?.();
```

### MetricSeriesSnapshot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MetricSeriesSnapshot {
  labels: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
  value?: <span class="vael-tok-kw">number</span>;
  count?: <span class="vael-tok-kw">number</span>;
  sum?: <span class="vael-tok-kw">number</span>;
  min?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  max?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  buckets?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;{ bound: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>; count: <span class="vael-tok-kw">number</span> }&gt;;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>labels</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>count</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>sum</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>min</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>max</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>buckets</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;{ bound: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>; count: <span class="vael-tok-kw">number</span> }&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### MetricInstrumentSnapshot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MetricInstrumentSnapshot {
  meter: <span class="vael-tok-kw">string</span>;
  name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>;
  description: <span class="vael-tok-kw">string</span>;
  unit: <span class="vael-tok-kw">string</span>;
  series: <a class="vael-type-link" href="#metricseriessnapshot">MetricSeriesSnapshot</a>[];
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>meter</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>type</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>description</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>unit</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>series</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#metricseriessnapshot">MetricSeriesSnapshot</a>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### MetricsSnapshot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MetricsSnapshot {
  timestamp: <span class="vael-tok-kw">string</span>;
  instruments: <a class="vael-type-link" href="#metricinstrumentsnapshot">MetricInstrumentSnapshot</a>[];
  overflow: { cardinality: <span class="vael-tok-kw">number</span>; instruments: <span class="vael-tok-kw">number</span> };
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timestamp</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>instruments</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#metricinstrumentsnapshot">MetricInstrumentSnapshot</a>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>overflow</code> </td><td><code class="vael-type-inline">{ cardinality: <span class="vael-tok-kw">number</span>; instruments: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### SetProviderOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SetProviderOptions {
  lock?: <span class="vael-tok-kw">boolean</span>;
  veto?: (next: <a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a>, current: <a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a>) =&gt; <span class="vael-tok-kw">boolean</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>lock</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Lock the meter provider so subsequent <code>setMeterProvider</code> calls throw <code>TelemetryError</code> (<code>VAEL_TELEMETRY_PROVIDER_LOCKED</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>veto</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(next: <a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a>, current: <a class="vael-type-link" href="#meterproviderlike">MeterProviderLike</a>) =&gt; <span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

## Type Aliases

### MetricLabels

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> MetricLabels = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span>&gt;;</code></pre>
