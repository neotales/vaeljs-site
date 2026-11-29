---
title: "vael:db"
description: "Bounded SQL database queries, transactions, and strict JSON configuration."
---

Bounded SQL database queries, transactions, and strict JSON configuration.

Available in the `vjs` (`vaeljs`) runtime only; absent in `vjs-lite`.
Provides async SQLite queries by default, plus optional feature-gated
PostgreSQL (`vael-db-postgres`), MySQL (`vael-db-mysql`), MariaDB
(`vael-db-mariadb`), and Microsoft SQL Server (`vael-db-mssql`) providers
with parameterized execution, bounded row limits, and automatic
`COMMIT`/`ROLLBACK` handling.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:db"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-db</code> (SQLite enabled by default in <code>vaeljs-core</code>; opt-in network drivers <code>vael-db-postgres</code>, <code>vael-db-mysql</code>, <code>vael-db-mariadb</code>, <code>vael-db-mssql</code>, <code>vael-db-all</code>; absent in <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { openSqlite } from "vael:db";

const db = await openSqlite(":memory:");
try {
  await db.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL)");
  await db.execute("INSERT INTO users (name) VALUES (?)", ["Ada"]);
  const rows = await db.query("SELECT id, name FROM users");
  console.log(rows);
} finally {
  await db.close();
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#open"><div class="vael-api-toc-name"><code>open</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Open a database from a strict configuration object or JSON configuration string.</div></a>
<a class="vael-api-toc-item" href="#opensqlite"><div class="vael-api-toc-name"><code>openSqlite</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Open a SQLite database (defaults to <code>&quot;:memory:&quot;</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#dberror"><div class="vael-api-toc-name"><code>DbError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Redacted database API error with a stable <code>code</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sqlitedbconfig"><div class="vael-api-toc-name"><code>SqliteDbConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Strict SQLite database configuration.</div></a>
<a class="vael-api-toc-item" href="#networkdbconfig"><div class="vael-api-toc-name"><code>NetworkDbConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Network database configuration for feature-gated PostgreSQL, MySQL, MariaDB, and Microsoft SQL Server providers.</div></a>
<a class="vael-api-toc-item" href="#dbexecuteresult"><div class="vael-api-toc-name"><code>DbExecuteResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Result returned by <code>Database.execute()</code>.</div></a>
<a class="vael-api-toc-item" href="#database"><div class="vael-api-toc-name"><code>Database</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Handle to an open database pool or active single-connection transaction.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#dberrorcode"><div class="vael-api-toc-name"><code>DbErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Stable screaming-snake-case error codes reported on <code>DbError.code</code>.</div></a>
<a class="vael-api-toc-item" href="#dbconfig"><div class="vael-api-toc-name"><code>DbConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Strict JSON configuration accepted by <code>open(config)</code>.</div></a>
<a class="vael-api-toc-item" href="#dbparamvalue"><div class="vael-api-toc-name"><code>DbParamValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Single scalar or binary SQL parameter value.</div></a>
<a class="vael-api-toc-item" href="#dbparams"><div class="vael-api-toc-name"><code>DbParams</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Positional (<code>?</code>) or named (<code>@name</code>) parameters for a SQL statement.</div></a>
</div></div>
</div>

## Functions

### open

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> open(config: <a class="vael-type-link" href="#dbconfig">DbConfig</a> | <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#database">Database</a>&gt;;</code></pre>

Open a database from a strict configuration object or JSON configuration string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>config</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbconfig">DbConfig</a> | <span class="vael-tok-kw">string</span></code></td><td>Strict <code>DbConfig</code> object or JSON configuration string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#database">Database</a>&gt;</code> — Promise resolving to an open <code>Database</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument type.</li><li><code>DbError</code> — with <code>code</code> <code>&quot;CONFIG&quot;</code>, <code>&quot;DRIVER_UNAVAILABLE&quot;</code>, or <code>&quot;DATABASE&quot;</code>.</li></ul></div>

```ts
import { open } from "vael:db";

const db = await open({ driver: "sqlite", database: ":memory:" });
await db.close();
```

### openSqlite

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> openSqlite(database?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#database">Database</a>&gt;;</code></pre>

Open a SQLite database (defaults to `":memory:"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>database</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>File path or <code>&quot;:memory:&quot;</code> (defaults to <code>&quot;:memory:&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#database">Database</a>&gt;</code> — Promise resolving to an open <code>Database</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>database</code> is defined and not a string.</li><li><code>DbError</code> — with <code>code</code> <code>&quot;CONFIG&quot;</code> or <code>&quot;DATABASE&quot;</code>.</li></ul></div>

```ts
import { openSqlite } from "vael:db";

const db = await openSqlite(":memory:");
const row = await db.queryOne("SELECT 1 AS ok");
console.log(row?.ok); // 1
await db.close();
```

## Classes

### DbError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> DbError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;DbError&quot;</span>;
  code: <a class="vael-type-link" href="#dberrorcode">DbErrorCode</a>;
  <span class="vael-tok-kw">readonly</span> databaseKind?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#dberrorcode">DbErrorCode</a>, message: <span class="vael-tok-kw">string</span>, databaseKind?: <span class="vael-tok-kw">string</span>);
}</code></pre>

Redacted database API error with a stable `code`.
<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#dberrorcode">DbErrorCode</a>, message: <span class="vael-tok-kw">string</span>, databaseKind?: <span class="vael-tok-kw">string</span>);</code></pre>

Construct a `DbError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dberrorcode">DbErrorCode</a></code></td><td>Machine-readable <code>DbErrorCode</code>.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable redacted error message.</td></tr><tr><td><code>databaseKind</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional provider error category.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;DbError&quot;</span></code></td><td>Error name (<code>&quot;DbError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>code</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dberrorcode">DbErrorCode</a></code></td><td>Machine-readable database error code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>databaseKind</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional underlying provider error category (for example <code>&quot;Overflow&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

## Interfaces

### SqliteDbConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SqliteDbConfig {
  driver: <span class="vael-tok-str">&quot;sqlite&quot;</span>;
  database: <span class="vael-tok-kw">string</span>;
  busy_timeout_ms?: <span class="vael-tok-kw">number</span>;
  max_connections?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Strict SQLite database configuration.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>driver</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;sqlite&quot;</span></code></td><td>Driver identifier (<code>&quot;sqlite&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>database</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>File path or <code>&quot;:memory:&quot;</code> for an in-memory SQLite database.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>busy_timeout_ms</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>SQLite busy timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>max_connections</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum connection pool size (defaults to <code>1</code> for <code>&quot;:memory:&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### NetworkDbConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NetworkDbConfig {
  driver: <span class="vael-tok-str">&quot;postgres&quot;</span> | <span class="vael-tok-str">&quot;mysql&quot;</span> | <span class="vael-tok-str">&quot;mariadb&quot;</span> | <span class="vael-tok-str">&quot;mssql&quot;</span>;
  host: <span class="vael-tok-kw">string</span>;
  port?: <span class="vael-tok-kw">number</span>;
  database: <span class="vael-tok-kw">string</span>;
  user: <span class="vael-tok-kw">string</span>;
  password?: <span class="vael-tok-kw">string</span>;
  tls?: <span class="vael-tok-kw">boolean</span>;
  max_connections?: <span class="vael-tok-kw">number</span>;
  connect_timeout_ms?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Network database configuration for feature-gated PostgreSQL, MySQL, MariaDB,
and Microsoft SQL Server providers.

When the build does not enable the requested driver feature (`vael-db-postgres`,
`vael-db-mysql`, `vael-db-mariadb`, `vael-db-mssql`, or `vael-db-all`),
`open()` validates the configuration strictly and rejects with
`DbError` (`code === "DRIVER_UNAVAILABLE"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>driver</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;postgres&quot;</span> | <span class="vael-tok-str">&quot;mysql&quot;</span> | <span class="vael-tok-str">&quot;mariadb&quot;</span> | <span class="vael-tok-str">&quot;mssql&quot;</span></code></td><td>Network SQL driver name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>host</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Database server hostname or IP address.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Database server TCP port (defaults to <code>5432</code>, <code>3306</code>, <code>3306</code>, or <code>1433</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>database</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Database or catalog name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>user</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Username for authentication.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>password</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional password credential.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>tls</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether to enable fail-closed TLS verification for the connection (defaults to <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>max_connections</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum connection pool size (<code>1..=1024</code>, defaults to <code>5</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>connect_timeout_ms</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Connect/acquire timeout in milliseconds (<code>1..=300000</code>, defaults to <code>15000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### DbExecuteResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DbExecuteResult {
  rowsAffected: <span class="vael-tok-kw">number</span>;
}</code></pre>

Result returned by `Database.execute()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>rowsAffected</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of rows inserted, updated, or deleted by the statement.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### Database

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Database {
  execute(sql: <span class="vael-tok-kw">string</span>, params?: <a class="vael-type-link" href="#dbparams">DbParams</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;;
  query(sql: <span class="vael-tok-kw">string</span>, params?: <a class="vael-type-link" href="#dbparams">DbParams</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;[]&gt;;
  queryOne(sql: <span class="vael-tok-kw">string</span>, params?: <a class="vael-type-link" href="#dbparams">DbParams</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt; | <span class="vael-tok-kw">null</span>&gt;;
  transaction&lt;T&gt;(fn: (tx: <a class="vael-type-link" href="#database">Database</a>) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt; | T): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Handle to an open database pool or active single-connection transaction.

Note: SQLite `:memory:` databases opened via `openSqlite()` (or `open()` without
an explicit `max_connections`) default to `max_connections: 1` so queries share
the same in-memory database. Inside `transaction(fn)`, always use the `tx` handle
passed to `fn` rather than the outer `db` handle.

<div class="vael-api-sublabel">Methods</div>

#### Database.execute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>execute(sql: <span class="vael-tok-kw">string</span>, params?: <a class="vael-type-link" href="#dbparams">DbParams</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;;</code></pre>

Execute a statement with optional positional or named parameters.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SQL statement to execute.</td></tr><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparams">DbParams</a></code></td><td>Optional positional array (<code>?</code>) or named parameter record (<code>@name</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;</code> — Promise resolving to <code>{ rowsAffected }</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>DbError</code> — with <code>code</code> <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>, <code>&quot;CLOSED&quot;</code>, or <code>&quot;INVALID_PARAM&quot;</code>.</li></ul></div>

```ts
import { openSqlite } from "vael:db";

const db = await openSqlite();
await db.execute("CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT)");
const res = await db.execute("INSERT INTO items (name) VALUES (@name)", { name: "book" });
console.log(res.rowsAffected); // 1
await db.close();
```

#### Database.query

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>query(sql: <span class="vael-tok-kw">string</span>, params?: <a class="vael-type-link" href="#dbparams">DbParams</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;[]&gt;;</code></pre>

Query a bounded batch of rows as plain objects keyed by column name.

Bounded by `RowLimit::default()` (1,000 rows, 1 MiB); exceeding the limit
rejects with `DbError` (`code === "DATABASE"`, `databaseKind === "Overflow"`).
Signed 64-bit integer columns (`i64`) return `number` within
`[Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER]` and `bigint` outside it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SQL query to execute.</td></tr><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparams">DbParams</a></code></td><td>Optional positional array or named parameter record.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;[]&gt;</code> — Promise resolving to an array of row objects keyed by column name.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>DbError</code> — with <code>code</code> <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>, <code>&quot;CLOSED&quot;</code>, or <code>&quot;INVALID_PARAM&quot;</code>.</li></ul></div>

```ts
import { openSqlite } from "vael:db";

const db = await openSqlite();
const rows = await db.query("SELECT 1 + ? AS sum", [41]);
console.log(rows[0].sum); // 42
await db.close();
```

#### Database.queryOne

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>queryOne(sql: <span class="vael-tok-kw">string</span>, params?: <a class="vael-type-link" href="#dbparams">DbParams</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt; | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Query at most one row, or `null` when no row matched.
Rejects with `code === "CARDINALITY"` if more than one row matched.
Subject to the same `RowLimit::default()` (1,000 rows, 1 MiB) and
`i64` -> `number` | `bigint` conversion rules as `query()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SQL query expected to return zero or one row.</td></tr><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparams">DbParams</a></code></td><td>Optional positional array or named parameter record.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt; | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to the single matching row object, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>DbError</code> — with <code>code</code> <code>&quot;CARDINALITY&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>, <code>&quot;CLOSED&quot;</code>, or <code>&quot;INVALID_PARAM&quot;</code>.</li></ul></div>

#### Database.transaction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>transaction&lt;T&gt;(fn: (tx: <a class="vael-type-link" href="#database">Database</a>) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt; | T): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Execute `fn` inside a database transaction (`COMMIT` on resolve, `ROLLBACK` on reject).

Calling `tx.transaction()` (nested transactions) or `tx.close()` directly on the
transaction handle rejects with `DbError` (`code === "SQL"`). Any use of `tx` after
`transaction()` settles rejects with `DbError` (`code === "CLOSED"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(tx: <a class="vael-type-link" href="#database">Database</a>) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt; | T</code></td><td>Async or synchronous callback receiving the single-connection transaction handle <code>tx</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving to the return value of <code>fn</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li><li><code>DbError</code> — with <code>code</code> <code>&quot;SQL&quot;</code>, <code>&quot;DATABASE&quot;</code>, or <code>&quot;CLOSED&quot;</code>.</li></ul></div>

```ts
import { openSqlite } from "vael:db";

const db = await openSqlite();
await db.execute("CREATE TABLE counts (n INTEGER)");
await db.transaction(async (tx) => {
  await tx.execute("INSERT INTO counts (n) VALUES (?)", [1]);
});
await db.close();
```

#### Database.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the handle and release underlying resources. Idempotent.
Subsequent operations reject with `code === "CLOSED"`.
Calling `close()` on a transaction handle rejects with `code === "SQL"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving once resources are released.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — with <code>code === &quot;SQL&quot;</code> if called on an active transaction handle.</li></ul></div>

#### Database.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Async disposal hook (`await using`) delegating to `close()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving once the database handle is closed.</div></div>

## Type Aliases

### DbErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DbErrorCode =
  | <span class="vael-tok-str">&quot;CONFIG&quot;</span>
  | <span class="vael-tok-str">&quot;DRIVER_UNAVAILABLE&quot;</span>
  | <span class="vael-tok-str">&quot;SQL&quot;</span>
  | <span class="vael-tok-str">&quot;PARAMETER&quot;</span>
  | <span class="vael-tok-str">&quot;CARDINALITY&quot;</span>
  | <span class="vael-tok-str">&quot;DATABASE&quot;</span>
  | <span class="vael-tok-str">&quot;CLOSED&quot;</span>
  | <span class="vael-tok-str">&quot;INVALID_PARAM&quot;</span>;</code></pre>

Stable screaming-snake-case error codes reported on `DbError.code`.

### DbConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DbConfig = <a class="vael-type-link" href="#sqlitedbconfig">SqliteDbConfig</a> | <a class="vael-type-link" href="#networkdbconfig">NetworkDbConfig</a>;</code></pre>

Strict JSON configuration accepted by `open(config)`.

### DbParamValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DbParamValue = <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Single scalar or binary SQL parameter value.

### DbParams

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DbParams =
  | <span class="vael-tok-kw">undefined</span>
  | <span class="vael-tok-kw">null</span>
  | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[]
  | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>&gt;;</code></pre>

Positional (`?`) or named (`@name`) parameters for a SQL statement.
