---
title: "node:sqlite"
description: "Synchronous SQLite on the V8 runtime with the `vael-db` feature. Extension loading is disabled. Close databases explicitly or use `using`..."
---

Synchronous SQLite on the V8 runtime with the `vael-db` feature.
Extension loading is disabled. Close databases explicitly or use `using`.
Only approved connection-local and read-only PRAGMAs are allowed.
SQL execution is bounded to approximately 10 million SQLite VM steps
per call; statements that return rows may step at most 100,000 rows.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:sqlite"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-db</code> + <code>node-compat</code> (enabled by default in <code>vjs</code>; absent in <code>vjs-lite</code>)</div>
  <div class="vael-api-note">Synchronous SQLite (<code>DatabaseSync</code>, <code>StatementSync</code>) on <code>vjs</code> with extension loading disabled, safe PRAGMA allowlists, and bounded statement/row slots; not available on <code>vjs-lite</code> or <code>wasm32</code>.</div>
</div>

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#backup"><div class="vael-api-toc-name"><code>backup</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Rejects with <code>ERR_NOT_IMPLEMENTED</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#databasesync"><div class="vael-api-toc-name"><code>DatabaseSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#statementsync"><div class="vael-api-toc-name"><code>StatementSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#databaseoptions"><div class="vael-api-toc-name"><code>DatabaseOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#column"><div class="vael-api-toc-name"><code>Column</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sqlinputvalue"><div class="vael-api-toc-name"><code>SQLInputValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sqloutputvalue"><div class="vael-api-toc-name"><code>SQLOutputValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#row"><div class="vael-api-toc-name"><code>Row</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#bindings"><div class="vael-api-toc-name"><code>Bindings</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#constants-1"><div class="vael-api-toc-name"><code>constants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Default export of <code>node:sqlite</code>.</div></a>
</div></div>
</div>

## Functions

### backup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> backup(source: <a class="vael-type-link" href="#databasesync">DatabaseSync</a>, path: <span class="vael-tok-kw">string</span>, options?: object): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">never</span>&gt;;</code></pre>

Rejects with `ERR_NOT_IMPLEMENTED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#databasesync">DatabaseSync</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">object</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">never</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { backup, DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
await backup(db, "backup.sqlite").catch((error) => console.log(String(error)));
```

## Classes

### DatabaseSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> DatabaseSync {
  <span class="vael-tok-kw">constructor</span>(location: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#databaseoptions">DatabaseOptions</a>);
  <span class="vael-tok-kw">readonly</span> isOpen: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> isTransaction: <span class="vael-tok-kw">boolean</span>;
  open(): <span class="vael-tok-kw">void</span>;
  close(): <span class="vael-tok-kw">void</span>;
  exec(sql: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  prepare(sql: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#statementsync">StatementSync</a>;
  location(dbName?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">function</span>(name: <span class="vael-tok-kw">string</span>, fn: (...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>): <span class="vael-tok-kw">never</span>;
  <span class="vael-tok-kw">function</span>(name: <span class="vael-tok-kw">string</span>, options: object, fn: (...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>): <span class="vael-tok-kw">never</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(location: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#databaseoptions">DatabaseOptions</a>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>location</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#databaseoptions">DatabaseOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>isOpen</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>isTransaction</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### DatabaseSync.open

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>open(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:", { open: false });
db.open();
```

#### DatabaseSync.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Closes the connection and invalidates its statements.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync(":memory:");
db.close();
```

#### DatabaseSync.exec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>exec(sql: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE items (id INTEGER PRIMARY KEY)");
```

#### DatabaseSync.prepare

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>prepare(sql: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#statementsync">StatementSync</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#statementsync">StatementSync</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const query = db.prepare("SELECT ?1 AS value");
```

#### DatabaseSync.location

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>location(dbName?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Returns null for an in-memory database or an unknown database name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dbName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
console.log(db.location()); // null
```

#### DatabaseSync.function

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">function</span>(name: <span class="vael-tok-kw">string</span>, fn: (...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>): <span class="vael-tok-kw">never</span>;
<span class="vael-tok-kw">function</span>(name: <span class="vael-tok-kw">string</span>, options: object, fn: (...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>): <span class="vael-tok-kw">never</span>;</code></pre>

Throws `ERR_NOT_IMPLEMENTED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>function(name, fn)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">(...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>function(name, options, fn)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline">object</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">(...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
try { db.function("one", () => 1); } catch (error) { console.log(String(error)); }
```

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
try { db.function("one", { deterministic: true }, () => 1); } catch (error) {}
```

#### DatabaseSync.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Closes the database if it is still open.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE items (id)");
```

### StatementSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> StatementSync {
  private <span class="vael-tok-kw">constructor</span>();
  close(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  all(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): <a class="vael-type-link" href="#row">Row</a>[];
  get(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): <a class="vael-type-link" href="#row">Row</a> | <span class="vael-tok-kw">undefined</span>;
  run(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): { changes: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>; lastInsertRowid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> };
  iterate(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#row">Row</a>&gt;;
  columns(): <a class="vael-type-link" href="#column">Column</a>[];
  <span class="vael-tok-kw">readonly</span> expandedSQL: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> sourceSQL: <span class="vael-tok-kw">string</span>;
  setAllowBareNamedParameters(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;
  setReadBigInts(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code>private <span class="vael-tok-kw">constructor</span>();</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>expandedSQL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>sourceSQL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### StatementSync.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Releases the statement slot immediately. Repeated calls are safe; other operations throw `ERR_INVALID_STATE` after close.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const stmt = db.prepare("SELECT 1");
stmt.close();
```

#### StatementSync.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Releases the statement slot, like `close()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
using stmt = db.prepare("SELECT 1");
console.log(stmt.get());
```

#### StatementSync.all

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>all(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): <a class="vael-type-link" href="#row">Row</a>[];</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...params</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bindings">Bindings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#row">Row</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
console.log(db.prepare("SELECT 1 AS value UNION ALL SELECT 2").all());
```

#### StatementSync.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>get(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): <a class="vael-type-link" href="#row">Row</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Returns undefined when no row matches.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...params</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bindings">Bindings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#row">Row</a> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
console.log(db.prepare("SELECT :value AS item").get({ value: "first" }));
```

#### StatementSync.run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>run(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): { changes: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>; lastInsertRowid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> };</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...params</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bindings">Bindings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ changes: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>; lastInsertRowid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE items (value TEXT)");
console.log(db.prepare("INSERT INTO items VALUES (?)").run("first").changes);
```

#### StatementSync.iterate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>iterate(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#row">Row</a>&gt;;</code></pre>

Materializes the bounded result before returning an iterator.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...params</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bindings">Bindings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#row">Row</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
for (const row of db.prepare("SELECT 1 AS value").iterate()) console.log(row.value);
```

#### StatementSync.columns

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>columns(): <a class="vael-type-link" href="#column">Column</a>[];</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#column">Column</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
console.log(db.prepare("SELECT 1 AS value").columns()[0].name);
```

#### StatementSync.setAllowBareNamedParameters

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>setAllowBareNamedParameters(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Defaults to true. Ambiguous bare names always throw.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>enabled</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const statement = db.prepare("SELECT :id AS id");
statement.setAllowBareNamedParameters(false);
console.log(statement.get({ ":id": 1 }));
```

#### StatementSync.setReadBigInts

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>setReadBigInts(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

When false, an integer outside the safe Number range causes a RangeError.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>enabled</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const statement = db.prepare("SELECT 9007199254740993 AS id");
statement.setReadBigInts(true);
console.log(statement.get()?.id);
```

## Interfaces

### DatabaseOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DatabaseOptions {
  open?: <span class="vael-tok-kw">boolean</span>;
  readOnly?: <span class="vael-tok-kw">boolean</span>;
  enableForeignKeyConstraints?: <span class="vael-tok-kw">boolean</span>;
  enableDoubleQuotedStringLiterals?: <span class="vael-tok-kw">boolean</span>;
  allowExtension?: <span class="vael-tok-kw">false</span>;
  timeout?: <span class="vael-tok-kw">number</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>open</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>readOnly</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>enableForeignKeyConstraints</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>enableDoubleQuotedStringLiterals</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>allowExtension</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">false</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Busy timeout in milliseconds, from 0 to 60,000. Defaults to zero.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### Column

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Column {
  name: <span class="vael-tok-kw">string</span>;
  column: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  database: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  table: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>column</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>database</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>table</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>type</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

## Type Aliases

### SQLInputValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SQLInputValue = <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

### SQLOutputValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SQLOutputValue = <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>;</code></pre>

### Row

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Row = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>&gt;;</code></pre>

### Bindings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Bindings = <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[] | [<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>&gt;, ...<a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[]];</code></pre>

## Constants

### constants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> constants: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;&gt;;</code></pre>

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> sqlite: {
  DatabaseSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#databasesync">DatabaseSync</a>;
  StatementSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#statementsync">StatementSync</a>;
  constants: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#constants-1">constants</a>;
  backup: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#backup">backup</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> sqlite;</code></pre>

Default export of `node:sqlite`.
