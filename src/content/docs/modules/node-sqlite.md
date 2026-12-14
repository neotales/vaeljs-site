---
title: "node:sqlite"
description: "Synchronous SQLite shared by the V8 and QuickJS runtimes. Native builds provide this module on both engines; `wasm32` builds exclude it."
---

Synchronous SQLite shared by the V8 and QuickJS runtimes. Native builds
provide this module on both engines; `wasm32` builds exclude it.

Security policy: extension loading is disabled at the C layer, the VaelJS
sandbox authorizer cannot be relaxed by `setAuthorizer`, and the SQLite
session extension is not compiled in this build
(`createSession`/`applyChangeset` throw `ERR_NOT_IMPLEMENTED`).

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:sqlite"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-sqlite</code> (implies <code>node-compat</code>, enabled by default in both <code>vjs</code> and native <code>vjs-lite</code>; backed by zero-Tokio <code>vaeljs-sqlite</code>; absent on <code>wasm32</code>)</div>
  <div class="vael-api-note">Synchronous SQLite (<code>DatabaseSync</code>, <code>StatementSync</code>, <code>backup</code>, authorizer/defensive controls, UDFs, aggregates, <code>serialize</code>/<code>deserialize</code>, and limits) on both <code>vjs</code> and zero-Tokio native <code>vjs-lite</code> (<code>vaeljs-sqlite</code>). Extension loading is disabled, safe PRAGMA allowlists apply, and <code>createSession</code>/<code>applyChangeset</code> throw <code>ERR_NOT_IMPLEMENTED</code>. Not available on <code>wasm32</code>.</div>
</div>

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#backup"><div class="vael-api-toc-name"><code>backup</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Copies a database image into a destination path. Progress-callback exceptions abort the backup and reject the returned promise.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#databasesync"><div class="vael-api-toc-name"><code>DatabaseSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#statementsync"><div class="vael-api-toc-name"><code>StatementSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sqltagstore"><div class="vael-api-toc-name"><code>SQLTagStore</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#session"><div class="vael-api-toc-name"><code>Session</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Declared for API parity. The session extension is not compiled in this build, so constructing this class throws <code>ERR_ILLEGAL_CONSTRUCTOR</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (8)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#databaseoptions"><div class="vael-api-toc-name"><code>DatabaseOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sqlitelimits"><div class="vael-api-toc-name"><code>SqliteLimits</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#statementoptions"><div class="vael-api-toc-name"><code>StatementOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#functionoptions"><div class="vael-api-toc-name"><code>FunctionOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#aggregateoptions"><div class="vael-api-toc-name"><code>AggregateOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#backupoptions"><div class="vael-api-toc-name"><code>BackupOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#column"><div class="vael-api-toc-name"><code>Column</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#statementrunresult"><div class="vael-api-toc-name"><code>StatementRunResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sqlinputvalue"><div class="vael-api-toc-name"><code>SQLInputValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#sqloutputvalue"><div class="vael-api-toc-name"><code>SQLOutputValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#row"><div class="vael-api-toc-name"><code>Row</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#bindings"><div class="vael-api-toc-name"><code>Bindings</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#limitname"><div class="vael-api-toc-name"><code>LimitName</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#authorizeraction"><div class="vael-api-toc-name"><code>AuthorizerAction</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#constants-1"><div class="vael-api-toc-name"><code>constants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Frozen SQLite authorizer/result constants. Mutation attempts are silent (or throw in strict mode) and never change the exported values.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Default export of <code>node:sqlite</code>.</div></a>
</div></div>
</div>

## Functions

### backup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> backup(sourceDb: <a class="vael-type-link" href="#databasesync">DatabaseSync</a>, path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#backupoptions">BackupOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Copies a database image into a destination path. Progress-callback
exceptions abort the backup and reject the returned promise.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sourceDb</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#databasesync">DatabaseSync</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#backupoptions">BackupOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { backup, DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE items (id INTEGER)");
await backup(db, "backup.sqlite");
```

## Classes

### DatabaseSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> DatabaseSync {
  <span class="vael-tok-kw">constructor</span>(location: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#databaseoptions">DatabaseOptions</a>);
  <span class="vael-tok-kw">readonly</span> isOpen: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> isTransaction: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> limits: <a class="vael-type-link" href="#sqlitelimits">SqliteLimits</a>;
  open(): <span class="vael-tok-kw">void</span>;
  close(): <span class="vael-tok-kw">void</span>;
  exec(sql: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  prepare(sql: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#statementoptions">StatementOptions</a>): <a class="vael-type-link" href="#statementsync">StatementSync</a>;
  location(dbName?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  enableDefensive(active: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;
  <span class="vael-tok-kw">function</span>(name: <span class="vael-tok-kw">string</span>, fn: (...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>): <span class="vael-tok-kw">void</span>;
  <span class="vael-tok-kw">function</span>(name: <span class="vael-tok-kw">string</span>, options: <a class="vael-type-link" href="#functionoptions">FunctionOptions</a>, fn: (...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>): <span class="vael-tok-kw">void</span>;
  aggregate(name: <span class="vael-tok-kw">string</span>, options: <a class="vael-type-link" href="#aggregateoptions">AggregateOptions</a>): <span class="vael-tok-kw">void</span>;
  setAuthorizer(callback: ((action: <span class="vael-tok-kw">number</span>, arg1: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, arg2: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, database: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, accessor: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">number</span>) | <span class="vael-tok-kw">null</span>): <span class="vael-tok-kw">void</span>;
  serialize(dbName?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  deserialize(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>, options?: { db?: <span class="vael-tok-kw">string</span> }): <span class="vael-tok-kw">void</span>;
  createTagStore(maxSize?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#sqltagstore">SQLTagStore</a>;
  createModule(name: <span class="vael-tok-kw">string</span>, options: object): <span class="vael-tok-kw">never</span>;
  createSession(): <span class="vael-tok-kw">never</span>;
  applyChangeset(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">never</span>;
  enableLoadExtension(active: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">never</span>;
  loadExtension(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">never</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(location: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#databaseoptions">DatabaseOptions</a>);</code></pre>

Opens a database. Filesystem access is refused when the runtime blocks
`node:fs`, `node:fs/promises`, or `vael:fs` (only `:memory:` is allowed).
Option bags are read through own properties, so `Object.prototype`
pollution cannot change connection behavior.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>location</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#databaseoptions">DatabaseOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:", { enableForeignKeyConstraints: true });
db.exec("CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT)");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>isOpen</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>isTransaction</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>limits</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sqlitelimits">SqliteLimits</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### DatabaseSync.open

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>open(): <span class="vael-tok-kw">void</span>;</code></pre>

Opens a database that was constructed with `{ open: false }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:", { open: false });
db.open();
console.log(db.isOpen); // true
```

#### DatabaseSync.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Closes the connection and invalidates its statements. Unclosed handles
are also released by garbage collection.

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

Executes one or more SQL statements.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE items (id INTEGER PRIMARY KEY)");
db.exec("INSERT INTO items DEFAULT VALUES");
```

#### DatabaseSync.prepare

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>prepare(sql: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#statementoptions">StatementOptions</a>): <a class="vael-type-link" href="#statementsync">StatementSync</a>;</code></pre>

Prepares a statement. Identical SQL in distinct `StatementSync` objects
is prepared separately so `stat()` counters never alias.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#statementoptions">StatementOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#statementsync">StatementSync</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const query = db.prepare("SELECT ?1 AS value");
console.log(query.get(42));
```

#### DatabaseSync.location

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>location(dbName?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Returns the file path for a schema, or `null` for an in-memory schema or
an unknown database name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dbName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
console.log(db.location()); // null
```

#### DatabaseSync.enableDefensive

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>enableDefensive(active: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Enables or disables defensive mode. Disabling throws
`ERR_ACCESS_DENIED` when the runtime confines SQLite to `:memory:`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>active</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync(":memory:");
db.enableDefensive(true);
db.close();
```

#### DatabaseSync.function

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">function</span>(name: <span class="vael-tok-kw">string</span>, fn: (...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">function</span>(name: <span class="vael-tok-kw">string</span>, options: <a class="vael-type-link" href="#functionoptions">FunctionOptions</a>, fn: (...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Registers a scalar SQL function. Arguments and the return value use the
`SQLOutputValue` subset (null, number, bigint, string, or bytes).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>function(name, fn)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">(...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>function(name, options, fn)</code></div><p>Registers a scalar SQL function with options such as <code>deterministic</code>, <code>directOnly</code>, <code>useBigIntArguments</code>, and <code>varargs</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#functionoptions">FunctionOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">(...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
db.function("double", { deterministic: true }, (value) => Number(value) * 2);
console.log(db.prepare("SELECT double(21) AS value").get());
```

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
db.function("add", { deterministic: true }, (a, b) => Number(a) + Number(b));
console.log(db.prepare("SELECT add(20, 22) AS value").get());
```

#### DatabaseSync.aggregate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>aggregate(name: <span class="vael-tok-kw">string</span>, options: <a class="vael-type-link" href="#aggregateoptions">AggregateOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Registers an aggregate. `start` initializes the empty-set accumulator,
so `SUM`-style aggregates return their natural zero value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#aggregateoptions">AggregateOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
db.aggregate("total", { start: 0, step: (acc, value) => Number(acc) + Number(value) });
console.log(db.prepare("SELECT total(value) AS total FROM (SELECT 1 AS value UNION ALL SELECT 2)").get());
```

#### DatabaseSync.setAuthorizer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>setAuthorizer(callback: ((action: <span class="vael-tok-kw">number</span>, arg1: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, arg2: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, database: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, accessor: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">number</span>) | <span class="vael-tok-kw">null</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Installs a user authorizer inside the mandatory VaelJS policy. It can
only deny or ignore actions; it can never allow `ATTACH`, extension
loading, or unsafe PRAGMAs that the baseline already denies.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">((action: <span class="vael-tok-kw">number</span>, arg1: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, arg2: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, database: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, accessor: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">number</span>) | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync, constants } from "node:sqlite";
using db = new DatabaseSync(":memory:");
db.setAuthorizer((action) => action === constants.SQLITE_READ ? constants.SQLITE_DENY : constants.SQLITE_OK);
db.exec("CREATE TABLE items (id INTEGER)");
```

#### DatabaseSync.serialize

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>serialize(dbName?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Serializes a schema to a SQLite database image. Images larger than
32 MiB are rejected before allocation.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dbName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE items (id INTEGER)");
const image = db.serialize();
console.log(image.byteLength > 0); // true
```

#### DatabaseSync.deserialize

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>deserialize(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>, options?: { db?: <span class="vael-tok-kw">string</span> }): <span class="vael-tok-kw">void</span>;</code></pre>

Replaces a schema with a serialized image. Read-only connections install
a read-only image, and the image is capped at 32 MiB.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ db?: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE items (id INTEGER)");
const target = new DatabaseSync(":memory:", { open: false });
target.deserialize(db.serialize(), { db: "main" });
```

#### DatabaseSync.createTagStore

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>createTagStore(maxSize?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#sqltagstore">SQLTagStore</a>;</code></pre>

Creates a bounded LRU store for tagged template SQL. `clear()` succeeds
even after the database was closed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>maxSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sqltagstore">SQLTagStore</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const store = db.createTagStore(16);
db.exec("CREATE TABLE items (id INTEGER)");
store.run`INSERT INTO items (id) VALUES (${1})`;
console.log(store.all`SELECT id FROM items`);
```

#### DatabaseSync.createModule

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>createModule(name: <span class="vael-tok-kw">string</span>, options: object): <span class="vael-tok-kw">never</span>;</code></pre>

Throws `ERR_NOT_IMPLEMENTED`; virtual table modules are not available.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline">object</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
try { db.createModule("eponymous", {}); } catch (error) { console.log(error.code); }
```

#### DatabaseSync.createSession

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>createSession(): <span class="vael-tok-kw">never</span>;</code></pre>

Throws `ERR_NOT_IMPLEMENTED`; the session extension is not compiled.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
try { db.createSession(); } catch (error) { console.log(error.code); }
```

#### DatabaseSync.applyChangeset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>applyChangeset(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">never</span>;</code></pre>

Throws `ERR_NOT_IMPLEMENTED`; the session extension is not compiled.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
try { db.applyChangeset(new Uint8Array()); } catch (error) { console.log(error.code); }
```

#### DatabaseSync.enableLoadExtension

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>enableLoadExtension(active: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">never</span>;</code></pre>

Throws `ERR_INVALID_STATE`; extension loading is disabled at both the
JavaScript and SQLite C layers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>active</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
try { db.enableLoadExtension(true); } catch (error) { console.log(error.code); }
```

#### DatabaseSync.loadExtension

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>loadExtension(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">never</span>;</code></pre>

Throws `ERR_INVALID_STATE`; extension loading is disabled.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
try { db.loadExtension("/tmp/x"); } catch (error) { console.log(error.code); }
```

#### DatabaseSync.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Closes the database when leaving a `using` scope.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
{
  using db = new DatabaseSync(":memory:");
  db.exec("CREATE TABLE items (id INTEGER)");
}
```

### StatementSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> StatementSync {
  private <span class="vael-tok-kw">constructor</span>();
  close(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  all(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): <a class="vael-type-link" href="#row">Row</a>[] | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[][];
  get(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): <a class="vael-type-link" href="#row">Row</a> | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[] | <span class="vael-tok-kw">undefined</span>;
  run(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): <a class="vael-type-link" href="#statementrunresult">StatementRunResult</a>;
  iterate(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#row">Row</a> | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]&gt;;
  columns(): <a class="vael-type-link" href="#column">Column</a>[];
  <span class="vael-tok-kw">readonly</span> expandedSQL: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> sourceSQL: <span class="vael-tok-kw">string</span>;
  stat(counter: <span class="vael-tok-str">&quot;fullscanStep&quot;</span> | <span class="vael-tok-str">&quot;sort&quot;</span> | <span class="vael-tok-str">&quot;autoindex&quot;</span> | <span class="vael-tok-str">&quot;vmStep&quot;</span> | <span class="vael-tok-str">&quot;reprepare&quot;</span> | <span class="vael-tok-str">&quot;run&quot;</span> | <span class="vael-tok-str">&quot;filterMiss&quot;</span> | <span class="vael-tok-str">&quot;filterHit&quot;</span> | <span class="vael-tok-str">&quot;memused&quot;</span>): <span class="vael-tok-kw">number</span>;
  resetStats(): <span class="vael-tok-kw">void</span>;
  setAllowBareNamedParameters(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;
  setAllowUnknownNamedParameters(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;
  setReadBigInts(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;
  setReturnArrays(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code>private <span class="vael-tok-kw">constructor</span>();</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>expandedSQL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>sourceSQL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### StatementSync.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Releases the statement slot. A second close throws `ERR_INVALID_STATE`,
and every method throws after `close()` or `db.close()`.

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

Closes the statement when leaving a `using` scope.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
{
  using stmt = db.prepare("SELECT 1 AS one");
  console.log(stmt.get());
}
```

#### StatementSync.all

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>all(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): <a class="vael-type-link" href="#row">Row</a>[] | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[][];</code></pre>

Returns all rows. With `returnArrays`, each row is an array instead of a
null-prototype object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...params</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bindings">Bindings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#row">Row</a>[] | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[][]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE items (id INTEGER)");
db.exec("INSERT INTO items (id) VALUES (1), (2)");
console.log(db.prepare("SELECT id FROM items ORDER BY id").all());
```

#### StatementSync.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>get(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): <a class="vael-type-link" href="#row">Row</a> | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[] | <span class="vael-tok-kw">undefined</span>;</code></pre>

Returns the first row, or `undefined` when the result set is empty.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...params</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bindings">Bindings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#row">Row</a> | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[] | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
console.log(db.prepare("SELECT 42 AS value").get());
```

#### StatementSync.run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>run(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): <a class="vael-type-link" href="#statementrunresult">StatementRunResult</a>;</code></pre>

Executes a statement and returns the change count and last insert rowid.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...params</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bindings">Bindings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#statementrunresult">StatementRunResult</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE items (id INTEGER PRIMARY KEY)");
console.log(db.prepare("INSERT INTO items DEFAULT VALUES").run());
```

#### StatementSync.iterate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>iterate(...params: <a class="vael-type-link" href="#bindings">Bindings</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#row">Row</a> | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]&gt;;</code></pre>

Returns an iterator over all rows.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...params</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bindings">Bindings</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#row">Row</a> | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
for (const row of db.prepare("SELECT value FROM (SELECT 1 AS value UNION ALL SELECT 2)").iterate()) {
  console.log(row.value);
}
```

#### StatementSync.columns

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>columns(): <a class="vael-type-link" href="#column">Column</a>[];</code></pre>

Returns column metadata for the prepared statement.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#column">Column</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
console.log(db.prepare("SELECT 1 AS answer").columns());
```

#### StatementSync.stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>stat(counter: <span class="vael-tok-str">&quot;fullscanStep&quot;</span> | <span class="vael-tok-str">&quot;sort&quot;</span> | <span class="vael-tok-str">&quot;autoindex&quot;</span> | <span class="vael-tok-str">&quot;vmStep&quot;</span> | <span class="vael-tok-str">&quot;reprepare&quot;</span> | <span class="vael-tok-str">&quot;run&quot;</span> | <span class="vael-tok-str">&quot;filterMiss&quot;</span> | <span class="vael-tok-str">&quot;filterHit&quot;</span> | <span class="vael-tok-str">&quot;memused&quot;</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Returns one SQLite statement counter, scoped to this `StatementSync`
instance. Throws `ERR_INVALID_STATE` after the statement or database is
closed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>counter</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;fullscanStep&quot;</span> | <span class="vael-tok-str">&quot;sort&quot;</span> | <span class="vael-tok-str">&quot;autoindex&quot;</span> | <span class="vael-tok-str">&quot;vmStep&quot;</span> | <span class="vael-tok-str">&quot;reprepare&quot;</span> | <span class="vael-tok-str">&quot;run&quot;</span> | <span class="vael-tok-str">&quot;filterMiss&quot;</span> | <span class="vael-tok-str">&quot;filterHit&quot;</span> | <span class="vael-tok-str">&quot;memused&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const stmt = db.prepare("SELECT 1");
stmt.get();
console.log(stmt.stat("vmStep") >= 0); // true
```

#### StatementSync.resetStats

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>resetStats(): <span class="vael-tok-kw">void</span>;</code></pre>

Resets the statement's resettable counters.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const stmt = db.prepare("SELECT 1");
stmt.get();
stmt.resetStats();
```

#### StatementSync.setAllowBareNamedParameters

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>setAllowBareNamedParameters(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Controls whether bare names may bind prefixed parameters.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>enabled</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const stmt = db.prepare("SELECT :value AS value");
stmt.setAllowBareNamedParameters(true);
console.log(stmt.get({ value: 7 }));
```

#### StatementSync.setAllowUnknownNamedParameters

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>setAllowUnknownNamedParameters(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Controls whether unknown named parameters are ignored.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>enabled</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const stmt = db.prepare("SELECT 1 AS value");
stmt.setAllowUnknownNamedParameters(true);
console.log(stmt.get({ unused: 1 }));
```

#### StatementSync.setReadBigInts

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>setReadBigInts(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Reads INTEGER columns as BigInt.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>enabled</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const stmt = db.prepare("SELECT 9007199254740993 AS value");
stmt.setReadBigInts(true);
console.log(stmt.get());
```

#### StatementSync.setReturnArrays

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>setReturnArrays(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Returns rows as arrays instead of null-prototype objects.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>enabled</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const stmt = db.prepare("SELECT 1 AS a, 2 AS b");
stmt.setReturnArrays(true);
console.log(stmt.get());
```

### SQLTagStore

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> SQLTagStore {
  private <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> capacity: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> db: <a class="vael-type-link" href="#databasesync">DatabaseSync</a>;
  all(strings: TemplateStringsArray, ...values: <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[]): <a class="vael-type-link" href="#row">Row</a>[] | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[][];
  get(strings: TemplateStringsArray, ...values: <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[]): <a class="vael-type-link" href="#row">Row</a> | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[] | <span class="vael-tok-kw">undefined</span>;
  run(strings: TemplateStringsArray, ...values: <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[]): <a class="vael-type-link" href="#statementrunresult">StatementRunResult</a>;
  iterate(strings: TemplateStringsArray, ...values: <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#row">Row</a> | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]&gt;;
  clear(): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code>private <span class="vael-tok-kw">constructor</span>();</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>capacity</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>db</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#databasesync">DatabaseSync</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### SQLTagStore.all

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>all(strings: TemplateStringsArray, ...values: <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[]): <a class="vael-type-link" href="#row">Row</a>[] | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[][];</code></pre>

Returns all rows for a tagged template query. Template segments are
validated, and cached statements are invalidated when the database is
closed and reopened.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>strings</code></td><td><code class="vael-type-inline">TemplateStringsArray</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...values</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#row">Row</a>[] | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[][]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const store = db.createTagStore();
db.exec("CREATE TABLE items (id INTEGER)");
store.run`INSERT INTO items (id) VALUES (${1}), (${2})`;
console.log(store.all`SELECT id FROM items ORDER BY id`);
```

#### SQLTagStore.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>get(strings: TemplateStringsArray, ...values: <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[]): <a class="vael-type-link" href="#row">Row</a> | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[] | <span class="vael-tok-kw">undefined</span>;</code></pre>

Returns the first row for a tagged template query.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>strings</code></td><td><code class="vael-type-inline">TemplateStringsArray</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...values</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#row">Row</a> | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[] | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const store = db.createTagStore();
console.log(store.get`SELECT ${42} AS value`);
```

#### SQLTagStore.run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>run(strings: TemplateStringsArray, ...values: <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[]): <a class="vael-type-link" href="#statementrunresult">StatementRunResult</a>;</code></pre>

Executes a tagged template statement.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>strings</code></td><td><code class="vael-type-inline">TemplateStringsArray</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...values</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#statementrunresult">StatementRunResult</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const store = db.createTagStore();
db.exec("CREATE TABLE items (id INTEGER)");
console.log(store.run`INSERT INTO items (id) VALUES (${1})`);
```

#### SQLTagStore.iterate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>iterate(strings: TemplateStringsArray, ...values: <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#row">Row</a> | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]&gt;;</code></pre>

Returns an iterator for a tagged template query.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>strings</code></td><td><code class="vael-type-inline">TemplateStringsArray</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...values</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#row">Row</a> | <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const store = db.createTagStore();
for (const row of store.iterate`SELECT value FROM (SELECT 1 AS value UNION ALL SELECT 2)`) {
  console.log(row.value);
}
```

#### SQLTagStore.clear

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>clear(): <span class="vael-tok-kw">void</span>;</code></pre>

Closes every cached statement and empties the store. Safe to call after
`db.close()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync } from "node:sqlite";
using db = new DatabaseSync(":memory:");
const store = db.createTagStore();
store.clear();
console.log(store.size); // 0
```

### Session

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Session {
  private <span class="vael-tok-kw">constructor</span>();
  changeset(): <span class="vael-tok-kw">never</span>;
  patchset(): <span class="vael-tok-kw">never</span>;
  close(): <span class="vael-tok-kw">never</span>;
}</code></pre>

Declared for API parity. The session extension is not compiled in this
build, so constructing this class throws `ERR_ILLEGAL_CONSTRUCTOR`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code>private <span class="vael-tok-kw">constructor</span>();</code></pre>

<div class="vael-api-sublabel">Methods</div>

#### Session.changeset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>changeset(): <span class="vael-tok-kw">never</span>;</code></pre>

Throws `ERR_NOT_IMPLEMENTED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync, Session } from "node:sqlite";
using db = new DatabaseSync(":memory:");
try { new Session(); } catch (error) { console.log(error.code); }
```

#### Session.patchset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>patchset(): <span class="vael-tok-kw">never</span>;</code></pre>

Throws `ERR_NOT_IMPLEMENTED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync, Session } from "node:sqlite";
using db = new DatabaseSync(":memory:");
try { new Session(); } catch (error) { console.log(error.code); }
```

#### Session.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">never</span>;</code></pre>

Throws `ERR_NOT_IMPLEMENTED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DatabaseSync, Session } from "node:sqlite";
using db = new DatabaseSync(":memory:");
try { new Session(); } catch (error) { console.log(error.code); }
```

## Interfaces

### DatabaseOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DatabaseOptions {
  open?: <span class="vael-tok-kw">boolean</span>;
  readOnly?: <span class="vael-tok-kw">boolean</span>;
  enableForeignKeyConstraints?: <span class="vael-tok-kw">boolean</span>;
  enableDoubleQuotedStringLiterals?: <span class="vael-tok-kw">boolean</span>;
  allowExtension?: <span class="vael-tok-kw">boolean</span>;
  enableLoadExtension?: <span class="vael-tok-kw">boolean</span>;
  defensive?: <span class="vael-tok-kw">boolean</span>;
  readBigInts?: <span class="vael-tok-kw">boolean</span>;
  returnArrays?: <span class="vael-tok-kw">boolean</span>;
  allowBareNamedParameters?: <span class="vael-tok-kw">boolean</span>;
  allowUnknownNamedParameters?: <span class="vael-tok-kw">boolean</span>;
  timeout?: <span class="vael-tok-kw">number</span>;
  limits?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link" href="#sqlitelimits">SqliteLimits</a>&gt;;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>open</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>readOnly</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>enableForeignKeyConstraints</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>enableDoubleQuotedStringLiterals</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>allowExtension</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Ignored; VaelJS rejects <code>true</code> because extensions are disabled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>enableLoadExtension</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>VaelJS rejects <code>true</code>; extension loading is disabled by policy.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>defensive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enables SQLite defensive mode (default <code>true</code>). Defensive mode rejects <code>PRAGMA writable_schema</code>, shadow-table writes, and other operations that can corrupt <code>sqlite_schema</code>.<br><br>Disabling defensive mode is only possible for filesystem-backed, writable connections. <code>enableDefensive(false)</code> throws <code>ERR_ACCESS_DENIED</code> when the runtime confines SQLite to <code>:memory:</code> (for example when <code>node:fs</code> is blocked), because the filesystem sandbox is then the only remaining isolation and schema-corruption protection must stay enabled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>readBigInts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>returnArrays</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>allowBareNamedParameters</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>allowUnknownNamedParameters</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Busy timeout in milliseconds, from 0 to 60,000. Defaults to zero.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>limits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link" href="#sqlitelimits">SqliteLimits</a>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### SqliteLimits

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SqliteLimits {
  length: <span class="vael-tok-kw">number</span>;
  sqlLength: <span class="vael-tok-kw">number</span>;
  column: <span class="vael-tok-kw">number</span>;
  exprDepth: <span class="vael-tok-kw">number</span>;
  compoundSelect: <span class="vael-tok-kw">number</span>;
  vdbeOp: <span class="vael-tok-kw">number</span>;
  functionArg: <span class="vael-tok-kw">number</span>;
  attach: <span class="vael-tok-kw">number</span>;
  likePatternLength: <span class="vael-tok-kw">number</span>;
  variableNumber: <span class="vael-tok-kw">number</span>;
  triggerDepth: <span class="vael-tok-kw">number</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>length</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>sqlLength</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>column</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>exprDepth</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>compoundSelect</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>vdbeOp</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>functionArg</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>attach</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>likePatternLength</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>variableNumber</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>triggerDepth</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### StatementOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StatementOptions {
  readBigInts?: <span class="vael-tok-kw">boolean</span>;
  returnArrays?: <span class="vael-tok-kw">boolean</span>;
  allowBareNamedParameters?: <span class="vael-tok-kw">boolean</span>;
  allowUnknownNamedParameters?: <span class="vael-tok-kw">boolean</span>;
  persistent?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>readBigInts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>returnArrays</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>allowBareNamedParameters</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>allowUnknownNamedParameters</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>persistent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### FunctionOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FunctionOptions {
  deterministic?: <span class="vael-tok-kw">boolean</span>;
  directOnly?: <span class="vael-tok-kw">boolean</span>;
  useBigIntArguments?: <span class="vael-tok-kw">boolean</span>;
  varargs?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>deterministic</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>directOnly</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>useBigIntArguments</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>varargs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### AggregateOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AggregateOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#functionoptions">FunctionOptions</a> {
  start: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a> | (() =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>);
  step: (accumulator: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>, ...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>;
  result?: (accumulator: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>;
  inverse?: (accumulator: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>, ...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>start</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a> | (() =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>)</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>step</code> </td><td><code class="vael-type-inline">(accumulator: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>, ...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>result</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(accumulator: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>inverse</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(accumulator: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>, ...args: <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>[]) =&gt; <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### BackupOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> BackupOptions {
  rate?: <span class="vael-tok-kw">number</span>;
  source?: <span class="vael-tok-kw">string</span>;
  target?: <span class="vael-tok-kw">string</span>;
  progress?: (info: { totalPages: <span class="vael-tok-kw">number</span>; remainingPages: <span class="vael-tok-kw">number</span> }) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>rate</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Pages copied per step, from 1 to 2147483647. Defaults to 100.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>source</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>target</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>progress</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(info: { totalPages: <span class="vael-tok-kw">number</span>; remainingPages: <span class="vael-tok-kw">number</span> }) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Throwing aborts the backup and rejects with the thrown error.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### Column

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Column {
  name: <span class="vael-tok-kw">string</span>;
  column: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  database: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  table: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>column</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>database</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>table</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>type</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### StatementRunResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StatementRunResult {
  changes: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>;
  lastInsertRowid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>changes</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>lastInsertRowid</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

## Type Aliases

### SQLInputValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SQLInputValue =
  | <span class="vael-tok-kw">null</span>
  | <span class="vael-tok-kw">undefined</span>
  | <span class="vael-tok-kw">boolean</span>
  | <span class="vael-tok-kw">number</span>
  | <span class="vael-tok-kw">bigint</span>
  | <span class="vael-tok-kw">string</span>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;</code></pre>

### SQLOutputValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SQLOutputValue = <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

### Row

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Row = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#sqloutputvalue">SQLOutputValue</a>&gt;;</code></pre>

### Bindings

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Bindings = <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[] | [<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>&gt;, ...<a class="vael-type-link" href="#sqlinputvalue">SQLInputValue</a>[]];</code></pre>

### LimitName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> LimitName = <span class="vael-tok-kw">keyof</span> <a class="vael-type-link" href="#sqlitelimits">SqliteLimits</a>;</code></pre>

### AuthorizerAction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AuthorizerAction =
  | <span class="vael-tok-num">1</span> | <span class="vael-tok-num">2</span> | <span class="vael-tok-num">3</span> | <span class="vael-tok-num">4</span> | <span class="vael-tok-num">5</span> | <span class="vael-tok-num">6</span> | <span class="vael-tok-num">7</span> | <span class="vael-tok-num">8</span> | <span class="vael-tok-num">9</span> | <span class="vael-tok-num">10</span> | <span class="vael-tok-num">11</span> | <span class="vael-tok-num">12</span> | <span class="vael-tok-num">13</span> | <span class="vael-tok-num">14</span> | <span class="vael-tok-num">15</span> | <span class="vael-tok-num">16</span> | <span class="vael-tok-num">17</span>
  | <span class="vael-tok-num">18</span> | <span class="vael-tok-num">19</span> | <span class="vael-tok-num">20</span> | <span class="vael-tok-num">21</span> | <span class="vael-tok-num">22</span> | <span class="vael-tok-num">23</span> | <span class="vael-tok-num">24</span> | <span class="vael-tok-num">25</span> | <span class="vael-tok-num">26</span> | <span class="vael-tok-num">27</span> | <span class="vael-tok-num">28</span> | <span class="vael-tok-num">29</span> | <span class="vael-tok-num">30</span> | <span class="vael-tok-num">31</span> | <span class="vael-tok-num">32</span> | <span class="vael-tok-num">33</span>;</code></pre>

## Constants

### constants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> constants: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;&gt;;</code></pre>

Frozen SQLite authorizer/result constants. Mutation attempts are silent
(or throw in strict mode) and never change the exported values.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> sqlite: {
  Database: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#databasesync">DatabaseSync</a>;
  DatabaseSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#databasesync">DatabaseSync</a>;
  Session: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#session">Session</a>;
  SQLTagStore: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#sqltagstore">SQLTagStore</a>;
  Statement: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#statementsync">StatementSync</a>;
  StatementSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#statementsync">StatementSync</a>;
  backup: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#backup">backup</a>;
  constants: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#constants-1">constants</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> sqlite;</code></pre>

Default export of `node:sqlite`.
