---
title: "node:perf_hooks"
description: "Node-compatible high-resolution timing and performance measurement utilities (`node:perf_hooks`)."
---

Node-compatible high-resolution timing and performance measurement utilities
(`node:perf_hooks`).

Available in `vjs` (`vjs-lite` omits `monitorEventLoopDelay`). Enabled by
default unless `--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:perf_hooks"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note"><code>monitorEventLoopDelay</code> is V8-only (<code>vjs</code>). <code>performance</code>, <code>PerformanceEntry</code>, <code>PerformanceMark</code>, <code>PerformanceMeasure</code>, <code>PerformanceObserver</code>, and <code>constants</code> run on both <code>vjs</code> and <code>vjs-lite</code>.</div>
</div>

## Example

```ts
import { performance, PerformanceObserver } from "node:perf_hooks";

const obs = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log(entry.name, entry.duration);
  }
});
obs.observe({ entryTypes: ["measure"] });
performance.mark("start");
performance.mark("end");
performance.measure("work", "start", "end");
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#monitoreventloopdelay"><div class="vael-api-toc-name"><code>monitorEventLoopDelay</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create an event-loop delay histogram monitor (<code>vjs</code> only).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#performanceentry"><div class="vael-api-toc-name"><code>PerformanceEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Base performance timeline entry record.</div></a>
<a class="vael-api-toc-item" href="#performancemark"><div class="vael-api-toc-name"><code>PerformanceMark</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Performance timeline mark created by <code>performance.mark()</code>.</div></a>
<a class="vael-api-toc-item" href="#performancemeasure"><div class="vael-api-toc-name"><code>PerformanceMeasure</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Performance timeline duration measurement created by <code>performance.measure()</code>.</div></a>
<a class="vael-api-toc-item" href="#performanceobserver"><div class="vael-api-toc-name"><code>PerformanceObserver</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Observer receiving notifications as new <code>PerformanceEntry</code> records are added to the timeline.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (8)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#performancemarkoptions"><div class="vael-api-toc-name"><code>PerformanceMarkOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>performance.mark()</code> and <code>new PerformanceMark()</code>.</div></a>
<a class="vael-api-toc-item" href="#performancemeasureoptions"><div class="vael-api-toc-name"><code>PerformanceMeasureOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>performance.measure()</code>.</div></a>
<a class="vael-api-toc-item" href="#performanceobserverentrylist"><div class="vael-api-toc-name"><code>PerformanceObserverEntryList</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">List of <code>PerformanceEntry</code> records delivered to a <code>PerformanceObserver</code> callback.</div></a>
<a class="vael-api-toc-item" href="#performanceobserverobserveoptions"><div class="vael-api-toc-name"><code>PerformanceObserverObserveOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Subscription options accepted by <code>PerformanceObserver.observe()</code>.</div></a>
<a class="vael-api-toc-item" href="#performanceconstants"><div class="vael-api-toc-name"><code>PerformanceConstants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Numeric constants exposed on <code>perf_hooks.constants</code>.</div></a>
<a class="vael-api-toc-item" href="#performance"><div class="vael-api-toc-name"><code>Performance</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Performance measurement interface exposed as <code>perf_hooks.performance</code>.</div></a>
<a class="vael-api-toc-item" href="#eventloopdelaymonitoroptions"><div class="vael-api-toc-name"><code>EventLoopDelayMonitorOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>monitorEventLoopDelay()</code>.</div></a>
<a class="vael-api-toc-item" href="#intervalhistogram"><div class="vael-api-toc-name"><code>IntervalHistogram</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Histogram recording event-loop scheduling delay samples in nanoseconds.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#performanceobservercallback"><div class="vael-api-toc-name"><code>PerformanceObserverCallback</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Callback invoked by a <code>PerformanceObserver</code> when new entries are recorded.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#constants-1"><div class="vael-api-toc-name"><code>constants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Performance GC and entry-type constants.</div></a>
<a class="vael-api-toc-item" href="#performance-1"><div class="vael-api-toc-name"><code>performance</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">High-resolution performance measurement API.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:perf_hooks</code> API.</div></a>
</div></div>
</div>

## Functions

### monitorEventLoopDelay

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> monitorEventLoopDelay(options?: <a class="vael-type-link" href="#eventloopdelaymonitoroptions">EventLoopDelayMonitorOptions</a>): <a class="vael-type-link" href="#intervalhistogram">IntervalHistogram</a>;</code></pre>

Create an event-loop delay histogram monitor (`vjs` only).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventloopdelaymonitoroptions">EventLoopDelayMonitorOptions</a></code></td><td>Optional sampling resolution configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#intervalhistogram">IntervalHistogram</a></code> — An <code>IntervalHistogram</code> monitor (call <code>.enable()</code> to begin sampling).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { monitorEventLoopDelay } from "node:perf_hooks";

const h = monitorEventLoopDelay({ resolution: 10 });
h.enable();
console.log(h.mean, h.max);
h.disable();
```

## Classes

### PerformanceEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> PerformanceEntry {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> entryType: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> startTime: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> duration: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> detail?: <span class="vael-tok-kw">unknown</span>;
  toJSON(): {
      name: <span class="vael-tok-kw">string</span>;
      entryType: <span class="vael-tok-kw">string</span>;
      startTime: <span class="vael-tok-kw">number</span>;
      duration: <span class="vael-tok-kw">number</span>;
      detail?: <span class="vael-tok-kw">unknown</span>;
    };
}</code></pre>

Base performance timeline entry record.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Entry name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>entryType</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Entry category (for example <code>&quot;mark&quot;</code> or <code>&quot;measure&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>startTime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>High-resolution start time in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>duration</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Elapsed duration in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>detail</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional user-supplied detail payload.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### PerformanceEntry.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>toJSON(): {
  name: <span class="vael-tok-kw">string</span>;
  entryType: <span class="vael-tok-kw">string</span>;
  startTime: <span class="vael-tok-kw">number</span>;
  duration: <span class="vael-tok-kw">number</span>;
  detail?: <span class="vael-tok-kw">unknown</span>;
};</code></pre>

Return a plain JSON-serializable representation of this entry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{
      name: <span class="vael-tok-kw">string</span>;
      entryType: <span class="vael-tok-kw">string</span>;
      startTime: <span class="vael-tok-kw">number</span>;
      duration: <span class="vael-tok-kw">number</span>;
      detail?: <span class="vael-tok-kw">unknown</span>;
    }</code> — Entry summary object.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { performance } from "node:perf_hooks";

const mark = performance.mark("checkpoint");
console.log(JSON.stringify(mark.toJSON()));
```

### PerformanceMark

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> PerformanceMark <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a> {
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> entryType: <span class="vael-tok-str">&quot;mark&quot;</span>;
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> duration: <span class="vael-tok-num">0</span>;
  <span class="vael-tok-kw">constructor</span>(name: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#performancemarkoptions">PerformanceMarkOptions</a>);
}</code></pre>

Performance timeline mark created by `performance.mark()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(name: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#performancemarkoptions">PerformanceMarkOptions</a>);</code></pre>

Construct a `PerformanceMark`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Mark identifier.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#performancemarkoptions">PerformanceMarkOptions</a></code></td><td>Optional mark timestamp and detail payload.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PerformanceMark } from "node:perf_hooks";

const mark = new PerformanceMark("task:start", { detail: { step: 1 } });
console.log(mark.name, mark.entryType, mark.detail);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>entryType</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;mark&quot;</span></code></td><td>Always <code>&quot;mark&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>duration</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">0</span></code></td><td>Always <code>0</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### PerformanceMeasure

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> PerformanceMeasure <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a> {
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> entryType: <span class="vael-tok-str">&quot;measure&quot;</span>;
}</code></pre>

Performance timeline duration measurement created by `performance.measure()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>entryType</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;measure&quot;</span></code></td><td>Always <code>&quot;measure&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### PerformanceObserver

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> PerformanceObserver {
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> supportedEntryTypes: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">constructor</span>(callback: <a class="vael-type-link" href="#performanceobservercallback">PerformanceObserverCallback</a>);
  observe(options: <a class="vael-type-link" href="#performanceobserverobserveoptions">PerformanceObserverObserveOptions</a>): <span class="vael-tok-kw">void</span>;
  disconnect(): <span class="vael-tok-kw">void</span>;
  takeRecords(): <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[];
}</code></pre>

Observer receiving notifications as new `PerformanceEntry` records are
added to the timeline.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(callback: <a class="vael-type-link" href="#performanceobservercallback">PerformanceObserverCallback</a>);</code></pre>

Construct a `PerformanceObserver`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#performanceobservercallback">PerformanceObserverCallback</a></code></td><td>Callback invoked with matching performance entries.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PerformanceObserver } from "node:perf_hooks";

const observer = new PerformanceObserver((list) => {
  console.log(list.getEntries().length);
});
observer.observe({ entryTypes: ["measure"] });
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>supportedEntryTypes</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>List of entry types supported by this runtime.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### PerformanceObserver.observe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>observe(options: <a class="vael-type-link" href="#performanceobserverobserveoptions">PerformanceObserverObserveOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Begin observing entries matching `options`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#performanceobserverobserveoptions">PerformanceObserverObserveOptions</a></code></td><td>Entry type filter and buffering configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PerformanceObserver, performance } from "node:perf_hooks";

const observer = new PerformanceObserver((list) => {
  console.log(list.getEntries().map((e) => e.name));
});
observer.observe({ type: "mark", buffered: true });
performance.mark("ready");
```

#### PerformanceObserver.disconnect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>disconnect(): <span class="vael-tok-kw">void</span>;</code></pre>

Stop receiving performance entry notifications.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PerformanceObserver } from "node:perf_hooks";

const observer = new PerformanceObserver(() => {});
observer.observe({ entryTypes: ["mark"] });
observer.disconnect();
```

#### PerformanceObserver.takeRecords

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>takeRecords(): <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[];</code></pre>

Drain and return any queued entries not yet delivered to the callback.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[]</code> — Array of buffered <code>PerformanceEntry</code> items.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PerformanceObserver, performance } from "node:perf_hooks";

const observer = new PerformanceObserver(() => {});
observer.observe({ entryTypes: ["mark"] });
performance.mark("queued");
const pending = observer.takeRecords();
console.log(pending.length);
```

## Interfaces

### PerformanceMarkOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PerformanceMarkOptions {
  detail?: <span class="vael-tok-kw">unknown</span>;
  startTime?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `performance.mark()` and `new PerformanceMark()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>detail</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Arbitrary metadata attached to the mark entry.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>startTime</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Custom high-resolution timestamp in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### PerformanceMeasureOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PerformanceMeasureOptions {
  detail?: <span class="vael-tok-kw">unknown</span>;
  duration?: <span class="vael-tok-kw">number</span>;
  end?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>;
  start?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>;
}</code></pre>

Options accepted by `performance.measure()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>detail</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Arbitrary metadata attached to the measure entry.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>duration</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Explicit duration in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span></code></td><td>End timestamp or mark name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span></code></td><td>Start timestamp or mark name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### PerformanceObserverEntryList

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PerformanceObserverEntryList {
  getEntries(): <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[];
  getEntriesByName(name: <span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[];
  getEntriesByType(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[];
}</code></pre>

List of `PerformanceEntry` records delivered to a `PerformanceObserver` callback.

<div class="vael-api-sublabel">Methods</div>

#### PerformanceObserverEntryList.getEntries

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getEntries(): <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[];</code></pre>

Return all observed entries in chronological order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PerformanceObserver } from "node:perf_hooks";

const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log(entry.name, entry.duration);
  }
});
observer.observe({ entryTypes: ["mark"] });
```

#### PerformanceObserverEntryList.getEntriesByName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getEntriesByName(name: <span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[];</code></pre>

Return observed entries matching `name` and optional `type`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PerformanceObserver } from "node:perf_hooks";

const observer = new PerformanceObserver((list) => {
  const matches = list.getEntriesByName("init", "mark");
  console.log(matches.length);
});
observer.observe({ entryTypes: ["mark"] });
```

#### PerformanceObserverEntryList.getEntriesByType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getEntriesByType(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[];</code></pre>

Return observed entries matching `type`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PerformanceObserver } from "node:perf_hooks";

const observer = new PerformanceObserver((list) => {
  const measures = list.getEntriesByType("measure");
  console.log(measures.length);
});
observer.observe({ entryTypes: ["measure"] });
```

### PerformanceObserverObserveOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PerformanceObserverObserveOptions {
  entryTypes?: <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>;
  buffered?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Subscription options accepted by `PerformanceObserver.observe()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>entryTypes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Array of entry types to observe.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Single entry type to observe.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>buffered</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Deliver previously buffered entries immediately when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### PerformanceConstants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PerformanceConstants {
  <span class="vael-tok-kw">readonly</span> NODE_PERFORMANCE_GC_MAJOR: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> NODE_PERFORMANCE_GC_MINOR: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> NODE_PERFORMANCE_GC_INCREMENTAL: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> NODE_PERFORMANCE_GC_WEAKCB: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> NODE_PERFORMANCE_GC_FLAGS_NO: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> NODE_PERFORMANCE_GC_FLAGS_CONSTRUCT_RETAINED: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> NODE_PERFORMANCE_GC_FLAGS_FORCED: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> NODE_PERFORMANCE_GC_FLAGS_SYNCHRONOUS_PHANTOM_PROCESSING: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> NODE_PERFORMANCE_GC_FLAGS_ALL_AVAILABLE_GARBAGE: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> NODE_PERFORMANCE_GC_FLAGS_ALL_EXTERNAL_MEMORY: <span class="vael-tok-kw">number</span>;
}</code></pre>

Numeric constants exposed on `perf_hooks.constants`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>NODE_PERFORMANCE_GC_MAJOR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Major GC kind constant.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>NODE_PERFORMANCE_GC_MINOR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minor (scavenge) GC kind constant.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>NODE_PERFORMANCE_GC_INCREMENTAL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Incremental GC kind constant.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>NODE_PERFORMANCE_GC_WEAKCB</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Weak-callback GC kind constant.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>NODE_PERFORMANCE_GC_FLAGS_NO</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>No GC flags constant.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>NODE_PERFORMANCE_GC_FLAGS_CONSTRUCT_RETAINED</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Retained-memory construct GC flag.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>NODE_PERFORMANCE_GC_FLAGS_FORCED</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Forced GC flag.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>NODE_PERFORMANCE_GC_FLAGS_SYNCHRONOUS_PHANTOM_PROCESSING</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Synchronous phantom processing GC flag.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>NODE_PERFORMANCE_GC_FLAGS_ALL_AVAILABLE_GARBAGE</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>All-available-garbage GC flag.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>NODE_PERFORMANCE_GC_FLAGS_ALL_EXTERNAL_MEMORY</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>All-external-memory GC flag.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### Performance

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Performance {
  <span class="vael-tok-kw">readonly</span> timeOrigin: <span class="vael-tok-kw">number</span>;
  now(): <span class="vael-tok-kw">number</span>;
  mark(name: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#performancemarkoptions">PerformanceMarkOptions</a>): <a class="vael-type-link" href="#performancemark">PerformanceMark</a>;
  measure(
      name: <span class="vael-tok-kw">string</span>,
      startOrMeasureOptions?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#performancemeasureoptions">PerformanceMeasureOptions</a>,
      endMark?: <span class="vael-tok-kw">string</span>,
    ): <a class="vael-type-link" href="#performancemeasure">PerformanceMeasure</a>;
  clearMarks(name?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  clearMeasures(name?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  getEntries(): <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[];
  getEntriesByName(name: <span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[];
  getEntriesByType(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[];
  toJSON(): { timeOrigin: <span class="vael-tok-kw">number</span> };
}</code></pre>

Performance measurement interface exposed as `perf_hooks.performance`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timeOrigin</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>High-resolution Unix epoch origin timestamp in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Performance.now

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>now(): <span class="vael-tok-kw">number</span>;</code></pre>

Return current high-resolution monotonic timestamp in milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { performance } from "node:perf_hooks";

const t0 = performance.now();
const t1 = performance.now();
console.log(t1 - t0);
```

#### Performance.mark

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>mark(name: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#performancemarkoptions">PerformanceMarkOptions</a>): <a class="vael-type-link" href="#performancemark">PerformanceMark</a>;</code></pre>

Record a named timestamp mark in the performance timeline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#performancemarkoptions">PerformanceMarkOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performancemark">PerformanceMark</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { performance } from "node:perf_hooks";

const mark = performance.mark("db:start", { detail: { query: "SELECT 1" } });
console.log(mark.startTime);
```

#### Performance.measure

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>measure(
  name: <span class="vael-tok-kw">string</span>,
  startOrMeasureOptions?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#performancemeasureoptions">PerformanceMeasureOptions</a>,
  endMark?: <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link" href="#performancemeasure">PerformanceMeasure</a>;</code></pre>

Record a duration measurement between marks or timestamps.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>startOrMeasureOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#performancemeasureoptions">PerformanceMeasureOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>endMark</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performancemeasure">PerformanceMeasure</a></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { performance } from "node:perf_hooks";

performance.mark("a");
performance.mark("b");
const entry = performance.measure("a-to-b", "a", "b");
console.log(entry.duration);
```

```ts
import { performance } from "node:perf_hooks";

const start = performance.now();
const entry = performance.measure("explicit", { start, duration: 12.5 });
console.log(entry.duration); // 12.5
```

#### Performance.clearMarks

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>clearMarks(name?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove named mark(s) or all marks from the timeline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { performance } from "node:perf_hooks";

performance.mark("temp");
performance.clearMarks("temp");
```

#### Performance.clearMeasures

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>clearMeasures(name?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove named measure(s) or all measures from the timeline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { performance } from "node:perf_hooks";

performance.measure("op");
performance.clearMeasures("op");
```

#### Performance.getEntries

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getEntries(): <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[];</code></pre>

Return all recorded entries in chronological order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { performance } from "node:perf_hooks";

performance.mark("step-1");
console.log(performance.getEntries().length);
```

#### Performance.getEntriesByName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getEntriesByName(name: <span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[];</code></pre>

Return recorded entries matching `name` and optional `type`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { performance } from "node:perf_hooks";

performance.mark("render");
console.log(performance.getEntriesByName("render", "mark").length);
```

#### Performance.getEntriesByType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getEntriesByType(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[];</code></pre>

Return recorded entries matching `type`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { performance } from "node:perf_hooks";

performance.mark("boot");
console.log(performance.getEntriesByType("mark").length);
```

#### Performance.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>toJSON(): { timeOrigin: <span class="vael-tok-kw">number</span> };</code></pre>

Return a JSON representation containing `timeOrigin`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ timeOrigin: <span class="vael-tok-kw">number</span> }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { performance } from "node:perf_hooks";

console.log(performance.toJSON().timeOrigin);
```

### EventLoopDelayMonitorOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> EventLoopDelayMonitorOptions {
  resolution?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `monitorEventLoopDelay()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>resolution</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Sampling resolution in milliseconds (default <code>10</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### IntervalHistogram

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> IntervalHistogram {
  <span class="vael-tok-kw">readonly</span> min: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> max: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> mean: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> stddev: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> count: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> exceeds: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> percentiles: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" target="_blank" rel="noopener">Map</a>&lt;<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>&gt;;
  enable(): <span class="vael-tok-kw">boolean</span>;
  disable(): <span class="vael-tok-kw">boolean</span>;
  reset(): <span class="vael-tok-kw">void</span>;
  percentile(percentile: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
}</code></pre>

Histogram recording event-loop scheduling delay samples in nanoseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>min</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum observed delay in nanoseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>max</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum observed delay in nanoseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mean</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Arithmetic mean delay in nanoseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stddev</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Standard deviation of delay samples in nanoseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>count</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total number of recorded samples.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>exceeds</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of times the event-loop delay exceeded the histogram maximum.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>percentiles</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" target="_blank" rel="noopener">Map</a>&lt;<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>&gt;</code></td><td>Map of recorded percentile buckets to nanosecond values.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### IntervalHistogram.enable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>enable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Start collecting event-loop delay samples.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { monitorEventLoopDelay } from "node:perf_hooks";

const histogram = monitorEventLoopDelay({ resolution: 20 });
console.log(histogram.enable());
histogram.disable();
```

#### IntervalHistogram.disable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>disable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Stop collecting event-loop delay samples.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { monitorEventLoopDelay } from "node:perf_hooks";

const histogram = monitorEventLoopDelay();
histogram.enable();
console.log(histogram.disable());
```

#### IntervalHistogram.reset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>reset(): <span class="vael-tok-kw">void</span>;</code></pre>

Reset all collected histogram statistics.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { monitorEventLoopDelay } from "node:perf_hooks";

const histogram = monitorEventLoopDelay();
histogram.enable();
histogram.reset();
histogram.disable();
```

#### IntervalHistogram.percentile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>percentile(percentile: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Return the delay value at the given `percentile` (`0 < percentile <= 100`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>percentile</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { monitorEventLoopDelay } from "node:perf_hooks";

const histogram = monitorEventLoopDelay();
histogram.enable();
console.log(histogram.percentile(99));
histogram.disable();
```

## Type Aliases

### PerformanceObserverCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> PerformanceObserverCallback = (
  list: <a class="vael-type-link" href="#performanceobserverentrylist">PerformanceObserverEntryList</a>,
  observer: <a class="vael-type-link" href="#performanceobserver">PerformanceObserver</a>,
) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Callback invoked by a `PerformanceObserver` when new entries are recorded.

## Constants

### constants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> constants: <a class="vael-type-link" href="#performanceconstants">PerformanceConstants</a>;</code></pre>

Performance GC and entry-type constants.

### performance

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> performance: <a class="vael-type-link" href="#performance">Performance</a>;</code></pre>

High-resolution performance measurement API.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** `PerformanceEntry` constructor. @since 0.0.0-alpha.2 */</span>
  PerformanceEntry: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#performanceentry">PerformanceEntry</a>;
  <span class="vael-tok-cmt">/** `PerformanceMark` constructor. @since 0.0.0-alpha.2 */</span>
  PerformanceMark: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#performancemark">PerformanceMark</a>;
  <span class="vael-tok-cmt">/** `PerformanceMeasure` constructor. @since 0.0.0-alpha.2 */</span>
  PerformanceMeasure: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#performancemeasure">PerformanceMeasure</a>;
  <span class="vael-tok-cmt">/** `PerformanceObserver` constructor. @since 0.0.0-alpha.2 */</span>
  PerformanceObserver: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#performanceobserver">PerformanceObserver</a>;
  <span class="vael-tok-cmt">/** Performance constants. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> constants: <a class="vael-type-link" href="#performanceconstants">PerformanceConstants</a>;
  <span class="vael-tok-cmt">/** High-resolution performance timeline API. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> performance: <a class="vael-type-link" href="#performance">Performance</a>;
  <span class="vael-tok-cmt">/** Event-loop delay histogram monitor factory. @since 0.0.0-alpha.2 */</span>
  monitorEventLoopDelay: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#monitoreventloopdelay">monitorEventLoopDelay</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

<div class="vael-api-note"><strong>vjs-lite parity:</strong> <code>monitorEventLoopDelay</code> is available in <code>vjs</code> (V8) only and omitted from the default export in <code>vjs-lite</code>.</div>

Default export object providing the `node:perf_hooks` API.
