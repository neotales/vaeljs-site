---
title: "vael:log/json"
description: "JSON Lines (`vael:log/json`) log provider: compact single-line NDJSON by default, optional pretty-printed records, destination/minLevel/f..."
---

JSON Lines (`vael:log/json`) log provider: compact single-line NDJSON
by default, optional pretty-printed records, destination/minLevel/filter/
redaction/baggage parity with `vael:log`. Available on V8, Lite, and
`wasm32` (gated by the `vael-log` feature).

Compact NDJSON line:

```json
{"timestamp":"2026-01-01T00:00:00.000Z","level":"info","target":"svc","logger":"svc","message":"ready","fields":{"port":8080}}
```

Pretty (`pretty: true`, or `formatJson(record, { pretty: true })`):

```json
{
  "timestamp": "2026-01-01T00:00:00.000Z",
  "level": "info",
  "target": "svc",
  "logger": "svc",
  "message": "ready",
  "fields": {
    "port": 8080
  }
}
```

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:log/json"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-log</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">JSON formatting works on <code>vjs</code>, <code>vjs-lite</code>, and <code>wasm32</code>.</div>
</div>

## Example

```ts
import { createJsonLogger, formatJson, formatNdjson } from "vael:log/json";

const log = createJsonLogger({ name: "svc", destination: (line) => console.log(line) });
log.info("this kid's shirt is ", { shirt: "blue" }, " and his ", { "shoe color": "green" });
log.info("User {userId} signed in", { userId: 42 });
console.log(formatJson({ timestamp: new Date().toISOString(), level: "info", target: "svc", logger: "svc", message: "ready", fields: {} }));
console.log(formatNdjson({ timestamp: new Date().toISOString(), level: "info", target: "svc", logger: "svc", message: "ready", fields: {} }));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#createjsonlogger"><div class="vael-api-toc-name"><code>createJsonLogger</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Create a logger writing through a <code>JsonProvider</code>. Extra logger options (<code>name</code>/<code>target</code>, <code>bindings</code>, <code>level</code>/<code>minLevel</code>, <code>filter</code>...</div></a>
<a class="vael-api-toc-item" href="#formatjson"><div class="vael-api-toc-name"><code>formatJson</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Format a record as JSON. Compact single-line by default; <code>pretty: true</code> indents with two spaces. No trailing newline (see <code>formatNdjson</code>).</div></a>
<a class="vael-api-toc-item" href="#formatndjson"><div class="vael-api-toc-name"><code>formatNdjson</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Format a record as one NDJSON line (compact JSON plus <code>\n</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#jsonprovider"><div class="vael-api-toc-name"><code>JsonProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#logrecord"><div class="vael-api-toc-name"><code>LogRecord</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A structured log record (structurally the <code>vael:log</code> <code>LogRecord</code>).</div></a>
<a class="vael-api-toc-item" href="#jsonprovideroptions"><div class="vael-api-toc-name"><code>JsonProviderOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>JsonProvider</code> and <code>createJsonLogger</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#logfilter"><div class="vael-api-toc-name"><code>LogFilter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A level/category filter specification (see <code>vael:log</code> <code>LogFilter</code>): directive string, level map, predicate, or parsed filter instance.</div></a>
</div></div>
</div>

## Functions

### createJsonLogger

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createJsonLogger(opts?: <a class="vael-type-link" href="#jsonprovideroptions">JsonProviderOptions</a>): import(<span class="vael-tok-str">&quot;vael:log&quot;</span>).Logger;</code></pre>

Create a logger writing through a `JsonProvider`. Extra logger options
(`name`/`target`, `bindings`, `level`/`minLevel`, `filter`,
`includeBaggage`) are honored alongside provider options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#jsonprovideroptions">JsonProviderOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:log&quot;</span>).Logger</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createJsonLogger } from "vael:log/json";

const log = createJsonLogger({ name: "svc", minLevel: "info", filter: "info,auth=debug" });
log.debug("hidden unless auth");
```

### formatJson

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> formatJson(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>, opts?: { pretty?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">string</span>;</code></pre>

Format a record as JSON. Compact single-line by default; `pretty: true`
indents with two spaces. No trailing newline (see `formatNdjson`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logrecord">LogRecord</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ pretty?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { formatJson } from "vael:log/json";

const line = formatJson(
  { timestamp: new Date().toISOString(), level: "info", target: "svc", logger: "svc", message: "ready", fields: {} },
  { pretty: true },
);
console.log(line);
```

### formatNdjson

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> formatNdjson(record: <a class="vael-type-link" href="#logrecord">LogRecord</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Format a record as one NDJSON line (compact JSON plus `\n`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>record</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logrecord">LogRecord</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { formatNdjson } from "vael:log/json";

const line = formatNdjson({
  timestamp: new Date().toISOString(),
  level: "warn",
  target: "svc",
  logger: "svc",
  message: "careful",
  fields: { attempts: 2 },
});
console.log(line);
```

## Classes

### JsonProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> JsonProvider {
  <span class="vael-tok-kw">constructor</span>(opts?: <a class="vael-type-link" href="#jsonprovideroptions">JsonProviderOptions</a>);
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  minLevel: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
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
import { JsonProvider } from "vael:log/json";

const provider = new JsonProvider({ pretty: true, destination: (line) => console.log(line) });
provider.flushSync();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>minLevel</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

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
  target: "svc",
  logger: "svc",
  message: "ready",
  fields: { port: 8080 },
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

A structured log record (structurally the `vael:log` `LogRecord`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timestamp</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>target</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>logger</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>message</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>fields</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>trace_id</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>span_id</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>trace_flags</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>baggage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>template</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### JsonProviderOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> JsonProviderOptions {
  destination?: <span class="vael-tok-str">&quot;stderr&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | <span class="vael-tok-str">&quot;split&quot;</span> | ((line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>)
      | { write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span> };
  level?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  minLevel?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>;
  filter?: <a class="vael-type-link" href="#logfilter">LogFilter</a>;
  redactor?: { redact(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> };
  secrets?: <span class="vael-tok-kw">string</span>[];
  includeBaggage?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[];
  pretty?: <span class="vael-tok-kw">boolean</span>;
  name?: <span class="vael-tok-kw">string</span>;
  target?: <span class="vael-tok-kw">string</span>;
  bindings?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, () =&gt; <span class="vael-tok-kw">unknown</span>&gt;;
}</code></pre>

Options accepted by `JsonProvider` and `createJsonLogger`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>destination</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;stderr&quot;</span> | <span class="vael-tok-str">&quot;stdout&quot;</span> | <span class="vael-tok-str">&quot;split&quot;</span> | ((line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>)
      | { write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span> }</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>minLevel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>filter</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#logfilter">LogFilter</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>redactor</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ redact(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secrets</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeBaggage</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>pretty</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>target</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>bindings</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, () =&gt; <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

## Type Aliases

### LogFilter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> LogFilter =
  | <span class="vael-tok-kw">string</span>
  | { <span class="vael-tok-kw">default</span>?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>; [category: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span> }
  | ((target: <span class="vael-tok-kw">string</span>, level: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">boolean</span>)
  | { test(target: <span class="vael-tok-kw">string</span>, level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>; enabled(target: <span class="vael-tok-kw">string</span>, level: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span> };</code></pre>

A level/category filter specification (see `vael:log` `LogFilter`):
directive string, level map, predicate, or parsed filter instance.
